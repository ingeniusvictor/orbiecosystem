export const MODEL_ID="onnx-community/Qwen3.5-0.8B-ONNX";
export const MODEL_REVISION="1c0849d8d3084bc7d6f8d00789d3f3cec0a6fda6";
export const MODEL_CACHE="orbi-foton-qwen35-08b-1c0849d-v1";
export const RUNTIME_ROOT="/assets/foton-lab/runtime-v1/";
export const LOAD_TIMEOUT_MS=10*60*1000;
export const ANSWER_TIMEOUT_MS=240*1000;
export type WorkerIn={type:"load"}|{type:"diagnose"}|{type:"ask";id:number;question:string;context:string;history:string};
export type WorkerOut=
 |{type:"progress";label:string;loaded?:number;total?:number}
 |{type:"diagnostic";report:DiagnosticReport}
 |{type:"checked"}
 |{type:"ready";elapsedMs:number}
 |{type:"answer";id:number;text:string;elapsedMs:number;tokens:number}
 |{type:"error";stage:"load"|"answer";message:string;id?:number};

export const DIAGNOSTIC_TIMEOUT_MS=120*1000;
export type DiagnosticStage="runtime"|"wasm"|"gpu"|"gpu-test"|"processor"|"model"|"warmup"|"answer"|"worker"|"timeout";
export type DiagnosticReport={stage:DiagnosticStage;wasm:boolean|null;gpu:boolean|null;gpuTest:boolean|null;fp16:boolean|null;lastFile?:string;failedFile?:string;blockedHost?:string;code?:string;detail?:string};
export const diagnosticLabels:Record<DiagnosticStage,string>={runtime:"Carga del motor",wasm:"Prueba WebAssembly",gpu:"Detección de WebGPU", "gpu-test":"Prueba WebGPU",processor:"Procesador y tokenizer",model:"Archivos y sesiones de Qwen",warmup:"Primera inferencia",answer:"Generación",worker:"Comunicación con el motor",timeout:"Tiempo límite"};
