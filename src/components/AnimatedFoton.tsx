import {useEffect,useRef,useState} from "react";
import type { FotonAvatar } from "../lib/foton-avatar.js";
export type FotonState="greeting"|"idle"|"listening"|"thinking"|"answer"|"confused"|"error"|"thanks";
type Props={enabled:boolean;state:FotonState;signal?:number;className?:string;label?:string};
export default function AnimatedFoton({enabled,state,signal=0,className="",label="FOTON BABY"}:Props){
  const mount=useRef<HTMLDivElement>(null);
  const avatar=useRef<FotonAvatar|null>(null);
  const [ready,setReady]=useState(false),[failed,setFailed]=useState(false);
  const [reduced,setReduced]=useState(false);
  useEffect(()=>{
    const media=matchMedia("(prefers-reduced-motion: reduce)");
    const update=()=>setReduced(media.matches);update();media.addEventListener("change",update);
    return()=>media.removeEventListener("change",update);
  },[]);
  useEffect(()=>{
    if(!enabled)return;
    let alive=true;let instance:FotonAvatar|null=null;
    setReady(false);setFailed(false);
    const timeout=window.setTimeout(()=>{if(alive&&!avatar.current){setFailed(true);instance?.destruir();alive=false;}},20000);
    void import("../lib/foton-avatar.js").then(async({FotonAvatar})=>{
      if(!alive||!mount.current)return;
      instance=new FotonAvatar(mount.current,{modelo:"/avatar/orbi-foton-baby.glb",sigueCursor:!reduced});
      await instance.listo;
      if(!alive){instance.destruir();return;}
      avatar.current=instance;setReady(true);window.clearTimeout(timeout);
    }).catch(()=>{if(alive){instance?.destruir();setFailed(true);window.clearTimeout(timeout);}});
    return()=>{alive=false;window.clearTimeout(timeout);instance?.destruir();avatar.current=null;};
  },[enabled,reduced]);
  useEffect(()=>{
    const a=avatar.current;if(!enabled||!ready||!a)return;
    let active=true;let timer:number|undefined;
    if(reduced)a.reposo();
    else if(state==="greeting")void a.saludar();
    else if(state==="listening")a.escuchar();
    else if(state==="thinking")a.pensar();
    else if(state==="error")void a.triste();
    else if(state==="confused")void a.noEntiendo();
    else if(state==="thanks")void a.feliz();
    else if(state==="answer"){
      void a.idea("Habla").then(()=>{if(active){timer=window.setTimeout(()=>a.reposo(),4200);}});
    }else a.reposo();
    return()=>{active=false;if(timer!==undefined)window.clearTimeout(timer);};
  },[state,signal,ready,enabled,reduced]);
  return <div className={"animated-foton "+className} data-avatar-ready={enabled&&ready&&!failed?"true":"false"} data-avatar-state={state}>
    {(!enabled||!ready||failed)&&<img className="animated-foton-poster" src="/assets/models/foton-poster.webp" alt={label} width="300" height="300"/>}
    <div ref={mount} className="animated-foton-canvas" aria-hidden="true" style={{visibility:enabled&&ready&&!failed?"visible":"hidden"}}/>
    {enabled&&failed&&<span className="animated-foton-fallback" role="status">Vista 3D no disponible. La guía sigue activa.</span>}
  </div>;
}
