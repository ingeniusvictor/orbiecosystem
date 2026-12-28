import {useState} from "react";
import {ArrowRight,AudioLines,BookOpen,BriefcaseBusiness,Gamepad2,Search,Sun,Code2} from "lucide-react";
import {divisions,type DivisionRoute} from "../content/routes";
import {showroomEntries} from "../content/showroom";

const interests=[
  {id:"development",label:"Crear con IA",icon:Code2,ids:["orbi-voice","l-u-m-i-a","orbi-3d-motion-studio"]},
  {id:"corporate",label:"Optimizar mi empresa",icon:BriefcaseBusiness,ids:["orbi-pvmetrics-ia","orbi-docs-ia","orbi-comander-ia"]},
  {id:"academy",label:"Aprender tecnología",icon:BookOpen,ids:["orbi-ai-lab-007-puede-tu-pc-ejecutar-ia-local","orbi-ai-lab-006-4-gb-frente-a-6-gb-de-vram","orbi-cultura-anime-cap-01-el-valor-de-una-decision"]},
  {id:"services",label:"Explorar energía solar",icon:Sun,ids:["orbi-solar-quote","orbi-te-studio"]},
  {id:"sleep",label:"Descubrir música",icon:AudioLines,ids:["sleep-006","sleep-005","sleep-009"]},
  {id:"games",label:"Jugar y explorar",icon:Gamepad2,ids:["orbi-energy-swarm","orbi-nexus-serpent","orbi-blocks-kids"]},
] as const;
export default function FotonAmbassador({division,onNavigate,onSelect}:{division?:DivisionRoute;onNavigate:()=>void;onSelect:()=>void}){
  const [active,setActive]=useState<string|undefined>(division?.id);
  const selection=interests.find(i=>i.id===active);
  const route=divisions.find(d=>d.id===active);
  const projects=selection?selection.ids.map(id=>showroomEntries.find(e=>e.id===id&&e.division.id===selection.id)).filter(e=>e!==undefined):[];
  return <div className="foton-ambassador">
    <h3>¿Qué te gustaría descubrir?</h3>
    <div className="foton-interest-grid" role="group" aria-label="Intereses para explorar ORBI">
      {interests.map(i=><button key={i.id} type="button" aria-pressed={i.id===active} onClick={()=>{setActive(i.id);onSelect();}}><i.icon size={17} aria-hidden="true"/>{i.label}</button>)}
    </div>
    <div aria-live="polite" className="foton-recommendations">
      {route&&projects.length>0?<><p className="foton-rec-intro">{route.summary} Te recomiendo empezar por:</p>
        {projects.map(entry=><a key={entry.id} className="foton-rec-card" href={entry.href} onClick={onNavigate}><span><strong>{entry.title}</strong><small>{entry.status} · {entry.category}</small></span><ArrowRight size={17} aria-hidden="true"/></a>)}
        <div className="foton-rec-links"><a href={route.path} onClick={onNavigate}>Visitar división <ArrowRight size={15} aria-hidden="true"/></a><a href={"/showroom#"+route.id} onClick={onNavigate}>Ver catálogo <Search size={15} aria-hidden="true"/></a></div>
      </>:<p className="foton-rec-intro">Elige un interés y te mostraré proyectos del catálogo oficial, con sus estados actuales.</p>}
    </div>
  </div>;
}
