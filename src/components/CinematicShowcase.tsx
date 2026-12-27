import { useState } from "react";
import { ArrowRight, Maximize2, Play } from "lucide-react";
import ProjectImageDialog from "./ProjectImageDialog";
import { cinemaEntries } from "../content/cinema";

export default function CinematicShowcase({onPlay}:{onPlay:(id:string)=>void}) {
  const [selected,setSelected]=useState(0);
  const entry=cinemaEntries[selected];
  const [expanded,setExpanded]=useState(false);
  return <section id="en-accion" className="orbi-section orbi-cinema">
    <div className="orbi-wrap">
      <div className="orbi-section-head"><h2>ORBI <em>en acción.</em></h2><p>Seis divisiones, seis proyectos. Explora nuestras capturas, publicaciones y presentaciones originales.</p><a className="orbi-action secondary" href="/showroom">Explorar Digital Showroom <ArrowRight size={18} aria-hidden="true"/></a></div>
      <div className="cinema-controls" role="group" aria-label="Elegir división para ver sus proyectos">
        {cinemaEntries.map((item,i)=><button key={item.division.id} type="button" className={`cinema-choice accent-${item.division.id}`} aria-pressed={selected===i} aria-controls="cinema-selection" onClick={()=>setSelected(i)}><span aria-hidden="true"/>{item.division.title}</button>)}
      </div>
      <div id="cinema-selection" className={`cinema-stage accent-${entry.division.id}`} aria-live="polite">
        <figure key={entry.division.id} className="cinema-screen">
          <img src={entry.media} alt={entry.alt} loading="lazy" decoding="async"/>
          <figcaption>{entry.note}<button className="project-expand" type="button" onClick={()=>setExpanded(true)} aria-label={`Ampliar imagen de ${entry.title}`}><Maximize2 size={18} aria-hidden="true"/></button></figcaption>
        </figure>
        <div className="cinema-copy">
          <p className="cinema-division">{entry.division.title}</p>
          <h3>{entry.title}</h3><p>{entry.description}</p>
          <div className="cinema-actions">
            <a className="orbi-action primary" href={entry.href}>{entry.action}<ArrowRight size={18} aria-hidden="true"/></a>
            {entry.clip&&<button type="button" className="orbi-action secondary" onClick={()=>onPlay(entry.clip!)}><Play size={17} aria-hidden="true"/>{entry.clip==="academy-ep007"?"Ver extracto de 8 s":"Reproducir presentación"}</button>}
          </div>
        </div>
      </div>
      {expanded&&<ProjectImageDialog entry={entry} onClose={()=>setExpanded(false)}/>}
      <noscript><div className="cinema-nojs">{cinemaEntries.slice(1).map(item=><a className="orbi-text-link" key={item.division.id} href={item.href}>{item.title}<ArrowRight size={16}/></a>)}</div></noscript>
    </div>
  </section>;
}
