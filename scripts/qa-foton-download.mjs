import {chromium} from "playwright";
import {build} from "esbuild";
import assert from "node:assert/strict";
import {writeFile,rm} from "node:fs/promises";
import {releaseServer} from "./release-server.mjs";
import {createModelFetch,ModelDownloadError} from "../src/foton/modelDownload.ts";
import {MODEL_ID,MODEL_REVISION} from "../src/foton/protocol.ts";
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

// Actual Chromium worker, release CSP, and intercepted public file responses.
// No live CDN requests or weights. Direct allowed/blocked destinations are tested
// independently because browser interception of redirect chains varies by runtime.
const fixture="dist/assets/foton-lab/__qa_download_worker.js";
let server,browser;
try{
 const bundled=await build({stdin:{contents:`
 import {createModelFetch} from "./src/foton/modelDownload.ts";
 let blocked=[];
 self.addEventListener("securitypolicyviolation",e=>{if(e.effectiveDirective==="connect-src")blocked.push(e.blockedURI);});
 self.onmessage=async e=>{
   const retries=[];const get=createModelFetch({permitted:()=>true,delay:()=>new Promise(r=>setTimeout(r,50)),onRetry:(f,n)=>retries.push([f,n])});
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
 const context=await browser.newContext();const hits={hub:0,cdn:0,blocked:0};
 await context.route("https://huggingface.co/**",route=>{hits.hub++;return route.fulfill({status:hits.hub===1?503:200,headers:{"access-control-allow-origin":"*","content-type":"application/json"},body:JSON.stringify({fixture:true})});});
 await context.route("https://us.aws.cdn.hf.co/**",route=>{hits.cdn++;return route.fulfill({status:200,headers:{"access-control-allow-origin":"*","content-type":"application/json"},body:JSON.stringify({cdn:true})});});
 await context.route("https://orbi-unapproved.example/**",route=>{hits.blocked++;return route.abort();});
 const page=await context.newPage();await page.goto(base+"/foton-lab",{waitUntil:"networkidle"});
 assert.deepEqual(hits,{hub:0,cdn:0,blocked:0},"Nothing external before explicit test");
 const result=await page.evaluate(async modelUrl=>new Promise((resolve,reject)=>{
   const w=new Worker("/assets/foton-lab/__qa_download_worker.js",{type:"module"});
   const timer=setTimeout(()=>{w.terminate();reject(new Error("Fixture timeout"));},12000);
   w.onmessage=e=>{clearTimeout(timer);w.terminate();resolve(e.data);};w.onerror=e=>{clearTimeout(timer);w.terminate();reject(new Error(e.message));};w.postMessage(modelUrl);
 }),url);
 console.log("Chromium worker fixture",JSON.stringify({result,hits}));
 assert.deepEqual(result.good,{fixture:true});assert.equal(hits.hub,2);assert.deepEqual(result.cdn,{cdn:true});assert.equal(hits.cdn,1);assert.equal(hits.blocked,0);
 assert.deepEqual(result.bad,{blocked:true});assert.ok(result.blocked.some(u=>u.includes("orbi-unapproved.example")));
 assert.ok(result.retries.some(([f,n])=>f==="tokenizer.json"&&n===2));
 console.log("PASS real worker CSP: documented CDN permitted, HTTP retry, unapproved destination blocked and attributed");
}finally{
 await browser?.close();server?.close();await rm(fixture,{force:true});
}
