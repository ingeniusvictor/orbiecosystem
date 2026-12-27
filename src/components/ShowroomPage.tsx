import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Film, Maximize2, Search, X } from "lucide-react";
import { divisions } from "../content/routes";
import { findShowroomEntries, showroomEntries, type ShowroomEntry } from "../content/showroom";
import ProjectImageDialog from "./ProjectImageDialog";
import PublicVideoModal from "./PublicVideoModal";

const initial=showroomEntries.find(e=>e.id==="orbi-dash")!;
const divisionIds = new Set<string>(divisions.map(d=>d.id));
function ExternalAction({action}:{action:NonNullable<ShowroomEntry["action"]>}) {
  const external=action.href.startsWith("https://");
  return <a className="orbi-action secondary" href={action.href} {...(external?{target:"_blank",rel:"noopener noreferrer"}:{})}>{action.label}{external?<ArrowUpRight size={17} aria-hidden="true"/>:<ArrowRight size={17} aria-hidden="true"/>}</a>;
}

export default function ShowroomPage() {
  const [division,setDivision]=useState("all");
  const [query,setQuery]=useState("");
  const [selected,setSelected]=useState(initial.id);
  const [slide,setSlide]=useState(0);
  const [expanded,setExpanded]=useState(false);
  const [clip,setClip]=useState<string|null>(null);
  const title=useRef<HTMLHeadingElement>(null);
  const input=useRef<HTMLInputElement>(null);
  useEffect(()=>{
    const syncHash=()=>{
      const hash=window.location.hash.slice(1);
      const next=divisionIds.has(hash)?hash:"all";
      setDivision(next);setSlide(0);
      if(next!=="all")setSelected(showroomEntries.find(e=>e.division.id===next&&e.media.length)?.id??"");
    };
    syncHash();window.addEventListener("hashchange",syncHash);
    return()=>window.removeEventListener("hashchange",syncHash);
  },[]);
  const results=findShowroomEntries(division,query);
  const entry=results.find(e=>e.id===selected)??results.find(e=>e.media.length>0)??results[0];
  const image=entry?.media[slide]??entry?.media[0];
  const chooseDivision=(value:string)=>{
    setDivision(value);setSlide(0);
    const first=findShowroomEntries(value,query).find(e=>e.media.length);
    if(first)setSelected(first.id);
    window.history.replaceState(null,"",value==="all"?window.location.pathname: "#"+value);
  };
  const chooseEntry=(e:ShowroomEntry)=>{
    setSelected(e.id);setSlide(0);
    requestAnimationFrame(()=>{title.current?.focus({preventScroll:true});title.current?.scrollIntoView({block:"center",behavior:"instant"});});
  };
  const reset=()=>{setQuery("");chooseDivision("all");setSelected(initial.id);input.current?.focus();};
  return <article className="showroom">
    <header className="showroom-intro">
      <div><p className="orbi-eyebrow"><span/> ORBI Ecosystem · Portafolio</p><h1>Digital <em>Showroom.</em></h1><p>Un universo de ideas que toman forma. Explora nuestros proyectos, juegos, experimentos, publicaciones y creaciones sonoras.</p></div>
      <div className="showroom-hero-stats"><strong>{showroomEntries.length}</strong><span>experiencias y proyectos</span><i/><strong>{divisions.length}</strong><span>divisiones conectadas</span></div>
    </header>
    <div className="showroom-tools">
      <nav aria-label="Filtrar por división" className="showroom-filters">
        {[{id:"all",title:"Todo el universo"},...divisions].map(d=><button type="button" key={d.id} aria-pressed={division===d.id} className={"accent-"+d.id} onClick={()=>chooseDivision(d.id)}><span aria-hidden="true"/>{d.title}</button>)}
      </nav>
      <div className="showroom-search"><Search size={20} aria-hidden="true"/><label htmlFor="showroom-query" className="sr-only">Buscar en el showroom</label><input ref={input} id="showroom-query" value={query} onChange={e=>{setQuery(e.target.value);setSlide(0);}} placeholder="Buscar proyecto, tema o estado…" type="search"/>{query&&<button type="button" onClick={()=>{setQuery("");setSlide(0);input.current?.focus();}} aria-label="Borrar búsqueda"><X size={19}/></button>}</div>
      <p role="status" className="showroom-count">{results.length} {results.length===1?"resultado":"resultados"}{division!=="all"?" · "+divisions.find(d=>d.id===division)?.title:""}</p>
    </div>
    {entry?<section className={"showroom-stage accent-"+entry.division.id} aria-labelledby="showroom-selected">
      <div className="showroom-stage-media">
        <figure>
          {image?<img key={image.src} src={image.src} alt={image.alt} decoding="async" loading="lazy"/>:<div className="showroom-concept"><img src={"/assets/orbitron/"+(entry.division.id==="games"?"core":entry.division.id)+".webp"} alt="" loading="lazy"/><span>Identidad visual de la división</span></div>}
          <figcaption>{image?.caption??"Material visual del proyecto aún no publicado."}{image&&<button type="button" aria-label={"Ampliar imagen de "+entry.title} onClick={()=>setExpanded(true)}><Maximize2 size={18} aria-hidden="true"/></button>}</figcaption>
        </figure>
        {entry.media.length>1&&<div className="showroom-gallery" aria-label="Material del proyecto">
          <button type="button" aria-label="Imagen anterior" onClick={()=>setSlide((slide+entry.media.length-1)%entry.media.length)}><ChevronLeft aria-hidden="true"/></button>
          <span aria-live="polite">{Math.min(slide+1,entry.media.length)} / {entry.media.length}</span>
          <button type="button" aria-label="Imagen siguiente" onClick={()=>setSlide((slide+1)%entry.media.length)}><ChevronRight aria-hidden="true"/></button>
        </div>}
      </div>
      <div className="showroom-stage-copy">
        <p className="showroom-division"><span/>{entry.division.title} <span className="showroom-stage-status">{entry.status}</span></p>
        <p className="showroom-category">{entry.category}</p>
        <h2 id="showroom-selected" tabIndex={-1} ref={title}>{entry.title}</h2><p>{entry.description}</p>
        {entry.features.length>0&&<ul>{entry.features.slice(0,4).map(f=><li key={f}>{f}</li>)}</ul>}
        <div className="showroom-actions"><a className="orbi-action primary" href={entry.href}>{entry.linkLabel}<ArrowRight size={17} aria-hidden="true"/></a>{entry.action&&<ExternalAction action={entry.action}/>}
          {entry.clip&&<button className="orbi-action secondary" type="button" onClick={()=>setClip(entry.clip!)}><Film size={18} aria-hidden="true"/>{entry.clip==="academy-ep007"?"Ver extracto de 8 s":"Ver presentación"}</button>}</div>
      </div>
      {expanded&&image&&<ProjectImageDialog entry={{division:entry.division,title:entry.title,media:image.src,alt:image.alt,note:image.caption,description:entry.description,href:entry.href,action:entry.linkLabel}} onClose={()=>setExpanded(false)}/>}
      {clip&&<PublicVideoModal id={clip} onClose={()=>setClip(null)}/>}
    </section>:<section className="showroom-empty"><h2>No encontramos coincidencias.</h2><p>Prueba otro término o vuelve a explorar todas las divisiones.</p><button type="button" className="orbi-action secondary" onClick={reset}>Restablecer búsqueda</button></section>}
    <section className="showroom-collection" aria-labelledby="showroom-collection">
      <h2 id="showroom-collection">Explorar el catálogo</h2>
      <div className="showroom-grid">{results.map(e=>{
        const media=e.media[0];
        return <article key={e.id} className={"showroom-card accent-"+e.division.id+(entry?.id===e.id?" showroom-card-active":"")}>
          {media&&<img src={media.src} alt="" loading="lazy" decoding="async"/>}
          <div className="showroom-card-copy"><p className="showroom-category">{e.division.title} · {e.status}</p><h3>{e.title}</h3><p>{e.category}</p><div className="showroom-card-actions"><button type="button" aria-pressed={entry?.id===e.id} aria-label={"Inspeccionar "+e.title} onClick={()=>chooseEntry(e)}>Inspeccionar <ArrowRight size={16} aria-hidden="true"/></button><a href={e.href} aria-label={"Abrir ficha de "+e.title}>Ficha <ArrowUpRight size={16} aria-hidden="true"/></a></div></div>
        </article>;
      })}</div>
    </section>
  </article>;
}
