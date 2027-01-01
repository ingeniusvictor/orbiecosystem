import { routes } from "../content/routes";
import { routeEntry } from "../routeEntry";
import { ENDPOINT, GAME_STATS, VISIT, playMetric, viewMetric, type EngagementStats } from "./protocol";

const WINDOW_MS=30*60*1000;
const local=new Map<string,number>();
let started=false;
let initial:Promise<unknown>=Promise.resolve();
let cache:{time:number;result:Promise<EngagementStats|null>}|undefined;

function optedOut(){
  return navigator.doNotTrack==="1"||(navigator as Navigator & {globalPrivacyControl?:boolean}).globalPrivacyControl===true;
}
function mark(metric:string,windowMs=WINDOW_MS){
  const key="orbi.engagement.time."+metric;
  const now=Date.now();
  let previous=local.get(key)??0;
  try{previous=Math.max(previous,Number(sessionStorage.getItem(key))||0)}catch{}
  if(now-previous<windowMs)return false;
  local.set(key,now);
  try{sessionStorage.setItem(key,String(now))}catch{}
  return true;
}
function record(metric:string,windowMs=WINDOW_MS){
  if(optedOut()||!mark(metric,windowMs))return Promise.resolve();
  // No blocking navigation and no identifier is sent. No retries: avoid inflation.
  return fetch(ENDPOINT,{method:"POST",credentials:"omit",keepalive:true,
    headers:{"Content-Type":"application/json"},body:JSON.stringify({metric})}).catch(()=>undefined);
}

export function startEngagement(path:string){
  // Competition and unknown pages remain isolated. No external tracker or cookies.
  if(started||routeEntry(path)==="competition"||!routes.some(r=>r.path===path))return;
  started=true;
  // Static footer output is progressively enhanced, not a blocking React bundle.
  const footer=document.querySelector("[data-orbi-visit-count]");
  if(footer){
    const reveal=()=>{
      observer?.disconnect();
      getEngagementStats().then(stats=>{
        footer.textContent=stats?stats.site.total.toLocaleString("es-CL")+" visitas registradas":"Estadísticas no disponibles";
      });
    };
    const observer=typeof IntersectionObserver==="undefined"?null:new IntersectionObserver(entries=>{if(entries.some(entry=>entry.isIntersecting))reveal()},{rootMargin:"200px"});
    if(observer)observer.observe(footer);else reveal();
  }
  if(optedOut())return;
  const game=GAME_STATS.find(g=>path==="/juegos/"+g.slug);
  const visible=()=>{
    if(document.visibilityState!=="visible")return;
    document.removeEventListener("visibilitychange",visible);
    initial=Promise.all([record(VISIT),...(game?[record(viewMetric(game.slug))]:[])]);
  };
  if(document.visibilityState==="visible")visible();
  else document.addEventListener("visibilitychange",visible);
  const click=(event:MouseEvent)=>{
    if(!event.isTrusted||event.defaultPrevented||!(event.target instanceof Element))return;
    if(event.type==="auxclick"&&event.button!==1)return;
    const anchor=event.target.closest("a[href]") as HTMLAnchorElement|null;
    if(!anchor)return;
    const game=GAME_STATS.find(g=>g.playUrl&&new URL(g.playUrl).href===anchor.href);
    if(game)void record(playMetric(game.slug));
  };
  // Preserve official links, including Ctrl/Cmd-click and middle click.
  document.addEventListener("click",click);
  document.addEventListener("auxclick",click);
}

export function getEngagementStats():Promise<EngagementStats|null>{
  if(cache&&Date.now()-cache.time<30000)return cache.result;
  const result=Promise.race([initial,new Promise(resolve=>setTimeout(resolve,900))])
    .then(()=>fetch(ENDPOINT,{credentials:"omit",headers:{Accept:"application/json"}}))
    .then(async r=>{
      if(!r.ok)return null;
      const data=await r.json() as EngagementStats;
      if(!data||!Number.isFinite(data.site?.total)||!Array.isArray(data.games))return null;
      return data;
    }).catch(()=>null);
  cache={time:Date.now(),result};
  return result;
}
