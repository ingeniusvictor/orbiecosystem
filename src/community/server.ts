import { GAME_STATS, VISIT, viewMetric, playMetric } from "../engagement/protocol";
import type { EngagementDB } from "../engagement/server";

export type CommunityEnv = {
  ORBI_ENGAGEMENT?: EngagementDB;
  ORBI_TURNSTILE_SITEKEY?: string;
  ORBI_TURNSTILE_SECRET?: string;
  ORBI_ANALYTICS_KEY?: string;
};
type Feedback = {id:string;game:string;kind:string;rating:number|null;message:string;created_day:string;status:string};
const KIDS="orbi-blocks-kids";
const ACTION="orbi_feedback";
const labels:Record<string,string>={review:"Valoración",idea:"Sugerencia",bug:"Reporte privado",caregiver:"Mensaje de cuidador"};
const esc=(value:unknown)=>String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]!));
const fmt=(value:number)=>new Intl.NumberFormat("es-CL").format(value);
const css=`*{box-sizing:border-box}html{color-scheme:dark}body{margin:0;background:radial-gradient(ellipse at top right,#153344 0,#0c1828 42%,#080e19 100%);color:#e9f5fc;font:16px/1.6 system-ui,sans-serif;min-height:100vh}main{max-width:1040px;margin:auto;padding:clamp(20px,5vw,64px)}h1{font-size:clamp(30px,5vw,48px);line-height:1.1;margin:12px 0 20px;letter-spacing:-.035em}h2{font-size:23px;line-height:1.2;margin:24px 0 14px}h3{font-size:18px}a{color:#98ecff;text-underline-offset:3px}p{margin:10px 0}header{margin-bottom:25px}.eyebrow{color:#96e6f1;font-weight:700;letter-spacing:.14em;text-transform:uppercase;font-size:12px}.panel,.card{background:#111f30;border:1px solid #40556a;border-radius:18px;padding:clamp(16px,3vw,28px);margin:16px 0}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:12px}.grid .card{margin:0}.metric{font-size:34px;font-weight:700;color:#9ff0fc;display:block}label,legend{font-weight:650}label{display:block;margin:12px 0 5px}input,select,textarea,button,.button{font:inherit;border-radius:9px;border:1px solid #668099}input,select,textarea{background:#0a1623;color:#e9f5fc;padding:10px;width:100%}textarea{resize:vertical;min-height:110px}input[type=checkbox]{width:20px;height:20px;vertical-align:middle;margin-right:8px}button,.button{display:inline-block;padding:10px 16px;background:#8ee6f9;color:#091725;font-weight:750;cursor:pointer;text-decoration:none;margin:8px 8px 0 0}button.secondary{background:#172c40;color:#e9f5fc}button.danger{background:#2f2030;color:#ffc5c5}a:focus-visible,button:focus-visible,input:focus-visible,textarea:focus-visible,select:focus-visible{outline:3px solid #a7e9ff;outline-offset:3px}.muted,small{color:#becfdd}.status{border-left:3px solid #8ee6f9;padding:12px;background:#122b3d}.table-wrap{overflow:auto}table{width:100%;border-collapse:collapse;min-width:420px}th,td{text-align:left;border-bottom:1px solid #354c60;padding:9px;vertical-align:top}td:last-child{font-variant-numeric:tabular-nums}.stars{color:#f9d77c;font-weight:700}.text{white-space:pre-wrap;overflow-wrap:anywhere}form{margin:12px 0}fieldset{border:1px solid #40556a;border-radius:10px;padding:12px;min-width:0}.bar{height:8px;background:#233a4f;border-radius:8px;overflow:hidden}.bar i{display:block;height:100%;background:#83e3f5}footer{margin-top:36px;color:#becfdd}.challenge{min-height:68px;max-width:100%;overflow:auto}.split{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.split form{margin:0}details{margin-top:20px}summary{cursor:pointer;color:#9fe6f4}.nowrap{white-space:nowrap}`;
function page(title:string,body:string,status=200,options:{challenge?:boolean;headers?:Record<string,string>}={}){
 const challenge=options.challenge===true;
 return new Response(`<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>${esc(title)} · ORBI Ecosystem</title><style>${css}</style>${challenge?'<script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer></script>':""}</head><body><main>${body}<footer>ORBI Ecosystem SpA · <a href="/privacidad#comunidad">Privacidad de la comunidad</a></footer></main></body></html>`,{
 status,headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store, private","X-Robots-Tag":"noindex, nofollow","X-Content-Type-Options":"nosniff","X-Frame-Options":"DENY","Referrer-Policy":"no-referrer","Content-Security-Policy":`default-src 'none'; style-src 'unsafe-inline'; script-src ${challenge?"https://challenges.cloudflare.com":"'none'"}; frame-src ${challenge?"https://challenges.cloudflare.com":"'none'"}; connect-src ${challenge?"https://challenges.cloudflare.com":"'none'"}; base-uri 'none'; frame-ancestors 'none'; form-action 'self'`,...options.headers}
 });
}
const err=(text:string,status:number)=>page("Comunidad ORBI",`<h1>${esc(text)}</h1><p><a href="/juegos/">Volver a Game System</a></p>`,status);
const sameOrigin=(req:Request)=>req.headers.get("Origin")===new URL(req.url).origin&&(!req.headers.get("Sec-Fetch-Site")||req.headers.get("Sec-Fetch-Site")==="same-origin");
async function form(req:Request,max=8192){
 if(req.headers.get("Content-Type")?.split(";")[0]!=="application/x-www-form-urlencoded")throw new Error("format");
 if(Number(req.headers.get("Content-Length"))>max)throw new Error("size");
 const reader=req.body?.getReader(); if(!reader)throw new Error("body");
 const bytes=new Uint8Array(max);let length=0;
 try{while(true){const {done,value}=await reader.read();if(done)break;if(length+value.length>max){await reader.cancel().catch(()=>{});throw new Error("size")}bytes.set(value,length);length+=value.length}}finally{reader.releaseLock()}
 const parsed=new URLSearchParams(new TextDecoder("utf-8",{fatal:true}).decode(bytes.subarray(0,length)));
 for(const key of new Set(parsed.keys()))if(parsed.getAll(key).length!==1)throw new Error("duplicate");
 return parsed;
}
function configured(env:CommunityEnv){return Boolean(env.ORBI_TURNSTILE_SITEKEY&&env.ORBI_TURNSTILE_SECRET&&env.ORBI_ANALYTICS_KEY&&/^[a-f0-9]{64}$/i.test(env.ORBI_ANALYTICS_KEY))}
export async function verifyChallenge(token:string,env:CommunityEnv,host:string,fetcher:typeof fetch=fetch){
 if(!token||token.length>2048||!configured(env))return false;
 try{
  const resp=await fetcher("https://challenges.cloudflare.com/turnstile/v0/siteverify",{method:"POST",body:new URLSearchParams({secret:env.ORBI_TURNSTILE_SECRET!,response:token}),signal:AbortSignal.timeout(10000)});
  const result=await resp.json() as {success?:boolean;hostname?:string;action?:string};
  return resp.ok&&result.success===true&&result.hostname===host&&result.action===ACTION;
 }catch{return false}
}
const gameUrl=(slug:string)=>"/api/community?game="+encodeURIComponent(slug);
const day=(date:Date)=>date.toISOString().slice(0,10);
const validText=(message:string)=>message.length>=10&&message.length<=600&&!/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(message)&&!/@|https?:|www\.|\b\d[\d .()+-]{7,}\d\b/i.test(message);
function ratingHTML(rating:number){return '<span class="stars" aria-label="'+rating+' de 5 estrellas">'+"★".repeat(rating)+"☆".repeat(5)+"</span>"}
export async function communityResponse(req:Request,env:CommunityEnv,now=new Date(),fetcher:typeof fetch=fetch):Promise<Response>{
 const url=new URL(req.url),slug=url.searchParams.get("game")??"",game=GAME_STATS.find(g=>g.slug===slug);
 if(!game||!game.playUrl)return err("Esta experiencia no tiene una comunidad abierta.",404);
 if(!env.ORBI_ENGAGEMENT)return err("La comunidad todavía no está disponible.",503);
 const db=env.ORBI_ENGAGEMENT,kids=slug===KIDS,write=url.searchParams.get("write")==="1",enabled=configured(env);
 if(req.method==="POST"){
  if(!sameOrigin(req))return err("Solicitud no autorizada.",403);
  if(!enabled)return err("Los envíos aún no están habilitados.",503);
  let values:URLSearchParams;try{values=await form(req)}catch{return err("Formulario inválido.",400)}
  const allowed=new Set(["kind","rating","message","adult","cf-turnstile-response"]);
  if([...values.keys()].some(k=>!allowed.has(k)))return err("Formulario inválido.",400);
  const kind=values.get("kind")??"",message=(values.get("message")??"").trim().normalize("NFC"),rating=values.get("rating")??"";
  if(values.get("adult")!=="yes"||!(kids?kind==="caregiver":["review","idea","bug"].includes(kind))||!validText(message)||(kind==="review"&&!/^[1-5]$/.test(rating))||(kind!=="review"&&rating!==""&&rating!=="0"))return err("Revisa los campos. No incluyas datos de contacto, enlaces ni datos personales.",400);
  if(!await verifyChallenge(values.get("cf-turnstile-response")??"",env,url.hostname,fetcher))return err("No se pudo verificar el desafío antispam. Vuelve a intentarlo.",403);
  try{
   const inserted=await db.prepare("INSERT INTO game_feedback(id,game,kind,rating,message,created_day,status) SELECT ?1,?2,?3,?4,?5,?6,'pending' WHERE (SELECT COUNT(*) FROM game_feedback WHERE created_day=?6)<100 AND (SELECT COUNT(*) FROM game_feedback WHERE status='pending')<2000 RETURNING id").bind(crypto.randomUUID(),slug,kind,kind==="review"?Number(rating):null,message,day(now)).all<{id:string}>();
   if(!inserted.results.length)return err("Los envíos están temporalmente limitados.",429);
   return new Response(null,{status:303,headers:{Location:gameUrl(slug)+"&sent=1","Cache-Control":"no-store"}});
  }catch{return err("No fue posible guardar el mensaje.",503)}
 }
 if(req.method!=="GET")return err("Método no permitido.",405);
 try{
  const list=kids?[]:(await db.prepare("SELECT kind,rating,message,created_day FROM game_feedback WHERE game=?1 AND status='approved' AND kind IN ('review','idea') ORDER BY created_day DESC,id DESC LIMIT 30").bind(slug).all<Feedback>()).results;
  const score=kids?null:(await db.prepare("SELECT COUNT(*) AS n,AVG(rating) AS avg FROM game_feedback WHERE game=?1 AND status='approved' AND kind='review'").bind(slug).all<{n:number;avg:number|null}>()).results[0];
  const header=`<header><a href="/juegos/${esc(slug)}/">← Volver a la ficha</a><p class="eyebrow">ORBI Game System</p><h1>${kids?"Canal para cuidadores":"Comunidad · "+esc(game.name)}</h1><p class="muted">${kids?"Un canal privado, exclusivo para personas adultas que acompañan a los niños. No hay comentarios ni valoraciones públicas.":"Tu experiencia nos ayuda a mejorar. Las valoraciones y sugerencias se publican únicamente después de una revisión humana."}</p></header>`;
  let body=header;
  if(url.searchParams.get("sent")==="1")body+='<p class="status" role="status">Si el envío fue aceptado, el mensaje está pendiente de revisión. Los reportes privados no se publican.</p>';
  if(!kids)body+=`<section class="panel"><h2>Valoraciones aprobadas</h2>${score?.n?`<strong class="metric">${esc(Number(score.avg).toFixed(1))} / 5</strong><p>${fmt(score.n)} valoraciones aprobadas</p>`:"<p>Todavía no hay valoraciones aprobadas.</p>"}<p class="muted">No verificamos que se haya iniciado una partida.</p></section>`;
  if(!enabled)body+='<p class="status">Los envíos no están habilitados en este entorno.</p>';
  else if(!write)body+=`<a class="button" href="${esc(gameUrl(slug)+"&write=1")}">${kids?"Escribir como cuidador":"Compartir una opinión o reportar un error"}</a><p class="muted">Solo personas de 18 años o más. El formulario usa Cloudflare Turnstile contra spam.</p>`;
  else body+=`<section class="panel"><h2>${kids?"Mensaje privado":"Cuéntanos tu experiencia"}</h2><form method="post" action="${esc(gameUrl(slug))}"><fieldset><legend>Participación de adultos</legend><label><input type="checkbox" name="adult" value="yes" required> Confirmo que tengo 18 años o más${kids?" y soy cuidador/a.":"."}</label><p class="muted">No incluyas nombres, datos de menores, correos, teléfonos, enlaces ni información personal.</p></fieldset>${kids?'<input type="hidden" name="kind" value="caregiver">':'<label for="kind">Tipo de mensaje</label><select id="kind" name="kind"><option value="review">Valoración (pública tras moderación)</option><option value="idea">Sugerencia (pública tras moderación)</option><option value="bug">Reporte de error (privado)</option></select><label for="rating">Estrellas – solo para valoración</label><select id="rating" name="rating"><option value="0">No aplica</option><option value="5">5 – Excelente</option><option value="4">4 – Muy bueno</option><option value="3">3 – Bueno</option><option value="2">2 – Mejorable</option><option value="1">1 – Necesita mejoras</option></select>'}<label for="message">Mensaje (10 a 600 caracteres)</label><textarea name="message" id="message" minlength="10" maxlength="600" required></textarea><p class="muted">El desafío de Cloudflare se carga solo al abrir este formulario. Consulta nuestra <a href="/privacidad#comunidad">política de comunidad</a>.</p><div class="challenge cf-turnstile" data-sitekey="${esc(env.ORBI_TURNSTILE_SITEKEY)}" data-action="${ACTION}" data-theme="dark" data-size="flexible"></div><button type="submit">Enviar a moderación</button></form></section>`;
  if(!kids)body+='<section><h2>Opiniones de la comunidad</h2>'+(list.length?list.map(r=>`<article class="card"><h3>${esc(labels[r.kind])} ${r.rating?ratingHTML(r.rating):""}</h3><p class="text">${esc(r.message)}</p><small>${esc(r.created_day)}</small></article>`).join(""):'<p class="muted">Aún no hay comentarios publicados.</p>')+'</section>';
  return page("Comunidad "+game.name,body,200,{challenge:enabled&&write});
 }catch{return err("La comunidad todavía no está disponible.",503)}
}
async function auth(req:Request,key?:string){
 if(!key||!/^[a-f0-9]{64}$/i.test(key))return false;
 const value=req.headers.get("Authorization")??"";
 if(value.length>256||!value.startsWith("Basic "))return false;
 let decoded:string;try{decoded=atob(value.slice(6))}catch{return false}
 const encoder=new TextEncoder(),[a,b]=await Promise.all([crypto.subtle.digest("SHA-256",encoder.encode(decoded)),crypto.subtle.digest("SHA-256",encoder.encode("orbi:"+key))]);
 let diff=0;const x=new Uint8Array(a),y=new Uint8Array(b);for(let i=0;i<x.length;i++)diff|=x[i]^y[i];return diff===0;
}
export async function analyticsResponse(req:Request,env:CommunityEnv,now=new Date()):Promise<Response>{
 if(!env.ORBI_ANALYTICS_KEY||!/^[a-f0-9]{64}$/i.test(env.ORBI_ANALYTICS_KEY))return err("No disponible.",404);
 if(!await auth(req,env.ORBI_ANALYTICS_KEY))return page("Acceso reservado","<h1>Acceso reservado</h1><p>Solo administración de ORBI.</p>",401,{headers:{"WWW-Authenticate":'Basic realm="ORBI Analytics", charset="UTF-8"'}});
 const db=env.ORBI_ENGAGEMENT;if(!db)return err("Datos no disponibles.",503);
 if(req.method==="POST"){
  if(!sameOrigin(req))return err("Solicitud no autorizada.",403);
  let values:URLSearchParams;try{values=await form(req,512)}catch{return err("Formulario inválido.",400)}
  const id=values.get("id")??"",action=values.get("action")??"";
  if(!/^[a-f0-9-]{36}$/.test(id)||!["approve","review","delete"].includes(action)||[...values.keys()].some(k=>k!=="id"&&k!=="action"))return err("Acción inválida.",400);
  try{
   if(action==="approve")await db.prepare("UPDATE game_feedback SET status='approved' WHERE id=?1 AND status='pending' AND kind IN ('review','idea') AND game!='orbi-blocks-kids'").bind(id).run();
   if(action==="review")await db.prepare("UPDATE game_feedback SET status='reviewed' WHERE id=?1 AND status='pending'").bind(id).run();
   if(action==="delete")await db.prepare("DELETE FROM game_feedback WHERE id=?1").bind(id).run();
   return new Response(null,{status:303,headers:{Location:new URL(req.url).pathname,"Cache-Control":"no-store"}});
  }catch{return err("No fue posible actualizar el mensaje.",503)}
 }
 if(req.method!=="GET")return err("Método no permitido.",405);
 try{
  const start=new Date(now);start.setUTCDate(start.getUTCDate()-29);
  const [all,daily,feedback,summary]=await Promise.all([
   db.prepare("SELECT metric,SUM(total) AS total,SUM(CASE WHEN day>=?1 THEN total ELSE 0 END) AS recent FROM daily_engagement GROUP BY metric").bind(day(start)).all<{metric:string;total:number;recent:number}>(),
   db.prepare("SELECT day,metric,total FROM daily_engagement WHERE day>=?1 AND day<=?2 ORDER BY day DESC").bind(day(start),day(now)).all<{day:string;metric:string;total:number}>(),
   db.prepare("SELECT * FROM game_feedback ORDER BY CASE WHEN status='pending' THEN 0 ELSE 1 END,created_day DESC,id DESC LIMIT 100").all<Feedback>(),
   db.prepare("SELECT game,status,kind,COUNT(*) AS n,AVG(rating) AS avg FROM game_feedback GROUP BY game,status,kind").all<{game:string;status:string;kind:string;n:number;avg:number|null}>()
  ]);
  const counts=new Map(all.results.map(r=>[r.metric,r]));const total=(key:string)=>counts.get(key)?.total??0;const recent=(key:string)=>counts.get(key)?.recent??0;
  const pending=summary.results.filter(r=>r.status==="pending").reduce((a,r)=>a+r.n,0);
  const plays=GAME_STATS.reduce((a,g)=>a+recent(playMetric(g.slug)),0);
  const dailyMap=new Map(daily.results.map(r=>[r.day+":"+r.metric,r.total]));const dates=Array.from({length:30},(_,i)=>{const d=new Date(now);d.setUTCDate(d.getUTCDate()-i);return day(d)});
  const dailyPlays=(date:string)=>GAME_STATS.reduce((a,g)=>a+(dailyMap.get(date+":"+playMetric(g.slug))??0),0);
  const peak=Math.max(1,...dates.map(d=>dailyMap.get(d+":"+VISIT)??0));
  const rows=[...GAME_STATS].sort((a,b)=>recent(playMetric(b.slug))-recent(playMetric(a.slug))).map(g=>{const r=summary.results.find(s=>s.game===g.slug&&s.status==="approved"&&s.kind==="review");return `<tr><th scope="row">${esc(g.name)}</th><td>${fmt(recent(viewMetric(g.slug)))} / ${fmt(total(viewMetric(g.slug)))}</td><td>${g.playUrl?fmt(recent(playMetric(g.slug)))+" / "+fmt(total(playMetric(g.slug))):"Cerrado"}</td><td>${r?.n?esc(Number(r.avg).toFixed(1))+" / 5 ("+fmt(r.n)+")":"—"}</td></tr>`}).join("");
  const queue=feedback.results.map(r=>`<article class="card"><p class="eyebrow">${esc(GAME_STATS.find(g=>g.slug===r.game)?.name??r.game)} · ${esc(labels[r.kind])}</p><p><strong>${esc({pending:"Pendiente",approved:"Publicado",reviewed:"Revisado (privado)"}[r.status as "pending"])}</strong> · ${esc(r.created_day)} ${r.rating?ratingHTML(r.rating):""}</p><p class="text">${esc(r.message)}</p><form method="post"><input type="hidden" name="id" value="${esc(r.id)}"><div class="split">${r.status==="pending"&&["review","idea"].includes(r.kind)&&r.game!==KIDS?'<button name="action" value="approve">Aprobar y publicar</button>':""}${r.status==="pending"?'<button class="secondary" name="action" value="review">Marcar revisado (no publicar)</button>':""}<button class="danger" name="action" value="delete">Eliminar definitivamente</button></div></form></article>`).join("");
  return page("ORBI Analytics",`<header><p class="eyebrow">ORBI Ecosystem · Administración privada</p><h1>ORBI Analytics</h1><p>Actividad de los últimos 30 días e histórico, con datos reales de la base de este entorno. Las visitas y clics son aproximados, no usuarios únicos ni partidas.</p></header><div class="grid"><div class="card"><span class="metric">${fmt(recent(VISIT))}</span>Visitas · 30 días<small> · ${fmt(total(VISIT))} histórico</small></div><div class="card"><span class="metric">${fmt(plays)}</span>Accesos a juegos · 30 días</div><div class="card"><span class="metric">${fmt(pending)}</span>Mensajes pendientes</div></div><section class="panel"><h2>Interés por juego</h2><div class="table-wrap"><table><thead><tr><th>Juego</th><th>Ficha 30d / total</th><th>Accesos 30d / total</th><th>Valoración</th></tr></thead><tbody>${rows}</tbody></table></div></section><section class="panel"><h2>Evolución diaria (UTC)</h2><div class="table-wrap"><table><thead><tr><th>Día</th><th>Visitas</th><th>Accesos a juegos</th></tr></thead><tbody>${dates.map(d=>`<tr><th scope="row">${d}</th><td>${fmt(dailyMap.get(d+":"+VISIT)??0)}<div class="bar" aria-hidden="true"><i style="width:${100*(dailyMap.get(d+":"+VISIT)??0)/peak}%"></i></div></td><td>${fmt(dailyPlays(d))}</td></tr>`).join("")}</tbody></table></div></section><section><h2>Moderación · ${fmt(pending)} pendientes</h2><p class="muted">Hasta 100 mensajes, priorizando pendientes. Revisa que no haya información identificable, abuso ni publicidad antes de publicar. Los reportes y mensajes de cuidadores nunca se publican. Eliminar es irreversible.</p>${queue||"<p>No hay mensajes.</p>"}</section>`);
 }catch{return err("No se pueden consultar los datos.",503)}
}
