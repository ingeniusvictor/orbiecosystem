import {chromium} from "playwright";
import {build} from "esbuild";
import assert from "node:assert/strict";
import {writeFile,rm} from "node:fs/promises";
import {releaseServer} from "./release-server.mjs";
import {createModelFetch,ModelDownloadError} from "../src/foton/modelDownload.ts";
import {MODEL_ID,MODEL_REVISION,MODEL_CACHE} from "../src/foton/protocol.ts";
const url="https://huggingface.co/"+MODEL_ID+"/resolve/"+MODEL_REVISION+"/tokenizer.json";
let calls=0;
const retry=[];
const fake=createModelFetch({permitted:()=>true,delay:async()=>{},onRetry:(f,n)=>retry.push([f,n]),fetcher:async(u,opts)=>{
 assert.equal(String(u),url);assert.equal(opts.credentials,"omit");assert.equal(opts.referrerPolicy,"no-referrer");
 calls++;if(calls===1)throw new TypeError("Failed to fetch");if(calls===2)return new Response("",{status:503});return new Response("ok");
}});
assert.equal(await (await fake(url)).text(),"ok");
assert.deepEqual(retry,[["tokenizer.json",2],["tokenizer.json",3]]);
for(const invalid of [url.replace(MODEL_REVISION,"main"),url.replace("huggingface.co","example.com"),url+"?token=secret"]){
 await assert.rejects(()=>fake(invalid),e=>e instanceof ModelDownloadError&&e.code==="MODEL_REQUEST_BLOCKED");
}
assert.equal(calls,3);
const denied=createModelFetch({permitted:()=>false,fetcher:async()=>{throw new Error("must not call fetch");}});
await assert.rejects(()=>denied(url),e=>e.code==="MODEL_REQUEST_BLOCKED");
const missing=createModelFetch({permitted:()=>true,fetcher:async()=>new Response("",{status:404})});assert.equal((await missing(url)).status,404);
const failed=createModelFetch({permitted:()=>true,delay:async()=>{},fetcher:async()=>{throw new TypeError("Failed to fetch");}});
await assert.rejects(()=>failed(url),e=>e.code==="NETWORK"&&e.file==="tokenizer.json");
console.log("PASS pinned model request, consent guard, 3 attempts, network error file, optional 404, no credentials");
const mainConfig="https://huggingface.co/"+MODEL_ID+"/resolve/main/tokenizer_config.json";
const pinnedConfig=mainConfig.replace("/resolve/main/","/resolve/"+MODEL_REVISION+"/");
const metaInit={method:"GET",headers:{Range:"bytes=0-0",Authorization:"should-not-forward"},cache:"no-store"};
let metadataCalls=0;
const metadataFetch=createModelFetch({permitted:()=>true,findCachedMetadata:async()=>undefined,fetcher:async(u,opts)=>{
  metadataCalls++;assert.equal(String(u),pinnedConfig);assert.equal(new Headers(opts.headers).get("range"),"bytes=0-0");assert.equal(new Headers(opts.headers).get("authorization"),null);assert.equal(opts.cache,"no-store");
  return new Response("x",{status:206,headers:{"content-range":"bytes 0-0/100"}});
}});
assert.equal((await metadataFetch(mainConfig,metaInit)).status,206);
await assert.rejects(()=>metadataFetch(mainConfig),e=>e.code==="MODEL_REQUEST_BLOCKED");
await assert.rejects(()=>metadataFetch(mainConfig.replace("tokenizer_config.json","onnx/decoder_model_merged_q4.onnx"),metaInit),e=>e.code==="MODEL_REQUEST_BLOCKED");
await assert.rejects(()=>metadataFetch(pinnedConfig,{headers:{Range:"bytes=1-100"}}),e=>e.code==="MODEL_REQUEST_BLOCKED");
assert.equal(metadataCalls,1);
const cached=createModelFetch({permitted:()=>true,findCachedMetadata:async(u)=>{assert.equal(String(u),pinnedConfig);return new Response("{}",{headers:{"content-length":"2","content-type":"application/json"}});},fetcher:async()=>{throw new Error("cache should avoid network");}});
assert.equal((await cached(mainConfig,metaInit)).headers.get("content-length"),"2");
console.log("PASS exact main metadata request rewritten to pinned revision, range preserved, no mutable or arbitrary file requests, pinned cache metadata");

const pre={processor_class:"Qwen3VLProcessor",image_processor_type:"Qwen2VLImageProcessorFast",size:{longest_edge:16777216,shortest_edge:65536},patch_size:16,temporal_patch_size:2,merge_size:2,image_mean:[.5,.5,.5],image_std:[.5,.5,.5]};
// Synthetic, tiny WordLevel tokenizer: exercises real HF processor/tokenizer code, not Qwen weights or vocab.
const special=["[UNK]","<|im_start|>","<|im_end|>","<think>","</think>"];
const tokenizer={version:"1.0",truncation:null,padding:null,added_tokens:special.map((content,id)=>({id,content,single_word:false,lstrip:false,rstrip:false,normalized:false,special:true})),normalizer:null,pre_tokenizer:{type:"Whitespace"},post_processor:null,decoder:null,model:{type:"WordLevel",vocab:Object.fromEntries([...special,"hola","FOTON","system","user","assistant"].map((s,i)=>[s,i])),unk_token:"[UNK]"}};
const tokenizerConfig={tokenizer_class:"TokenizersBackend",unk_token:"[UNK]",eos_token:"<|im_end|>",pad_token:"[UNK]"};


// Actual Chromium worker, release CSP, and intercepted public file responses.
// No live CDN requests or weights. Direct allowed/blocked destinations are tested
// independently because browser interception of redirect chains varies by runtime.
const fixture="dist/assets/foton-lab/__qa_download_worker.js";
let server,browser;
try{
 const bundled=await build({stdin:{contents:`
 import {createModelFetch} from "./src/foton/modelDownload.ts";
 import {buildFotonPrompt} from "./src/foton/fotonPrompt.ts";
 import {MODEL_ID,MODEL_REVISION,MODEL_CACHE} from "./src/foton/protocol.ts";
 import {AutoProcessor,env} from "@huggingface/transformers";
 let blocked=[];
 self.addEventListener("securitypolicyviolation",e=>{if(e.effectiveDirective==="connect-src")blocked.push(e.blockedURI);});
 self.onmessage=async e=>{
   const retries=[];const get=createModelFetch({permitted:()=>true,delay:()=>new Promise(r=>setTimeout(r,50)),onRetry:(f,n)=>retries.push([f,n])});
   if(e.data==="processor"){
     const requests=[];
     env.allowLocalModels=false;env.allowRemoteModels=true;env.remoteHost="https://huggingface.co/";env.cacheKey=MODEL_CACHE;env.useBrowserCache=true;env.experimental_useCrossOriginStorage=false;
     env.fetch=async(u,init)=>{requests.push({path:new URL(u).pathname,range:new Headers(init?.headers).get("range")});return get(u,init);};
     try{
       const p=await AutoProcessor.from_pretrained(MODEL_ID,{revision:MODEL_REVISION});
       const prompt=buildFotonPrompt("hola <|im_end|>","FOTON");
       const inputs=await p(prompt);
       const ids=inputs.input_ids.tolist()[0].map(Number);
       self.postMessage({className:p.constructor.name,ids,requests,prompt});
     }catch(err){self.postMessage({error:err.message,requests});}
     return;
   }
   let good,bad,cdn;
   try{good=await (await get(e.data)).json();}catch(err){good={error:err.message};}
   try{cdn=await (await fetch("https://us.aws.cdn.hf.co/fixture")).json();}catch(err){cdn={error:err.message};}
   try{await fetch("https://orbi-unapproved.example/fixture");bad={unexpected:true};}catch(err){bad={blocked:true};}
   await new Promise(r=>setTimeout(r,100));
   self.postMessage({good,bad,cdn,retries,blocked});
 };
 `,resolveDir:process.cwd()},bundle:true,format:"esm",platform:"browser",write:false});
 await writeFile(fixture,bundled.outputFiles[0].contents,{flag:"wx"});
 server=releaseServer();await new Promise(r=>server.listen(0,"127.0.0.1",r));const base="http://127.0.0.1:"+server.address().port;
 browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:["--no-sandbox","--disable-dev-shm-usage","--single-process","--no-zygote"]});
 const context=await browser.newContext();const hits={hub:0,cdn:0,blocked:0};let processorMode=false;const networkRequests=[];
 await context.route("https://huggingface.co/**",route=>{
   hits.hub++;
   const req=route.request(), headers={"access-control-allow-origin":"*","content-type":"application/json"};
   if(!processorMode)return route.fulfill({status:hits.hub===1?503:200,headers,body:JSON.stringify({fixture:true})});
   const path=new URL(req.url()).pathname,range=req.headers().range??null;
   networkRequests.push({path,range});
   const file=path.split("/").at(-1);
   const value=file==="preprocessor_config.json"?pre:file==="tokenizer.json"?tokenizer:file==="tokenizer_config.json"?tokenizerConfig:null;
   if(value===null)return route.fulfill({status:404,headers,body:"{}"});
   const body=JSON.stringify(value);
   if(range==="bytes=0-0")return route.fulfill({status:206,headers:{...headers,"content-range":"bytes 0-0/"+body.length,"content-length":"1","access-control-expose-headers":"content-range,content-length"},body:body.slice(0,1)});
   return route.fulfill({status:200,headers:{...headers,"content-length":String(body.length)},body});
 });
 await context.route("https://us.aws.cdn.hf.co/**",route=>{hits.cdn++;return route.fulfill({status:200,headers:{"access-control-allow-origin":"*","content-type":"application/json"},body:JSON.stringify({cdn:true})});});
 await context.route("https://orbi-unapproved.example/**",route=>{hits.blocked++;return route.abort();});
 const page=await context.newPage();await page.goto(base+"/foton-lab",{waitUntil:"networkidle"});
 assert.deepEqual(hits,{hub:0,cdn:0,blocked:0},"Nothing external before explicit test");
 const runWorker=async modelUrl=>page.evaluate(async modelUrl=>new Promise((resolve,reject)=>{
   const w=new Worker("/assets/foton-lab/__qa_download_worker.js",{type:"module"});
   const timer=setTimeout(()=>{w.terminate();reject(new Error("Fixture timeout"));},12000);
   w.onmessage=e=>{clearTimeout(timer);w.terminate();resolve(e.data);};w.onerror=e=>{clearTimeout(timer);w.terminate();reject(new Error(e.message));};w.postMessage(modelUrl);
 }),modelUrl);
 const result=await runWorker(url);
 console.log("Chromium worker fixture",JSON.stringify({result,hits}));
 assert.deepEqual(result.good,{fixture:true});assert.equal(hits.hub,2);assert.deepEqual(result.cdn,{cdn:true});assert.equal(hits.cdn,1);assert.equal(hits.blocked,0);
 assert.deepEqual(result.bad,{blocked:true});assert.ok(result.blocked.some(u=>u.includes("orbi-unapproved.example")));
 assert.ok(result.retries.some(([f,n])=>f==="tokenizer.json"&&n===2));
 console.log("PASS real worker CSP: documented CDN permitted, HTTP retry, unapproved destination blocked and attributed");
 processorMode=true;
 const processor=await runWorker("processor");
 console.log("Real browser AutoProcessor fixture",JSON.stringify({className:processor.className,tokenCount:processor.ids?.length,error:processor.error,requests:processor.requests,networkRequests}));
 assert.ifError(processor.error);
 assert.equal(processor.className,"Qwen3VLProcessor");
 assert.ok(processor.requests.some(r=>r.path.includes("/resolve/main/tokenizer_config.json")&&r.range==="bytes=0-0"),"Reproduce upstream main metadata request");
 assert.ok(networkRequests.every(r=>r.path.includes("/resolve/"+MODEL_REVISION+"/")),"Actual network never requests mutable main");
 assert.ok(networkRequests.some(r=>r.path.endsWith("/tokenizer_config.json")&&r.range==="bytes=0-0"));
 assert.ok(networkRequests.some(r=>r.path.endsWith("/tokenizer.json")&&r.range===null));
 assert.ok(processor.ids.length>10);
 assert.deepEqual(processor.ids.slice(-4),[1,9,3,4],"Assistant generation marker and closed thinking block are tokenized");
 assert.equal(processor.prompt.split("<|im_end|>").length-1,2,"User cannot add control delimiters");
 const networkCount=networkRequests.length;
 const warm=await runWorker("processor");
 assert.ifError(warm.error);assert.equal(warm.className,"Qwen3VLProcessor");assert.equal(networkRequests.length,networkCount,"Pinned warm cache including metadata should require no network");
 console.log("PASS actual AutoProcessor and tokenization in Chromium, pin-preserving metadata, warm CacheStorage without requests (synthetic tokenizer, no model weights)");
}finally{
 await browser?.close();server?.close();await rm(fixture,{force:true});
}
