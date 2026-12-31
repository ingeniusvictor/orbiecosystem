import {useEffect,useRef,useState} from "react";
import { ArrowLeft,ArrowRight, Bot,Box, Cpu, Clipboard, Database, Eraser, HardDrive, MessageCircle, ShieldCheck, Sparkles, Square, Zap } from "lucide-react";
import CorporateShell from "./components/CorporateShell";
import AnimatedFoton,{type FotonState} from "./components/AnimatedFoton";
import {prepareContext,publicFacts} from "./foton/knowledge";
import {diagnosticLabels,MODEL_REVISION} from "./foton/protocol";
import {useLocalModel} from "./foton/useLocalModel";
import {completeTurn,interruptPending,MAX_PENDING,newTurn,recentHistory,type ConversationTurn} from "./foton/conversation";
const prompts=["¿Qué divisiones tiene ORBI?","¿Puedo jugar Nexus Serpent?","¿Qué es PVMetrics IA?","¿Qué es la IA local?"];
export default function FotonLabApp({path}:{path:string}){
 const ai=useLocalModel();
 const [draft,setDraft]=useState(""),[turns,setTurns]=useState<ConversationTurn[]>([]);
 const [consent,setConsent]=useState(false),[avatarEnabled,setAvatarEnabled]=useState(false),[signal,setSignal]=useState(0),[avatarPhase,setAvatarPhase]=useState<FotonState>("greeting");
 const [copyStatus,setCopyStatus]=useState("");
 const field=useRef<HTMLInputElement>(null),messages=useRef<HTMLDivElement>(null),stickToBottom=useRef(true),nextId=useRef(0),inFlight=useRef<number|null>(null);
 const pending=turns.filter(t=>t.status==="queued"||t.status==="generating").length;
 const queueFull=pending>=MAX_PENDING;
 const loading=ai.state==="checking"||ai.state==="loading", generating=ai.state==="generating", active=loading||generating||ai.state==="ready";
 useEffect(()=>{
   const id=inFlight.current;
   if(id!==null&&ai.state==="ready"&&ai.result?.id===id){
     inFlight.current=null;const result=ai.result;setTurns(list=>completeTurn(list,id,result));
     if(turns.some(t=>t.id===id)){setAvatarPhase(result.text?"answer":"idle");setSignal(s=>s+1);}return;
   }
   if(ai.state==="idle"||ai.state==="error"||ai.state==="unsupported"){
     inFlight.current=null;
     if(pending)setTurns(interruptPending);
     if(ai.state!=="idle")setAvatarPhase("error");
     return;
   }
   if(ai.state==="ready"&&inFlight.current===null){
     const next=turns.find(t=>t.status==="queued");
     if(next&&ai.ask(next.id,next.question,prepareContext(next.reply.sources),recentHistory(turns,next.id))){
       inFlight.current=next.id;setTurns(list=>list.map(t=>t.id===next.id?{...t,status:"generating"}:t));setAvatarPhase("thinking");
     }else if(!next){setAvatarPhase(p=>p==="thinking"?"idle":p);}
   }
   if(ai.state==="loading"||ai.state==="checking"||ai.state==="generating")setAvatarPhase("thinking");
 },[ai.state,ai.result,turns,pending]);
 useEffect(()=>{const node=messages.current;if(node&&stickToBottom.current)node.scrollTop=node.scrollHeight;},[turns]);
 function submit(value:string){
   const q=value.trim().slice(0,300);if(!q||queueFull)return;
   const turn=newTurn(++nextId.current,q,turns,ai.state==="ready"||generating);
   stickToBottom.current=true;setTurns(list=>[...list,turn]);setDraft("");setSignal(s=>s+1);
   if(!generating){setAvatarPhase(turn.thanks?"thanks":turn.reply.sources.length?turn.status==="queued"?"thinking":"answer":"confused");}
   field.current?.focus({preventScroll:true});
 }
 function clearConversation(){
   // An in-progress generation may finish in the worker; its old id cannot enter the new history.
   // No worker restart or model release is needed.
   setTurns([]);setDraft("");stickToBottom.current=true;setAvatarPhase(generating?"thinking":"greeting");field.current?.focus({preventScroll:true});
 }
 return <CorporateShell path={path}><div className="orbi-wrap orbi-inner-page foton-lab">
   <a className="orbi-breadcrumb" href="/#foton-prime"><ArrowLeft size={17} aria-hidden="true"/> FOTON Prime</a>
   <header className="foton-lab-title"><p className="orbi-eyebrow"><span/> ORBI · AI LAB</p><h1>FOTON <em>Local Intelligence.</em></h1><p>Consulta nuestro universo con conocimiento público verificado. Activa el modelo experimental únicamente si quieres probar inteligencia generativa en tu propio dispositivo.</p></header>
   <div className="foton-lab-grid">
     <aside className="foton-lab-control" aria-label="Avatar y motor local">
       <div className={"foton-lab-portrait phase-"+avatarPhase}>
         <div className="foton-lab-stage">
           <div className="foton-lab-orbit" aria-hidden="true"/>
           <AnimatedFoton enabled={avatarEnabled} state={avatarPhase} signal={signal} className="foton-lab-avatar"/>
         </div>
         <div className="foton-lab-portrait-foot"><span><i/> {generating?"Pensando":loading?"Preparando":avatarPhase==="listening"?"Escuchando":avatarPhase==="error"?"Modo de respaldo":avatarPhase==="answer"?"Respondiendo":avatarPhase==="confused"?"Sin evidencia":"FOTON listo"}</span><button type="button" onClick={()=>{setAvatarEnabled(v=>!v);setAvatarPhase("greeting");setSignal(s=>s+1);}}><Box size={16} aria-hidden="true"/> {avatarEnabled?"Desactivar avatar 3D":"Animar avatar 3D"}</button></div>
       </div>
       <div className="foton-lab-engine">
         <div className="foton-engine-heading"><Cpu aria-hidden="true" size={24}/><div><h2>Motor Qwen3.5-0.8B</h2><p>Prueba · WebGPU, cuantización Q4</p></div></div>
         <div className="foton-lab-status" role="status"><i className={ai.state==="ready"?"status-ready":""}/>{ai.status}</div>
         {loading&&<div className="foton-progress">{ai.progress?<><progress max={ai.progress.total} value={Math.min(ai.progress.loaded,ai.progress.total)} aria-label="Progreso del archivo"/><span>{(ai.progress.loaded/1e6).toFixed(1)} / {(ai.progress.total/1e6).toFixed(1)} MB · archivo actual o lote informado</span></>:<progress aria-label="Preparación del motor"/>}</div>}
         {ai.loadTime!==null&&<p className="foton-lab-note">Inicialización y prueba: {(ai.loadTime/1000).toFixed(1)} s en este dispositivo.</p>}
         {ai.compatible===false&&<p className="foton-lab-note">No se detectó soporte básico de WebGPU o del worker. La guía funciona sin GPU.</p>}
         <p className="foton-lab-note"><HardDrive size={16} aria-hidden="true"/> Descarga inicial estimada: 0,75–0,9 GB. Usa Wi-Fi y deja memoria y almacenamiento disponibles.</p>
         {!!ai.cachedFiles&&<p className="foton-lab-note"><Database size={16} aria-hidden="true"/> Se detectaron archivos en la caché de este sitio. El motor reutilizará los compatibles y descargará los que falten.</p>}
         {ai.diagnostic&&<div className="foton-diagnostic" aria-label="Diagnóstico del motor">
           <strong>Diagnóstico del dispositivo</strong>
           <dl>{([["WebAssembly",ai.diagnostic.wasm],["Adaptador WebGPU",ai.diagnostic.gpu],["Prueba de cálculo",ai.diagnostic.gpuTest],["FP16 (opcional)",ai.diagnostic.fp16]] as const).map(([name,value])=><div key={name}><dt>{name}</dt><dd data-result={String(value)}>{value===null?"Pendiente":value?"Disponible":name.includes("FP16")?"No disponible":"No superado"}</dd></div>)}</dl>
           <p>Etapa: {diagnosticLabels[ai.diagnostic.stage]}</p>
           {ai.diagnostic.code&&<p className="foton-diagnostic-error"><strong>{ai.diagnostic.code}</strong>{ai.diagnostic.detail&&<span>{ai.diagnostic.detail}</span>}</p>}
           {ai.diagnostic.failedFile?<p>Archivo afectado: {ai.diagnostic.failedFile}</p>:ai.diagnostic.lastFile&&<p>Último archivo solicitado: {ai.diagnostic.lastFile}</p>}
           {ai.diagnostic.blockedHost&&<p>Destino bloqueado por la web: {ai.diagnostic.blockedHost}</p>}
           <button type="button" className="foton-text-action" onClick={async()=>{try{await navigator.clipboard.writeText("FOTON Lab · "+MODEL_REVISION.slice(0,7)+" · Q4\n"+JSON.stringify(ai.diagnostic,null,2));setCopyStatus("Diagnóstico copiado");}catch{setCopyStatus("Selecciona el texto del diagnóstico para copiarlo.");}}}><Clipboard size={16} aria-hidden="true"/> Copiar diagnóstico</button>
           <p role="status">{copyStatus}</p>
         </div>}
         {!active&&<>
           <button type="button" className="orbi-action secondary" onClick={()=>{setCopyStatus("");void ai.start("diagnose");}}><Cpu size={17} aria-hidden="true"/> Comprobar dispositivo (sin modelo)</button>
           <p className="foton-lab-note">Comprueba el motor local y WebGPU antes de descargar los pesos de Qwen. Solo carga el runtime del sitio.</p>
           <details className="foton-engine-help"><summary>¿Ya tienes Qwen instalado?</summary><p>Al activar, FOTON comprueba WebGPU, prepara el motor, descarga los archivos que falten y ejecuta una prueba local. Si conservas la caché de este mismo sitio y dominio, puede reutilizar los archivos. Una instalación de Ollama, LM Studio o GGUF no se detecta ni se reutiliza automáticamente; es un entorno distinto.</p><p>Las vistas previas con dominios diferentes tienen cachés separadas. Borrar los datos del navegador puede obligar a descargar de nuevo.</p></details><label className="foton-consent"><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)}/><span>Acepto descargar y almacenar los archivos del modelo experimental.</span></label><button type="button" className="orbi-action primary" onClick={()=>{setAvatarPhase("thinking");setCopyStatus("");void ai.start();}} disabled={!consent||ai.compatible===false}><Zap size={17} aria-hidden="true"/> {ai.state==="error"?"Reintentar modelo":"Activar IA local"}</button></>}
         {active&&<button type="button" className="orbi-action secondary" onClick={()=>{ai.stop(ai.testing?"Prueba cancelada.":loading?"Descarga cancelada; los archivos ya almacenados pueden conservarse.":"IA liberada. La guía continúa disponible.");setAvatarPhase("idle");}}><Square size={16} aria-hidden="true"/> {ai.testing?"Cancelar prueba":loading?"Cancelar descarga":generating?"Detener IA":"Liberar IA"}</button>}
         <button type="button" className="foton-text-action" onClick={()=>{setConsent(false);setAvatarPhase("idle");void ai.clearCache();}}><Eraser size={16} aria-hidden="true"/> Borrar caché del modelo</button>
         <p className="foton-lab-note">No se ha certificado su rendimiento en todos los dispositivos. Los archivos del modelo provienen de Hugging Face; las preguntas de este laboratorio no se envían a servicios de inferencia.</p>
       </div>
     </aside>
     <section className="foton-lab-chat" aria-labelledby="foton-lab-chat-title">
       <div className="foton-chat-heading"><div><p className="foton-chat-mode"><ShieldCheck size={17} aria-hidden="true"/> Conocimiento público · disponible</p><h2 id="foton-lab-chat-title">Conversa con FOTON</h2></div><button type="button" className="foton-text-action" onClick={clearConversation} disabled={!turns.length}>Limpiar conversación</button></div>
       <div ref={messages} className="foton-lab-messages" role="log" tabIndex={0} aria-label="Conversación con FOTON" aria-live="polite" onScroll={e=>{const node=e.currentTarget;stickToBottom.current=node.scrollHeight-node.scrollTop-node.clientHeight<100;}}>
       {!turns.length?<div className="foton-lab-welcome"><Bot size={28} aria-hidden="true"/><h3>¿Qué quieres descubrir?</h3><p>Pregúntame por nuestros proyectos, juegos, divisiones o conceptos básicos de IA local. Puedo consultar {publicFacts.length} registros de conocimiento público sin utilizar el modelo.</p></div>:turns.map(turn=><article className="foton-chat-turn" key={turn.id} data-turn={turn.id}>
         <div className="foton-lab-question"><span>Tú</span><p>{turn.question}</p></div>
         <div className="foton-lab-response"><p className="foton-response-label"><Database size={17} aria-hidden="true"/> Respuesta verificada</p><p>{turn.thanks?"¡De nada! Me alegra acompañarte en el universo ORBI.":turn.reply.text}</p>
         {turn.reply.sources.length>0&&!turn.thanks&&<div className="foton-source-grid">{turn.reply.sources.map(f=><a key={f.id} href={f.href}><span>{f.status}</span><strong>{f.title}</strong><span>Consultar ficha <ArrowRight size={15} aria-hidden="true"/></span></a>)}</div>}
         {turn.reply.sources.length===0&&!turn.thanks&&<a className="foton-text-action" href="/contacto">Consultar canales oficiales <ArrowRight size={16} aria-hidden="true"/></a>}</div>
         {turn.status==="queued"&&<div className="foton-generated foton-turn-queued"><Sparkles size={18} aria-hidden="true"/> En espera de la respuesta anterior.</div>}
         {turn.status==="generating"&&<div className="foton-generated"><Sparkles size={18} aria-hidden="true"/> Generando una síntesis experimental en el dispositivo…</div>}
         {turn.status==="interrupted"&&<p className="foton-lab-note">Síntesis no disponible. La respuesta verificada sigue aquí.</p>}
         {turn.generated&&<div className="foton-generated"><p className="foton-response-label"><Sparkles size={17} aria-hidden="true"/> Síntesis generada por Qwen · experimental</p><p>{turn.generated.text}</p><p className="foton-lab-note">{(turn.generated.elapsedMs/1000).toFixed(1)} s · {turn.generated.tokens} tokens generados. Contrasta con la información verificada.</p></div>}
       </article>)}
       </div>
       <div className="foton-lab-prompts" role="group" aria-label="Preguntas de ejemplo">{prompts.map(p=><button type="button" key={p} disabled={queueFull} onClick={()=>submit(p)}>{p}</button>)}</div>
       <form className="foton-lab-form" onSubmit={e=>{e.preventDefault();submit(draft);}}>
         <label className="sr-only" htmlFor="foton-local-question">Pregunta para FOTON local</label><input ref={field} id="foton-local-question" maxLength={300} value={draft} placeholder="Escribe tu siguiente pregunta…" onChange={e=>{setDraft(e.target.value);if(!generating&&!loading)setAvatarPhase(e.target.value?"listening":"idle");}}/><button type="submit" className="orbi-action primary" disabled={!draft.trim()||queueFull}><MessageCircle size={18} aria-hidden="true"/><span>Enviar</span></button>
       </form>
       {pending>0&&<p className="foton-chat-queue" role="status">{queueFull?"Cola llena. Puedes escribir otra pregunta mientras termina una respuesta.":generating?`FOTON está pensando · ${pending} de ${MAX_PENDING} consultas pendientes. Puedes seguir preguntando.`:`Preparando ${pending} consulta(s).`}</p>}
       <p className="foton-lab-privacy"><ShieldCheck size={16} aria-hidden="true"/> Historial solo en esta sesión · procesamiento local, sin búsqueda web ni WhatsApp. Evita introducir datos personales.</p>
     </section>
   </div>
   <noscript><p>Activa JavaScript para probar el laboratorio. Puedes explorar el <a href="/showroom">catálogo público ORBI</a> sin JavaScript.</p></noscript>
 </div></CorporateShell>;
}
