import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, Box, Compass, MessageCircle, Play, X } from "lucide-react";
import { useFotonModel } from "../hooks/useFotonModel";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import type { DivisionRoute } from "../content/routes";
import FotonGuidedChat from "./FotonGuidedChat";

type GuideContext={id:string;label:string;message:string;href:string;action:string};
const homeContexts:readonly GuideContext[]=[
  {id:"hero",label:"Bienvenido a ORBI",message:"Soy FOTON. Te acompaño a descubrir las seis divisiones de nuestro universo.",href:"#divisiones",action:"Explorar los mundos"},
  {id:"divisiones",label:"Seis mundos conectados",message:"Cada división tiene su propia energía. En el atlas puedes elegir la que más te interese.",href:"#en-accion",action:"Ver proyectos reales"},
  {id:"en-accion",label:"ORBI en acción",message:"Estás explorando nuestras capturas y presentaciones originales. Puedes ampliar cada imagen o entrar al proyecto.",href:"#foton-orbit",action:"Conocer a FOTON"},
  {id:"foton-orbit",label:"Mi modelo original",message:"Activa el visor para explorar mi modelo 3D desde diferentes perspectivas.",href:"#foton-prime",action:"Conversar en FOTON Prime"},
  {id:"pvmetrics-showcase",label:"Energía e ingeniería",message:"PVMetrics IA es una propuesta de inteligencia operacional fotovoltaica. La demo utiliza escenarios sintéticos.",href:"/projects/orbi-pvmetrics",action:"Consultar ficha técnica"},
  {id:"foton-prime",label:"FOTON Prime",message:"Aquí puedes hacer preguntas sobre ORBI. Las conexiones externas y WhatsApp todavía no están activas.",href:"#foton-prime",action:"Abrir la consola"},
  {id:"season-one-final-cta",label:"Conecta con ORBI",message:"¿Tienes una idea o necesitas información? Consulta nuestros canales oficiales.",href:"/contacto",action:"Contacto"},
];
function divisionContexts(division:DivisionRoute):readonly GuideContext[]{
  const first=division.id==="games"?"catalogo":"explorar";
  return [
    {id:"main-content",label:division.title,message:division.summary+" Te ayudo a orientarte por esta división.",href:"#"+first,action:division.id==="games"?"Explorar los juegos":division.id==="sleep"?"Abrir sala de escucha":"Explorar la división"},
    {id:first,label:division.title,message:division.description,href:"#escena-3d",action:"Visitar la escena 3D"},
    {id:"escena-3d",label:"Exploración 3D",message:"Activa la escena conceptual de esta división para descubrir sus perspectivas. El modelo se carga cuando lo solicitas.",href:division.id==="sleep"?"#principios":division.id==="games"?"/#divisiones":"#portafolio",action:division.id==="sleep"?"Conocer la visión":division.id==="games"?"Volver al atlas":"Ver el portafolio"},
    {id:"portafolio",label:"Proyectos y publicaciones",message:"Consulta las fichas y su estado de desarrollo; los conceptos y las demostraciones están identificados.",href:"#conectar",action:"Conectar con ORBI"},
    {id:"conectar",label:"Contacto ORBI",message:"Nuestros canales oficiales están disponibles para conocer más sobre los proyectos.",href:"/contacto",action:"Abrir contacto"},
  ];
}

export default function FotonCompanion({division,onPlayVideo}:{division?:DivisionRoute;onPlayVideo?:(id:string)=>void}) {
  const [open,setOpen]=useState(false);
  const [modelFailed,setModelFailed]=useState(false);
  const [modelLoaded,setModelLoaded]=useState(false);
  const [viewer,setViewer]=useState<(HTMLElement&{loaded?:boolean})|null>(null);
  const [current,setCurrent]=useState(division?"main-content":"hero");
  const [manualAngle,setManualAngle]=useState<number|null>(null);
  const launcher=useRef<HTMLButtonElement>(null), closeButton=useRef<HTMLButtonElement>(null);
  const model=useFotonModel(open);
  const reduced=usePrefersReducedMotion();
  const contexts=division?divisionContexts(division):homeContexts;
  const found=contexts.find(item=>item.id===current)??contexts[0];
  const angle=(contexts.indexOf(found)%3-1)*22;
  useEffect(()=>{
    const routeContexts=division?divisionContexts(division):homeContexts;
    const elements=routeContexts.map(c=>document.getElementById(c.id)).filter((el):el is HTMLElement=>!!el);
    let frame=0;
    const update=()=>{frame=0;const target=window.innerHeight*.36;let best=routeContexts[0].id;for(const el of elements){if(el.getBoundingClientRect().top<=target)best=el.id;}setCurrent(best);};
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(update);};
    window.addEventListener("scroll",schedule,{passive:true});window.addEventListener("resize",schedule,{passive:true});schedule();
    return()=>{cancelAnimationFrame(frame);window.removeEventListener("scroll",schedule);window.removeEventListener("resize",schedule);};
  },[division]);
  useEffect(()=>{if(open)closeButton.current?.focus({preventScroll:true});},[open]);
  useEffect(()=>{
    if(!viewer)return;
    const ready=()=>setModelLoaded(true);
    const error=()=>{setModelFailed(true);setModelLoaded(false);};
    viewer.addEventListener("load",ready);viewer.addEventListener("error",error);
    if(viewer.loaded)ready();
    const timeout=window.setTimeout(()=>{if(!viewer.loaded)error();},20000);
    return()=>{viewer.removeEventListener("load",ready);viewer.removeEventListener("error",error);window.clearTimeout(timeout);};
  },[viewer]);
  function close(restore=true){setOpen(false);setManualAngle(null);setModelLoaded(false);setModelFailed(false);if(restore)launcher.current?.focus({preventScroll:true});}
  const prime=division?"/#foton-prime":"#foton-prime";
  return <div className="foton-guide" onKeyDown={e=>{if(e.key==="Escape"&&open){e.stopPropagation();close();}}}>
    {open&&<aside id="foton-guide-panel" className="foton-guide-panel" aria-label="Guía de FOTON">
      <div className="foton-guide-head"><div><p><Compass size={14} aria-hidden="true"/> FOTON · Guía ORBI</p><h2>{found.label}</h2></div><button type="button" ref={closeButton} className="foton-guide-close" onClick={()=>close()} aria-label="Cerrar guía de FOTON"><X size={23}/></button></div>
      <div className="foton-guide-intro">
        <div className="foton-guide-avatar">
          {(!modelLoaded||model.failed||modelFailed)&&<img src="/assets/models/foton-poster.webp" alt="FOTON" width="112" height="112"/>}
          {model.ready&&!model.failed&&!modelFailed&&React.createElement("model-viewer",{ref:setViewer,src:"/assets/models/orbi-foton.glb",alt:"Modelo 3D original de FOTON",className:"foton-guide-model"+(modelLoaded?" is-loaded":""),"camera-orbit":`${reduced?0:manualAngle??angle}deg 72deg 105%`,"camera-controls":true,"disable-zoom":true,"interpolation-decay":reduced?"0":"170","interaction-prompt":"none",loading:"eager",onPointerDown:()=>setManualAngle(old=>old??angle)})}
        </div>
        <div><p>{found.message}</p>{(model.failed||modelFailed)&&<p className="foton-fallback" role="status">Vista 3D no disponible. La guía sigue activa.</p>}<a className="foton-context-link" href={found.href} onClick={()=>close(false)}>{found.action}<ArrowRight size={17} aria-hidden="true"/></a></div>
      </div>
      <div className="foton-guide-actions"><a href={prime} onClick={()=>close(false)} className="orbi-action primary"><MessageCircle size={17} aria-hidden="true"/> FOTON Prime</a>{onPlayVideo?<button type="button" className="orbi-action secondary" onClick={()=>{close();onPlayVideo("eco-general");}}><Play size={16} aria-hidden="true"/> Video ORBI</button>:<a href="/#divisiones" className="orbi-action secondary" onClick={()=>close(false)}><Box size={16} aria-hidden="true"/> Atlas</a>}</div>
      <FotonGuidedChat homePrefix={division?"/":""} onNavigate={()=>close(false)}/>
    </aside>}
    <button type="button" ref={launcher} className="foton-guide-launch" aria-label={open?"Minimizar ORBI FOTON":"Abrir ORBI FOTON"} aria-expanded={open} aria-controls={open?"foton-guide-panel":undefined} onClick={()=>open?close():setOpen(true)}>
      <img src="/assets/models/foton-poster.webp" alt="" width="58" height="58"/><span>FOTON</span>
    </button>
  </div>;
}
