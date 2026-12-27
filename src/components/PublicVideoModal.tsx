import { useEffect, useRef } from "react";
import { X } from "lucide-react";
const clips: Record<string,[string,string]> = {
 "eco-general":["ORBI Ecosystem","orbi-intro"],"foton-prime":["FOTON Prime · presentación","orbi-chatbox-ia-core"],"orbi-assistant-ia-framework":["Assistant IA Framework","orbi-chatbox-ia-core"],"orbi-corp":["Corporate System · ORBI GEO","orbi-geo"],"orbi-geo":["ORBI GEO","orbi-geo"],"orbi-docs-ia":["DOCS IA","orbi-docs-ia"],"orbi-doc-scan-pro":["DOCS IA · presentación","orbi-docs-ia"],"orbi-media-core-ia":["Media Core IA","orbi-media-core-ia"]
};
export default function PublicVideoModal({id,onClose}:{id:string;onClose:()=>void}){
 const ref=useRef<HTMLDialogElement>(null);
 useEffect(()=>{const dialog=ref.current;dialog?.showModal();return()=>dialog?.close();},[]);
 const clip=clips[id];
 return <dialog ref={ref} className="season-video-dialog" onCancel={onClose} aria-labelledby="season-video-title"><div className="season-video-heading"><h2 id="season-video-title">{clip?.[0]??"Presentaciones ORBI"}</h2><button onClick={onClose} aria-label="Cerrar video"><X/></button></div>{clip?<video controls playsInline preload="none" src={"/assets/videos/"+clip[1]+".mp4"}/>:<p>Este proyecto no tiene una presentación local publicada. <a href="#orbi-en-video" onClick={onClose}>Explorar videos oficiales</a>.</p>}</dialog>;
}
