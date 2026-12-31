import {useEffect,useRef,useState} from "react";
import {ANSWER_TIMEOUT_MS,LOAD_TIMEOUT_MS,DIAGNOSTIC_TIMEOUT_MS,MODEL_CACHE,type DiagnosticReport,type DiagnosticStage,type WorkerIn,type WorkerOut} from "./protocol";
import {safeModelAnswer} from "./knowledge";
type State="idle"|"checking"|"loading"|"ready"|"generating"|"error"|"unsupported";
export type LocalModelResult={id:number;text:string;elapsedMs:number;tokens:number};
export function useLocalModel(){
 const [state,setState]=useState<State>("idle"),[status,setStatus]=useState("IA desactivada"),[progress,setProgress]=useState<{loaded:number;total:number}|null>(null);
 const [result,setResult]=useState<LocalModelResult|null>(null),[compatible,setCompatible]=useState<boolean|null>(null),[loadTime,setLoadTime]=useState<number|null>(null);
 const [cachedFiles,setCachedFiles]=useState<number|null>(null);
 const [diagnostic,setDiagnostic]=useState<DiagnosticReport|null>(null),[testing,setTesting]=useState(false);
 const worker=useRef<Worker|null>(null),sequence=useRef(0),timer=useRef<number|undefined>(undefined),current=useRef<State>("idle"),request=useRef(0);
 const transition=(next:State,label:string)=>{current.current=next;setState(next);setStatus(label);};
 function clearTimer(){if(timer.current!==undefined){window.clearTimeout(timer.current);timer.current=undefined;}}
 function release(){sequence.current++;clearTimer();worker.current?.terminate();worker.current=null;}
 function stop(label="IA desactivada. La guía verificada sigue disponible."){release();setTesting(false);transition("idle",label);setProgress(null);setLoadTime(null);}
 function fail(label:string){release();setTesting(false);transition("error",label);setProgress(null);setLoadTime(null);}
 useEffect(()=>{
   setCompatible(!!(navigator as Navigator&{gpu?:unknown}).gpu&&typeof Worker!=="undefined"&&typeof DecompressionStream!=="undefined"&&window.isSecureContext);
   const exit=()=>{release();};
   window.addEventListener("pagehide",exit);
   const resume=(e:PageTransitionEvent)=>{if(e.persisted){transition("idle","IA desactivada. Puedes volver a activarla.");setProgress(null);setLoadTime(null);setResult(null);}};
   window.addEventListener("pageshow",resume);
   return()=>{window.removeEventListener("pagehide",exit);window.removeEventListener("pageshow",resume);release();};
 },[]);
 useEffect(()=>{
   if(typeof caches==="undefined")return;
   let alive=true;
   void (async()=>{
     try{
       const exists=await caches.has(MODEL_CACHE);
       const count=exists?(await (await caches.open(MODEL_CACHE)).keys()).length:0;
       if(alive)setCachedFiles(count);
     }catch{if(alive)setCachedFiles(null);}
   })();
   return()=>{alive=false;};
 },[state]);
 function localError(stage:DiagnosticStage,code:string,detail:string){
   setDiagnostic(prev=>({...{wasm:null,gpu:null,gpuTest:null,fp16:null},...prev,stage,code,detail}));
 }
 async function start(mode:"load"|"diagnose"="load"){
   if(!["idle","unsupported","error"].includes(current.current))return;
   setTesting(mode==="diagnose");setDiagnostic(null);
   setResult(null);setLoadTime(null);setProgress(null);transition("checking","Comprobando el motor local…");
   const run=++sequence.current;
   try{
      if(!window.isSecureContext||typeof Worker==="undefined"||typeof DecompressionStream==="undefined"){
        localError("worker","BROWSER_UNSUPPORTED","Se requiere HTTPS, Web Worker y descompresión gzip.");
        setTesting(false);transition("unsupported","Este navegador no admite el modo experimental. Usa la guía verificada.");return;
      }
      transition(mode==="diagnose"?"checking":"loading","Preparando el laboratorio…");
      const instance=new Worker(new URL("./foton.worker.ts",import.meta.url),{type:"module"});
      worker.current=instance;
      instance.onmessage=(event:MessageEvent<WorkerOut>)=>{
        if(worker.current!==instance||run!==sequence.current)return;
        const m=event.data;
        if(m.type==="diagnostic")setDiagnostic(m.report);
        if(m.type==="progress"){if(current.current!=="loading"&&current.current!=="checking")return;setStatus(m.label);setProgress(typeof m.loaded==="number"&&typeof m.total==="number"&&m.total>0?{loaded:m.loaded,total:m.total}:null);}
        if(m.type==="checked"){stop("Pruebas básicas de WebAssembly y WebGPU superadas. Puedes activar Qwen.");}
        if(m.type==="ready"){clearTimer();setProgress(null);setLoadTime(m.elapsedMs);transition("ready","Qwen cargado · inferencia de prueba completada");}
        if(m.type==="answer"&&m.id===request.current){clearTimer();const text=safeModelAnswer(m.text);setResult({...m,text});transition("ready",text?"Respuesta experimental recibida":"El modelo no produjo texto utilizable. Consulta la evidencia.");}
        if(m.type==="error")fail(m.message);
      };
      instance.onerror=()=>{localError("worker","WORKER_ERROR","El navegador no pudo ejecutar el worker; comprueba el navegador y sus permisos.");fail("No se pudo iniciar o ejecutar el motor. La guía verificada sigue disponible.");};
      instance.onmessageerror=()=>{localError("worker","MESSAGE_ERROR","No se pudo leer el mensaje del worker.");fail("No se pudo leer la respuesta del motor. La guía verificada sigue disponible.");};
      timer.current=window.setTimeout(()=>{localError("timeout","LOAD_TIMEOUT","Se agotó el tiempo de prueba o carga.");fail("El tiempo de carga se agotó. Puedes reintentar o seguir con la guía.");},mode==="diagnose"?DIAGNOSTIC_TIMEOUT_MS:LOAD_TIMEOUT_MS);
      instance.postMessage({type:mode} satisfies WorkerIn);
   }catch{if(run===sequence.current){localError("worker","WORKER_START","No se pudo crear el motor local.");fail("Error al comprobar el dispositivo o cargar el motor.");}}
 }
 function ask(id:number,question:string,context:string,history:string){
   if(current.current!=="ready"||!worker.current)return false;
   setResult(null);transition("generating","FOTON está generando en tu dispositivo…");request.current=id;
   timer.current=window.setTimeout(()=>{localError("timeout","ANSWER_TIMEOUT","La generación superó el tiempo límite.");fail("La respuesta superó el tiempo límite. Consulta la evidencia verificada.");},ANSWER_TIMEOUT_MS);
   worker.current.postMessage({type:"ask",id,question,context,history} satisfies WorkerIn);return true;
 }
 async function clearCache(){
   stop();setResult(null);
   try{if(typeof caches!=="undefined"){await caches.delete(MODEL_CACHE);setCachedFiles(0);setDiagnostic(null);setStatus("Caché del modelo eliminada. El runtime del sitio puede seguir en la caché normal del navegador.");}else setStatus("El navegador no dispone de almacenamiento de caché.");}
   catch{setStatus("No se pudo borrar la caché; utiliza la configuración de almacenamiento del navegador.");}
 }
 return {state,status,progress,result,compatible,loadTime,cachedFiles,diagnostic,testing,start,stop,ask,clearCache,clearResult:()=>setResult(null)};
}
