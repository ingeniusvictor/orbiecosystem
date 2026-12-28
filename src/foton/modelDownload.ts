import {MODEL_ID,MODEL_REVISION,MODEL_CACHE} from "./protocol";

const modelPrefix="/"+MODEL_ID+"/resolve/"+MODEL_REVISION+"/";
const mainPrefix="/"+MODEL_ID+"/resolve/main/";
// Transformers.js 4.3.2 checks these small config files with Range on main
// despite the caller passing a revision. Never fetch mutable model content.
const metadataFiles=new Set(["tokenizer_config.json","preprocessor_config.json"]);
const cachedMetadata=async(url:URL)=>{
  if(typeof caches==="undefined")return undefined;
  try{return await caches.match(url.href,{cacheName:MODEL_CACHE});}catch{return undefined;}
};
export class ModelDownloadError extends Error {
  constructor(public code:string,public file:string,message:string){super(message);}
}
type DownloadOptions={
  fetcher?:typeof fetch;
  delay?:(ms:number)=>Promise<void>;
  onRetry?:(file:string,nextAttempt:number)=>void;
  permitted:()=>boolean;
  findCachedMetadata?:(url:URL)=>Promise<Response|undefined>;
};
// Only the public, immutable model revision. Redirects are limited by the worker's CSP.
// No credentials, prompts, proxies or remote executable code.
export function createModelFetch({fetcher=fetch,delay=ms=>new Promise(r=>setTimeout(r,ms)),onRetry,permitted,findCachedMetadata=cachedMetadata}:DownloadOptions){
  return async (input:string|URL,init?:RequestInit):Promise<Response>=>{
    const url=new URL(input);
    const range=new Headers(init?.headers).get("range");
    const metadata=range==="bytes=0-0"&&(init?.method??"GET").toUpperCase()==="GET";
    const isPinned=url.pathname.startsWith(modelPrefix);
    const isMain=url.pathname.startsWith(mainPrefix);
    const file=isPinned?url.pathname.slice(modelPrefix.length):isMain?url.pathname.slice(mainPrefix.length):"";
    const mainMetadata=isMain&&metadata&&metadataFiles.has(file);
    const reason=!permitted()?"sin consentimiento":url.origin!=="https://huggingface.co"?"origen no autorizado":url.search||url.hash||url.username||url.password?"URL con parámetros no permitidos":!isPinned&&!mainMetadata?"revisión o ruta no autorizada":!file||!/^[a-zA-Z0-9_./-]+$/.test(file)?"archivo no autorizado":range!==null&&!metadata?"rango no autorizado":null;
    if(reason)throw new ModelDownloadError("MODEL_REQUEST_BLOCKED",file&&/^[a-zA-Z0-9_./-]+$/.test(file)?file:"","Solicitud fuera del modelo público autorizado ("+reason+").");
    if(mainMetadata)url.pathname=modelPrefix+file;
    // Return metadata of an already verified pinned cache entry without getting it again.
    if(metadata){
      const existing=await findCachedMetadata(url);
      if(existing?.status===200){
        const headers=new Headers();
        for(const name of ["content-length","content-type"]) {const value=existing.headers.get(name);if(value)headers.set(name,value);}
        void existing.body?.cancel().catch(()=>{});
        return new Response(null,{status:200,headers});
      }
    }
    for(let attempt=1;attempt<=3;attempt++){
      if(!permitted())throw new ModelDownloadError("MODEL_REQUEST_BLOCKED",file,"Descarga no autorizada.");
      const retry=async()=>{onRetry?.(file,attempt+1);await delay(750*2**(attempt-1));};
      let response:Response;
      try{response=await fetcher(url,{method:"GET",signal:init?.signal,credentials:"omit",referrerPolicy:"no-referrer",redirect:"follow",...(metadata?{headers:{"Range":"bytes=0-0"},cache:"no-store" as const}:{})});}
      catch(error){
        if(init?.signal?.aborted)throw error;
        if(attempt<3){await retry();continue;}
        throw new ModelDownloadError("NETWORK",file,"No se pudo obtener "+file+" desde Hugging Face tras 3 intentos. Puede ser una red, CORS o un dominio de descarga bloqueado.");
      }
      if(response.status===429||response.status>=500){
        if(response.body)void response.body.cancel().catch(()=>{});
        if(attempt<3){await retry();continue;}
        throw new ModelDownloadError("MODEL_HTTP",file,"Hugging Face respondió HTTP "+response.status+" al solicitar "+file+" tras 3 intentos.");
      }
      if(response.status===401||response.status===403){
        if(response.body)void response.body.cancel().catch(()=>{});
        throw new ModelDownloadError("MODEL_HTTP",file,"Hugging Face respondió HTTP "+response.status+" al solicitar "+file+".");
      }
      // Transformers handles optional missing files (e.g. HTTP 404).
      return response;
    }
    throw new ModelDownloadError("NETWORK",file,"No se pudo completar la descarga.");
  };
}
