import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Compass } from "lucide-react";
import { divisions } from "../content/routes";
import { DivisionArt } from "./DivisionVisual";

/** Direct links remain usable without hydration; the large view follows exploration. */
export default function WorldAtlas() {
  const root=useRef<HTMLElement>(null);
  const [active,setActive]=useState(0);
  useEffect(()=>{
    const el=root.current;
    if(!el)return;
    const mq=window.matchMedia("(min-width: 1000px) and (prefers-reduced-motion: no-preference)");
    const stops=Array.from(el.querySelectorAll<HTMLElement>(".atlas-stop"));
    let frame=0, visible=false;
    const update=()=>{
      frame=0;
      if(!visible||!mq.matches)return;
      const target=window.innerHeight*.48;
      let index=0, distance=Infinity;
      stops.forEach((stop,i)=>{
        const r=stop.getBoundingClientRect(), d=Math.abs(r.top+r.height/2-target);
        if(d<distance){index=i;distance=d;}
      });
      setActive(index);
    };
    const schedule=()=>{if(visible&&mq.matches&&!frame)frame=requestAnimationFrame(update);};
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule();});
    observer.observe(el);
    window.addEventListener("scroll",schedule,{passive:true});
    window.addEventListener("resize",schedule,{passive:true});
    mq.addEventListener("change",schedule);
    return()=>{observer.disconnect();cancelAnimationFrame(frame);window.removeEventListener("scroll",schedule);window.removeEventListener("resize",schedule);mq.removeEventListener("change",schedule);};
  },[]);
  const selected=divisions[active];
  return <section ref={root} id="divisiones" className="orbi-section world-atlas" aria-labelledby="atlas-title">
    <div className="orbi-wrap">
      <div className="orbi-section-head"><h2 id="atlas-title">Seis divisiones. <em>Un universo.</em></h2><p>Recorre los mundos de ORBI y descubre los proyectos de cada división.</p></div>
      <div className="atlas-layout">
        <div className="atlas-sticky">
          <a className={`atlas-stage accent-${selected.id}`} href={selected.path} aria-label={`Entrar a ${selected.title}`}>
            <DivisionArt key={selected.id} division={selected} className="atlas-stage-art"/>
            <div className="atlas-energy" aria-hidden="true"><i/><i/><i/></div>
            <div className="atlas-stage-copy">
              <p><Compass size={16} aria-hidden="true"/> Universo ORBI</p>
              <h3>{selected.title}</h3>
              <span>{selected.summary}</span>
              <span className="atlas-go">Entrar a la división <ArrowUpRight size={19} aria-hidden="true"/></span>
            </div>
            <div className="atlas-spectrum" aria-hidden="true">{divisions.map((d,i)=><span key={d.id} className={`accent-${d.id}`} data-active={i===active}/>)}</div>
          </a>
        </div>
        <nav className="atlas-links" aria-label="Explorar las seis divisiones">
          {divisions.map((d,i)=><a key={d.id} href={d.path} className={`atlas-stop accent-${d.id}`} data-active={i===active} onPointerEnter={()=>setActive(i)} onFocus={()=>setActive(i)}>
            <DivisionArt division={d} className="atlas-stop-art"/>
            <div className="atlas-stop-copy"><h3>{d.title}</h3><p>{d.summary}</p></div>
            <ArrowUpRight size={20} aria-hidden="true"/>
          </a>)}
        </nav>
      </div>
    </div>
  </section>;
}
