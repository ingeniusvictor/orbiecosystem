import { useState } from "react";
import { ArrowRight } from "lucide-react";

const answers=[
  {id:"que-es-orbi",question:"¿Qué es ORBI?",answer:"Un ecosistema tecnológico chileno con seis divisiones: software e IA, soluciones empresariales, educación, energía, experiencias sonoras y videojuegos.",label:"Ver ecosistema",href:"#divisiones"},
  {id:"servicios",question:"¿Qué ofrecen?",answer:"Explora nuestros desarrollos de software, automatización, herramientas técnicas, creación digital, soluciones de energía y experiencias propias. Las fichas indican el estado de cada proyecto.",label:"Ver proyectos",href:"#en-accion"},
  {id:"foton",question:"¿Qué es FOTON?",answer:"Soy el personaje original de ORBI y una guía interactiva. En FOTON Prime puedes consultar información del ecosistema; la búsqueda web, Notion, MCP y WhatsApp son integraciones futuras.",label:"Conocer FOTON Prime",href:"#foton-prime"},
  {id:"contacto",question:"¿Cómo contacto?",answer:"Puedes consultar los canales oficiales de ORBI Ecosystem y enviar un mensaje directo a su página empresarial.",label:"Ver contacto",href:"/contacto"},
] as const;
export default function FotonGuidedChat({homePrefix="",onNavigate,onSelect}:{homePrefix?:string;onNavigate:()=>void;onSelect?:()=>void}) {
  const [selected,setSelected]=useState(0);
  const answer=answers[selected];
  return <div className="foton-quick-questions">
    <h3>Preguntas rápidas</h3>
    <div role="group" aria-label="Preguntas rápidas de FOTON">{answers.map((a,i)=><button type="button" aria-pressed={selected===i} key={a.id} onClick={()=>{setSelected(i);onSelect?.();}}>{a.question}</button>)}</div>
    <div className="foton-answer" aria-live="polite"><p>{answer.answer}</p><a href={answer.href.startsWith("#")?homePrefix+answer.href:answer.href} onClick={onNavigate}>{answer.label}<ArrowRight size={16} aria-hidden="true"/></a></div>
  </div>;
}
