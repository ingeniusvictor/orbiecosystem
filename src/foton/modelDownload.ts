import {MODEL_ID,MODEL_REVISION} from "./protocol";

const modelPrefix="/"+MODEL_ID+"/resolve/"+MODEL_REVISION+"/";
export class ModelDownloadError extends Error {
  constructor(public code:string,public file:string,message:string){super(message);}
}
type DownloadOptions={
  fetcher?:typeof fetch;
  delay?:(ms:number)=>Promise<void>;
  onRetry?:(file:string,nextAttempt:number)=>void;
  permitted:()=>boolean;
};
// Only the public, immutable model revision. Redirects are limited by the worker's CSP.
// No credentials, prompts, proxies or remote executable code.
export function createModelFetch({fetcher=fetch,delay=ms=>new Promise(r=>setTimeout(r,ms)),onRetry,permitted}:DownloadOptions){
  return async (input:string|URL,init?:RequestInit):Promise<Response>=>{
    const url=new URL(input);
    const file=url.pathname.slice(modelPrefix.length);
    if(!permitted()||url.origin!=="https://huggingface.co"||!url.pathname.startsWith(modelPrefix)||!file||url.search||url.hash||url.username||url.password||!/^[a-zA-Z0-9_./-]+$/.test(file)){
      throw new ModelDownloadError("MODEL_REQUEST_BLOCKED","", "Solicitud fuera del modelo público autorizado.");
    }
    for(let attempt=1;attempt<=3;attempt++){
      if(!permitted())throw new ModelDownloadError("MODEL_REQUEST_BLOCKED",file,"Descarga no autorizada.");
      const retry=async()=>{onRetry?.(file,attempt+1);await delay(750*2**(attempt-1));};
      let response:Response;
      try{response=await fetcher(url,{method:"GET",signal:init?.signal,credentials:"omit",referrerPolicy:"no-referrer",redirect:"follow"});}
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
