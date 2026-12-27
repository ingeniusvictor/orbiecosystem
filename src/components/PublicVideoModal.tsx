import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
const clips: Record<string,[string,string]> = {
 "eco-general":["ORBI Ecosystem","orbi-intro"],"foton-prime":["FOTON Prime · presentación","orbi-chatbox-ia-core"],"orbi-assistant-ia-framework":["Assistant IA Framework","orbi-chatbox-ia-core"],"orbi-corp":["Corporate System · ORBI GEO","orbi-geo"],"orbi-geo":["ORBI GEO","orbi-geo"],"orbi-docs-ia":["DOCS IA","orbi-docs-ia"],"orbi-doc-scan-pro":["DOCS IA · presentación","orbi-docs-ia"],"orbi-chatbox-ia-core":["ORBI ChatBox IA · presentación","orbi-chatbox-ia-core"],"orbi-media-core-ia":["Media Core IA","orbi-media-core-ia"],"academy-ep007":["ORBI AI LAB 007 · extracto visual sin audio","academy-ep007"]
};
export default function PublicVideoModal({id,onClose}:{id:string;onClose:()=>void}){
 const ref=useRef<HTMLDialogElement>(null);
 const [failed,setFailed]=useState(false);
 useEffect(()=>{const dialog=ref.current;const trigger=document.activeElement instanceof HTMLElement?document.activeElement:null;dialog?.showModal();return()=>{dialog?.querySelector("video")?.pause();dialog?.close();trigger?.focus({preventScroll:true});};},[]);
 const clip=clips[id];
 return <dialog ref={ref} className="season-video-dialog" onCancel={e=>{e.preventDefault();onClose();}} aria-labelledby="season-video-title"><div className="season-video-heading"><h2 id="season-video-title">{clip?.[0]??"Presentaciones ORBI"}</h2><button onClick={onClose} aria-label="Cerrar video"><X/></button></div>{clip?<><video controls playsInline muted={id==="academy-ep007"} preload="none" onError={()=>setFailed(true)} aria-label={clip[0]} src={id==="academy-ep007"?"/assets/divisions/projects/academy-ep007.mp4":"/assets/videos/"+clip[1]+".mp4"}/>{failed&&<p role="status">No se pudo reproducir el video. Cierra la presentación e inténtalo de nuevo.</p>}</>:<p>Este proyecto no tiene una presentación local publicada. <a href="#orbi-en-video" onClick={onClose}>Explorar videos oficiales</a>.</p>}</dialog>;
}
