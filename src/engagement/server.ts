import { GAME_STATS, metricKeys, playMetric, viewMetric, VISIT, type Counts, type EngagementStats } from "./protocol";

// Minimal D1 interface: also exercised using real SQLite in the local QA runtime.
type Statement = {
  bind(...values: (string|number|null)[]): Statement;
  all<T>(): Promise<{results: T[]}>;
  run(): Promise<unknown>;
};
export type EngagementDB = { prepare(sql:string): Statement };
const json = (body:unknown,status=200,headers:Record<string,string>={}) => Response.json(body, {
  status, headers: {"Cache-Control":"no-store","X-Content-Type-Options":"nosniff",...headers}
});
const error=(message:string,status:number,headers?:Record<string,string>)=>json({error:message},status,headers);
const MAX_BODY=160;
const empty=():Counts=>({total:0,recent:0});
const dailyLimit=25000;
const utcDay=(date:Date)=>date.toISOString().slice(0,10);
const crawler=/bot\b|crawler|spider|slurp|preview|facebookexternalhit|headlesschrome/i;
async function parseBody(request:Request):Promise<unknown>{
  if(Number(request.headers.get("Content-Length"))>MAX_BODY) throw new RangeError("body");
  const reader=request.body?.getReader();
  if(!reader)throw new SyntaxError("body");
  const buffer=new Uint8Array(MAX_BODY);
  let offset=0;
  try {
    while(true){
      const {done,value}=await reader.read();
      if(done)break;
      if(offset+value.byteLength>MAX_BODY){
        await reader.cancel().catch(()=>{});
        throw new RangeError("body");
      }
      buffer.set(value,offset);offset+=value.byteLength;
    }
  }finally{reader.releaseLock()}
  return JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(buffer.subarray(0,offset)));
}
export async function engagementResponse(request:Request,db?:EngagementDB,now=new Date()):Promise<Response>{
  if(request.method!=="GET"&&request.method!=="POST")return error("Método no permitido",405,{Allow:"GET, POST"});
  if(!db)return error("Estadísticas temporalmente no disponibles",503);
  const origin=request.headers.get("Origin");
  if(origin&&origin!==new URL(request.url).origin)return error("Origen no permitido",403);
  if(request.method==="GET"){
    try{
      const start=new Date(now);start.setUTCDate(start.getUTCDate()-29);
      const {results}=await db.prepare(
        "SELECT metric, SUM(total) AS total, SUM(CASE WHEN day >= ?1 THEN total ELSE 0 END) AS recent FROM daily_engagement GROUP BY metric"
      ).bind(utcDay(start)).all<{metric:string;total:number;recent:number}>();
      const map=new Map(results.map(r=>[r.metric,{total:Number(r.total),recent:Number(r.recent)}]));
      const count=(key:string)=>map.get(key)??empty();
      const output:EngagementStats={site:count(VISIT),games:GAME_STATS.map(g=>({
        slug:g.slug,views:count(viewMetric(g.slug)),plays:g.playUrl?count(playMetric(g.slug)):null
      })),asOf:now.toISOString()};
      return json(output,200,{"Cache-Control":"public, max-age=30"});
    }catch{return error("Estadísticas temporalmente no disponibles",503)}
  }
  // Only same-origin browser events. No identifiers, fingerprinting or IP storage.
  if(origin!==new URL(request.url).origin)return error("Origen requerido",403);
  const fetchSite=request.headers.get("Sec-Fetch-Site");
  if(fetchSite&&fetchSite!=="same-origin")return error("Origen no permitido",403);
  if(request.headers.get("Content-Type")?.split(";")[0].trim().toLowerCase()!=="application/json")return error("Se requiere JSON",415);
  if(request.headers.get("DNT")==="1"||request.headers.get("Sec-GPC")==="1"||crawler.test(request.headers.get("User-Agent")??""))return new Response(null,{status:204,headers:{"Cache-Control":"no-store"}});
  let body:unknown;
  try{body=await parseBody(request)}catch(e){return error(e instanceof RangeError?"Evento demasiado extenso":"Evento inválido",e instanceof RangeError?413:400)}
  if(!body||typeof body!=="object"||Array.isArray(body)||Object.keys(body).length!==1||!("metric" in body)||typeof body.metric!=="string"||!metricKeys.has(body.metric))return error("Métrica no autorizada",400);
  try{
    await db.prepare("INSERT INTO daily_engagement (day, metric, total) VALUES (?1, ?2, 1) ON CONFLICT(day,metric) DO UPDATE SET total=total+1 WHERE total < ?3").bind(utcDay(now),body.metric,dailyLimit).run();
    return new Response(null,{status:204,headers:{"Cache-Control":"no-store"}});
  }catch{return error("Estadísticas temporalmente no disponibles",503)}
}
