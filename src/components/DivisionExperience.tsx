import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowDown, ArrowRight, Box, ArrowUpRight, AudioLines, BrainCircuit, Boxes, Camera, Droplets, FileText, Headphones, Network, Play, Radio, ScanLine, Sun, Workflow } from "lucide-react";
import { type DivisionRoute } from "../content/routes";
import { academyEditions, corporateProjects, creativeEditions, developmentProjects, divisionEditorial, serviceLines, serviceProjects, sleepTracks, type DivisionId, type Project } from "../content/divisions";

/* Pointer and scroll affect only the artwork; no React renders or continuous animation loop. */
export function useArtDepth<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mq = window.matchMedia("(prefers-reduced-motion: no-preference) and (min-width: 900px) and (pointer: fine)");
    let frame = 0, x = 0, y = 0, visible = false;
    const paint = () => {
      frame = 0;
      if (!mq.matches || !visible) return;
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--depth-x", x * 12 + "px");
      el.style.setProperty("--depth-y", y * 9 + Math.max(-18, Math.min(28, -rect.top * .045)) + "px");
      el.style.setProperty("--depth-tilt", x * 2 + "deg");
    };
    const schedule = () => { if (mq.matches && visible && !frame) frame = requestAnimationFrame(paint); };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      x = (e.clientX-r.left)/r.width-.5; y = (e.clientY-r.top)/r.height-.5; schedule();
    };
    const reset = () => { x=0; y=0; schedule(); };
    const change = () => {
      if (mq.matches) schedule();
      else { cancelAnimationFrame(frame); frame=0; for(const key of ["--depth-x","--depth-y","--depth-tilt"]) el.style.removeProperty(key); }
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; schedule(); });
    observer.observe(el);
    el.addEventListener("pointermove", move, {passive:true});
    el.addEventListener("pointerleave", reset);
    window.addEventListener("scroll", schedule, {passive:true});
    mq.addEventListener("change",change);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); el.removeEventListener("pointermove",move); el.removeEventListener("pointerleave",reset); window.removeEventListener("scroll",schedule); mq.removeEventListener("change",change); };
  }, []);
  return ref;
}

export function DivisionHero({division,id}:{division:DivisionRoute;id:DivisionId}) {
  const ref = useArtDepth<HTMLElement>();
  const d=divisionEditorial[id];
  const shortLabels={development:"Laboratorios y prototipos",corporate:"Operaciones e ingeniería",academy:"Aprendizaje y experimentación",services:"Energía y automatización",sleep:"Escucha y arte cósmico"};
  return <section ref={ref} className={`division-cinematic division-cinematic-${id}`}>
    <div className="division-cinema-scene" aria-hidden="true">
      <img src={`/assets/orbitron/${id}.webp`} alt="" fetchPriority="high" decoding="async"/>
      <div className="division-cinema-orbit"><i/><i/><i/></div>
      <div className={`division-energy-field energy-${id}`}><i/><i/><i/></div>
    </div>
    <div className="division-cinema-content">
      <p className="orbi-eyebrow"><span/> {shortLabels[id]}</p>
      <h1>{division.title}</h1>
      <p className="division-cinema-headline">{d.headline}</p>
      <p className="orbi-lead">{d.lead}</p>
      <div className="scene-hero-actions"><a href="#explorar" className="orbi-action primary">{id==="sleep"?"Entrar a la sala de escucha":id==="academy"?"Explorar aprendizaje":"Explorar proyectos"}<ArrowDown size={18} aria-hidden="true"/></a><a href="#escena-3d" className="orbi-action secondary"><Box size={18} aria-hidden="true"/> Explorar en 3D</a></div>
    </div>
  </section>;
}
export function DivisionJumpNav({id}:{id:DivisionId}) {
  return <nav className="division-jump-nav" aria-label="Secciones de la división">
    <a href="#explorar">{id==="sleep"?"Sala de escucha":id==="academy"?"Aprendizaje":"Explorador"}</a>
    <a href="#escena-3d">Escena 3D</a>
    {id!=="sleep"&&<a href="#portafolio">{id==="academy"?"Publicaciones":"Portafolio"}</a>}
    <a href="#principios">{id==="sleep"?"Visión sonora":"Cómo trabajamos"}</a>
    <a href="#conectar">Conectar con ORBI</a>
  </nav>;
}

type ExploreItem = {label:string; title:string; category:string; description:string; features?:readonly string[]; status?:string; icon:ReactNode; image?:string; alt?:string; caption?:string; href:string; action:string; secondary?:{href:string;label:string}};
const projectId = (p:Project) => "project-"+p.name.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/-$/,"");
export { projectId };
function fromProject(project:Project,label:string,icon:ReactNode):ExploreItem {
  return {label,title:project.name,category:project.category,description:project.description,features:project.features,status:project.status,icon,image:project.image,alt:project.alt,caption:project.caption,href:"#"+projectId(project),action:"Ver ficha del proyecto",secondary:project.action};
}
const developmentItems=[
  fromProject(developmentProjects[4],"Movimiento 3D",<Boxes/>),
  fromProject(developmentProjects[0],"Voz local",<AudioLines/>),
  fromProject(developmentProjects[1],"Asistentes",<BrainCircuit/>),
  fromProject(developmentProjects[2],"Agentes",<Workflow/>),
  fromProject(developmentProjects[3],"IA distribuida",<Network/>),
  fromProject(developmentProjects[5],"Creación",<Camera/>)
];
const corporateItems=[
  {...fromProject(corporateProjects[0],"Analizar",<BrainCircuit/>),secondary:{href:"/climate-recovery#synthetic-demo",label:"Escenario sintético"}},
  fromProject(corporateProjects[1],"Planificar",<Workflow/>),
  fromProject(corporateProjects[4],"Inspeccionar",<ScanLine/>),
  fromProject(corporateProjects[2],"Documentar",<FileText/>)
];
const academyItems:ExploreItem[]=[
  {label:"IA local",title:academyEditions[0].title,category:academyEditions[0].series,description:academyEditions[0].text,icon:<BrainCircuit/>,image:"/assets/divisions/projects/academy-ep007.webp",alt:"Presentador digital del episodio 007",caption:"Fotograma de ORBI AI LAB 007",href:"#portafolio",action:"Explorar experimentos"},
  {label:"Energía solar",title:"ORBI Solar Academy",category:"Educación solar",description:"Contenido educativo para conocer la energía solar desde cero y comprender los sistemas fotovoltaicos.",icon:<Sun/>,href:"https://youtube.com/shorts/hIjzC7QPmks",action:"Ver publicación original"},
  {label:"Creación audiovisual",title:"ORBI Cultura Anime",category:"Guion y composición",description:creativeEditions[0].text,icon:<Camera/>,href:"#creatividad",action:"Explorar la serie"}
];
const servicesItems:ExploreItem[]=serviceLines.map((line,i)=>({
  label:line.name,title:line.name,category:"Línea de trabajo · evaluación",description:line.text,icon:i===0?<Sun/>:i===1?<Droplets/>:<Radio/>,href:i===0?"#"+projectId(serviceProjects[0]):"/contacto",action:i===0?"Ver ORBI Solar Quote":"Información de contacto",status:"Evaluación preliminar",image:i===0?serviceProjects[0].image:undefined,alt:i===0?serviceProjects[0].alt:undefined,caption:i===0?serviceProjects[0].caption:undefined
}));
const explorerConfig={
  development:{title:"Explora el laboratorio",text:"Selecciona un área y conoce el desarrollo que la representa.",items:developmentItems},
  corporate:{title:"El ciclo de trabajo operacional",text:"Revisa los proyectos que abordan distintas etapas del trabajo técnico.",items:corporateItems},
  academy:{title:"Elige tu ruta de aprendizaje",text:"Tres maneras de aprender a partir de contenido y pruebas reales.",items:academyItems},
  services:{title:"¿Qué necesitas evaluar?",text:"Selecciona una línea para conocer su alcance antes de preparar una consulta.",items:servicesItems}
};
export function DivisionExplorer({id}:{id:Exclude<DivisionId,"sleep">}) {
  const config=explorerConfig[id];
  const [selected,setSelected]=useState(0);
  const item=config.items[selected];
  return <div className={`division-explorer explorer-${id}`}>
    <div className="experience-heading"><h2>{config.title}</h2><p>{config.text}</p></div>
    <div className="experience-controls" role="group" aria-label={config.title}>
      {config.items.map((entry,i)=><button type="button" className="experience-control" key={entry.label} aria-pressed={i===selected} aria-controls="experience-selection" onClick={()=>setSelected(i)}>{entry.icon}<span>{entry.label}</span></button>)}
    </div>
    <div className="experience-stage" id="experience-selection">
      <figure className={`experience-visual ${item.image?"has-screenshot":"is-concept"}`}>
        {item.image?<img key={item.image} src={item.image} alt={item.alt??item.title} loading="lazy" decoding="async"/>:<><img src={`/assets/orbitron/${id}.webp`} alt="" loading="lazy"/><div aria-hidden="true" className="experience-symbol"><span>{item.icon}</span><i/><i/></div></>}
        <figcaption>{item.caption??"Ilustración conceptual de la división"}</figcaption>
      </figure>
      <div className="experience-copy" aria-live="polite" aria-atomic="true">
        <p className="division-kicker">{item.category}</p>
        <h3>{item.title}</h3>
        {item.status&&<span className="division-status"><span aria-hidden="true"/>{item.status}</span>}
        <p>{item.description}</p>
        {item.features&&<ul className="division-project-features">{item.features.map(f=><li key={f}>{f}</li>)}</ul>}
        <div className="experience-actions">
          <a className="orbi-action primary" href={item.href} {...(item.href.startsWith("https:")?{target:"_blank",rel:"noopener noreferrer"}:{})}>{item.action}<ArrowRight size={17} aria-hidden="true"/></a>
          {item.secondary&&<a className="division-link" href={item.secondary.href}>{item.secondary.label}<ArrowUpRight size={17} aria-hidden="true"/></a>}
        </div>
      </div>
    </div>
  </div>;
}

export function SleepListeningRoom() {
  const [selected,setSelected]=useState(1);
  const [open,setOpen]=useState(false);
  const [playing,setPlaying]=useState(false);
  const [progress,setProgress]=useState(0);
  const track=sleepTracks[selected];
  function choose(i:number) { if(i===selected)return;setOpen(false);setPlaying(false);setProgress(0);setSelected(i); }
  return <div className="listen-room">
    <div className="listen-stage">
      <div className={`listen-art ${playing?"is-listening":""}`}>
        <img className="listen-backdrop" src={track.image} alt="" loading="lazy"/>
        <div className="listen-orbit" aria-hidden="true"/><img className="listen-cover" src={track.image} alt={track.alt} loading="lazy"/>
      </div>
      <div className="listen-content">
        <p className="division-kicker"><Headphones size={18} aria-hidden="true"/> Colección {track.id}</p>
        <h3>{track.title}</h3>
        <p>{track.duration} original · muestra de 24 segundos</p>
        <div className="listen-timeline" aria-hidden="true"><span style={{width:progress+"%"}}/></div>
        <button className="orbi-action primary" type="button" aria-expanded={open} aria-controls={open?"listen-player":undefined} onClick={()=>{setOpen(!open);setPlaying(false);setProgress(0);}}>{open?"Cerrar reproductor":"Escuchar muestra"}<Play size={17} aria-hidden="true"/></button>
        {open&&<div className="sleep-player" id="listen-player"><audio key={track.id} src={track.audio} controls preload="none" aria-label={`Muestra de ${track.title}`} onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onEnded={()=>setPlaying(false)} onTimeUpdate={e=>{const a=e.currentTarget;setProgress(a.duration>0?a.currentTime/a.duration*100:0);}}/><p>Presiona reproducir para escuchar.</p></div>}
      </div>
    </div>
    <div className="listen-library" role="group" aria-label="Seleccionar composición">
      {sleepTracks.map((t,i)=><button type="button" key={t.id} onClick={()=>choose(i)} aria-pressed={selected===i} className="listen-track"><img src={t.image} alt="" loading="lazy"/><span><strong>{t.title}</strong><small>{t.duration} · muestra de 24 s</small></span><AudioLines aria-hidden="true" size={21}/></button>)}
    </div>
    <noscript><ul>{sleepTracks.map(t=><li key={t.id}><a href={t.audio}>{t.title} — abrir muestra</a></li>)}</ul></noscript>
  </div>;
}
