import { useEffect, useRef, useState } from "react";
import { Activity, Eye, Gamepad2, ArrowUpRight } from "lucide-react";
import { getEngagementStats } from "../engagement/client";
import { GAME_STATS, type EngagementStats } from "../engagement/protocol";
import { gamePath, games } from "../content/games";

const number=new Intl.NumberFormat("es-CL");
type State=EngagementStats|null|undefined;
function useNearStats(){
  const ref=useRef<HTMLDivElement>(null);
  const [stats,setStats]=useState<State>(undefined);
  useEffect(()=>{
    let active=true;
    const el=ref.current;
    if(!el)return;
    let observer:IntersectionObserver|undefined;
    const load=()=>{
      observer?.disconnect();
      getEngagementStats().then(result=>{if(active)setStats(result)});
    };
    if(typeof IntersectionObserver==="undefined")load();
    else{observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting))load()},{rootMargin:"280px"});observer.observe(el)}
    return()=>{active=false;observer?.disconnect()};
  },[]);
  return {ref,stats};
}

export function GameReach({slug}:{slug:string}){
  const {ref,stats}=useNearStats();
  const entry=stats?.games.find(g=>g.slug===slug);
  return <div ref={ref} className="engagement-reach" aria-label="Actividad de la ficha">
    <div><Eye size={17} aria-hidden="true"/><span><strong>{entry?number.format(entry.views.total):"—"}</strong> visitas a la ficha</span></div>
    {GAME_STATS.find(g=>g.slug===slug)?.playUrl&&<div><Gamepad2 size={17} aria-hidden="true"/><span><strong>{entry?.plays?number.format(entry.plays.total):"—"}</strong> accesos desde ORBI</span></div>}
    {stats===null&&<small>Estadísticas temporalmente no disponibles.</small>}
    {entry&&<small>Conteos estimados, no jugadores únicos.</small>}
  </div>;
}

export function GameReachComparison(){
  const {ref,stats}=useNearStats();
  const [period,setPeriod]=useState<"recent"|"total">("recent");
  const all=GAME_STATS.map(g=>({game:g,metric:stats?.games.find(item=>item.slug===g.slug)}));
  const rows=stats?[...all].sort((a,b)=>(b.metric?.plays?.[period]??-1)-(a.metric?.plays?.[period]??-1)||(b.metric?.views[period]??0)-(a.metric?.views[period]??0)):all;
  const peak=Math.max(1,...rows.map(r=>r.metric?.plays?.[period]??0));
  return <section className="game-section engagement-panel" aria-labelledby="engagement-heading">
    <div ref={ref} className="engagement-panel-inner">
      <div className="engagement-heading">
        <div><p className="game-genre"><Activity size={18} aria-hidden="true"/> Actividad Game System</p>
          <h2 id="engagement-heading">Así exploran nuestros juegos.</h2><p>Compara las visitas a cada ficha y los accesos a sus versiones jugables desde este sitio.</p></div>
        <div className="engagement-toggle" role="group" aria-label="Periodo de estadísticas">
          <button type="button" aria-pressed={period==="recent"} onClick={()=>setPeriod("recent")}>30 días</button>
          <button type="button" aria-pressed={period==="total"} onClick={()=>setPeriod("total")}>Histórico</button>
        </div>
      </div>
      {stats===null&&<p className="engagement-notice" role="status">Las estadísticas no están disponibles en este entorno. No se muestran cifras simuladas.</p>}
      <div className="engagement-table-wrap">
        <table className="engagement-table">
          <thead><tr><th scope="col">Juego</th><th scope="col">Visitas a ficha</th><th scope="col">Accesos al juego</th></tr></thead>
          <tbody>{rows.map(({game,metric})=>{
            const source=games.find(g=>g.slug===game.slug)!;
            const plays=metric?.plays?.[period];
            return <tr key={game.slug}>
              <th scope="row"><a href={gamePath(source)}><img src={source.image} alt="" width="56" height="42" loading="lazy"/><span>{game.name}<small>{game.status}</small></span><ArrowUpRight size={15} aria-hidden="true"/></a></th>
              <td className="engagement-numeric">{metric?number.format(metric.views[period]):"—"}</td>
              <td className="engagement-numeric">{game.playUrl?<><span>{typeof plays==="number"?number.format(plays):"—"}</span>{typeof plays==="number"&&<span className="engagement-mini-bar" aria-hidden="true"><i style={{width:`${100*plays/peak}%`}}/></span>}</>:"Sin acceso público"}</td>
            </tr>
          })}</tbody>
        </table>
      </div>
      <p className="engagement-note">Visitas y clics aproximados desde la web de ORBI, no personas únicas ni partidas iniciadas. Las entradas directas a cada juego no se incluyen. <a href="/privacidad#medicion">Cómo medimos</a>.</p>
    </div>
  </section>;
}
