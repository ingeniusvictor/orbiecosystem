import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import type { CinemaEntry } from "../content/cinema";

export default function ProjectImageDialog({entry,onClose}:{entry:CinemaEntry;onClose:()=>void}) {
  const ref=useRef<HTMLDialogElement>(null);
  const [failed,setFailed]=useState(false);
  useEffect(()=>{
    const dialog=ref.current;
    const trigger=document.activeElement instanceof HTMLElement?document.activeElement:null;
    dialog?.showModal();
    return()=>{dialog?.close();trigger?.focus({preventScroll:true});};
  },[]);
  return <dialog ref={ref} className="project-image-dialog" aria-labelledby="project-image-title" onCancel={e=>{e.preventDefault();onClose();}}>
    <div className="project-image-head"><h2 id="project-image-title">{entry.title}</h2><button type="button" onClick={onClose} aria-label="Cerrar imagen"><X size={24}/></button></div>
    <figure>{failed?<p role="status" className="project-image-error">No se pudo cargar la imagen. Puedes cerrar el visor o continuar a la ficha del proyecto.</p>:<img src={entry.media} alt={entry.alt} onError={()=>setFailed(true)}/>}<figcaption>{entry.note}</figcaption></figure>
    <a className="orbi-action secondary" href={entry.href}>{entry.action}</a>
  </dialog>;
}
