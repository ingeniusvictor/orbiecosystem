import React,{useEffect,useRef,useState} from "react";
import { ArrowRight, Box, Compass, Layers, MessageCircle } from "lucide-react";
import {useFotonModel} from "../hooks/useFotonModel";
import {usePrefersReducedMotion} from "../hooks/usePrefersReducedMotion";
const chapters=[
 {title:"Conoce a FOTON",text:"El personaje original de ORBI que conecta la identidad energética del universo con la experiencia digital.",icon:Compass,angle:0,zoom:110,action:"Explorar las divisiones",target:"divisiones"},
 {title:"Explora su núcleo",text:"Gira el modelo y descubre su volumen desde distintas perspectivas. El mismo recurso 3D de la versión avanzada.",icon:Layers,angle:70,zoom:90,action:"Conocer las capacidades",target:"orbi-capacidades"},
 {title:"Conversa con el ecosistema",text:"FOTON Prime reúne orientación sobre proyectos y divisiones. La conexión con WhatsApp y los conectores externos es una evolución prevista.",icon:MessageCircle,angle:-25,zoom:120,action:"Ir a FOTON Prime",target:"foton-prime"}
] as const;
export default function OrbitStory({onNavigate}:{onNavigate:(id:string)=>void}){
 const [enabled,setEnabled]=useState(false);const [active,setActive]=useState(0);const [error,setError]=useState(false);const [visible,setVisible]=useState(false);
 const root=useRef<HTMLElement>(null);const reduced=usePrefersReducedMotion();const model=useFotonModel(enabled&&visible);
 useEffect(()=>{const el=root.current;if(!el||!window.IntersectionObserver)return;const observer=new IntersectionObserver(e=>setVisible(e[0].isIntersecting),{rootMargin:"250px"});observer.observe(el);return()=>observer.disconnect();},[]);
 useEffect(()=>{if(reduced||!visible||!window.matchMedia("(min-width:801px)").matches)return;const el=root.current;if(!el)return;let frame=0;const update=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{const r=el.getBoundingClientRect();const progress=Math.max(0,Math.min(.999,(innerHeight*.37-r.top)/Math.max(1,r.height-innerHeight*.35)));setActive(Math.floor(progress*chapters.length));});};window.addEventListener("scroll",update,{passive:true});update();return()=>{cancelAnimationFrame(frame);window.removeEventListener("scroll",update);};},[reduced,visible]);
 const current=chapters[active];
 return <section id="foton-orbit" ref={root} className="orbi-wrap season-story">
  <div className="season-stage"><div className="season-stage-viewport">
   <div className="season-orbit-ring ring-one"/><div className="season-orbit-ring ring-two"/>
   {model.ready&&!model.failed&&!error?React.createElement("model-viewer",{src:"/assets/models/orbi-foton.glb",alt:"FOTON, modelo 3D original de ORBI",className:"season-model", "camera-orbit":`${current.angle}deg 72deg ${current.zoom}%`,"camera-controls":true,"disable-zoom":true,"interaction-prompt":"none","interpolation-decay":reduced?"0":"140",loading:"eager","animation-name":"Reposo",autoplay:!reduced,exposure:"1.1","shadow-intensity":"0.4",onError:()=>setError(true)}):<img className="season-stage-poster" src="/assets/models/foton-poster.webp" alt="FOTON, render del modelo original" loading="lazy" width="709" height="570"/>}
   <div className="season-stage-label"><span/> FOTON · Modelo 3D original</div>
   <div className="season-stage-controls">{chapters.map((c,i)=><button key={c.title} aria-label={c.title} aria-pressed={active===i} onClick={()=>{setActive(i);if(!reduced&&window.matchMedia("(min-width:801px)").matches)document.getElementById("orbit-step-"+i)?.scrollIntoView({behavior:"smooth",block:"center"});}}>{i+1}</button>)}</div>
   <button className="orbi-action secondary season-enable" onClick={()=>{setEnabled(e=>!e);setError(false);}}><Box size={17}/>{enabled?"Desactivar 3D":"Activar modelo 3D"}</button>
  </div>{enabled&&(error||model.failed)&&<p role="status">La vista 3D no está disponible en este dispositivo. Puedes seguir explorando.</p>}</div>
  <div className="season-story-copy"><p className="season-eyebrow"><span/> Experiencia interactiva</p><h2>El núcleo <em>toma vida.</em></h2>
   {chapters.map(({title,text,icon:Icon,action,target},i)=><article key={title} id={"orbit-step-"+i} className={"season-chapter"+(active===i?" is-active":"")}><Icon size={24} aria-hidden="true"/><h3>{title}</h3><p>{text}</p><button className="orbi-text-link" onClick={()=>onNavigate(target)}>{action}<ArrowRight size={17}/></button></article>)}
  </div>
 </section>;
}
