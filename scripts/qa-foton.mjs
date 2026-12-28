import {chromium} from "playwright";
import assert from "node:assert/strict";
import {mkdir,readFile} from "node:fs/promises";
import {releaseServer} from "./release-server.mjs";
import {retrievePublicFacts,verifiedReply,safeModelAnswer,prepareContext} from "../src/foton/knowledge.ts";
import {MODEL_REVISION,MODEL_CACHE} from "../src/foton/protocol.ts";
const result=(q)=>retrievePublicFacts(q).map(x=>x.id);
assert.deepEqual(result("¿Qué divisiones tiene ORBI?"),["orbi-overview"]);
assert.ok(result("¿Puedo jugar Nexus Serpent?").includes("orbi-nexus-serpent"));
assert.ok(verifiedReply("¿Qué juegos puedo jugar?").text.includes("Prueba cerrada"));
assert.ok(result("¿Qué es PVMetrics IA?").includes("orbi-pvmetrics-ia"));
assert.ok(result("¿Qué es la IA local?").includes("local-ia"));
assert.deepEqual(result("¿Cuántas estrellas tiene Andrómeda?"),[]);
assert.equal(safeModelAnswer("<think>privado</think>Respuesta"),"Respuesta");
assert.equal(safeModelAnswer("<think>contenido sin cierre"),"");
assert.equal(safeModelAnswer("Mira https://sitio-falso.example"),"");
assert.ok(prepareContext(retrievePublicFacts("ORBI DASH")).includes("Prueba cerrada"));
assert.equal(result("¿Qué es ORBI DASH?")[0],"orbi-dash");
assert.ok(verifiedReply("¿Qué es ORBI DASH?").text.includes("Prueba cerrada"));
assert.ok(verifiedReply("¿Puedo jugar Nexus Serpent?").text.includes("enlace autorizado"));
assert.equal(result("¿Qué es ORBI Energy Swarm?")[0],"orbi-energy-swarm");
assert.equal(result("¿Qué es ORBI PVMetrics IA?")[0],"orbi-pvmetrics-ia");
console.log("PASS retrieval source/status, unknown fallback, output constraints");
const output=process.env.QA_OUT||"/tmp/orbi13-qa";await mkdir(output,{recursive:true});
const server=releaseServer();await new Promise(r=>server.listen(0,"127.0.0.1",r));const base="http://127.0.0.1:"+server.address().port;
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:["--no-sandbox","--disable-dev-shm-usage","--single-process","--no-zygote","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]});
try{
 const page=await browser.newPage({viewport:{width:1366,height:900}});
 let external=[],requests=[],errors=[];
 page.on("request",r=>{requests.push(r.url());if(/^https?:/.test(r.url())&&!r.url().startsWith(base))external.push(r.url());});page.on("pageerror",e=>errors.push(e.message));
 const load=async(path)=>{external=[];requests=[];errors=[];const r=await page.goto(base+path,{waitUntil:"networkidle"});assert.equal(r.status(),200);assert.deepEqual(external,[]);assert.deepEqual(errors,[]);assert.ok(!requests.some(u=>u.includes("foton.worker-")||u.includes("/runtime-v1/")||u.includes("/avatar/orbi-foton-baby.glb")));};
 for(const width of [320,390,768,1024,1366]){
   await page.setViewportSize({width,height:width<800?844:900});await load("/foton-lab");
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   assert.equal(await page.getByRole("button",{name:"Activar IA local",exact:true}).isDisabled(),true);
   await page.getByRole("button",{name:"¿Puedo jugar Nexus Serpent?",exact:true}).click();
   assert.ok(await page.locator(".foton-source-grid a[href='/juegos/orbi-nexus-serpent']").isVisible());
   if(width===390||width===1366){
     await page.screenshot({path:output+"/lab-"+width+".jpg",quality:83});
     if(width===390){await page.evaluate(()=>window.scrollTo({top:0,behavior:"instant"}));await page.screenshot({path:output+"/lab-390-top.jpg",quality:83});}
     await page.evaluate(await readFile("node_modules/axe-core/axe.min.js","utf8"));
     const violations=await page.evaluate(async()=> (await window.axe.run({runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa"]}})).violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})));
     assert.deepEqual(violations,[]);
   }
   assert.deepEqual(external,[]);assert.ok(!requests.some(u=>u.includes("/api/foton-chat")));
   console.log("PASS verified local questions, no model or API calls",width);
 }
 await page.getByRole("button",{name:"Animar avatar 3D"}).click();
 const avatar=page.locator(".foton-lab-avatar[data-avatar-ready=true]");
 await avatar.waitFor({timeout:25000});
 await page.getByRole("textbox",{name:"Pregunta para FOTON local"}).fill("¿Qué es ORBI DASH?");
 await page.waitForFunction(()=>document.querySelector(".foton-lab-avatar [data-animation]")?.dataset.animation==="Escucha");
 await page.getByRole("button",{name:"Enviar",exact:true}).click();
 await page.waitForFunction(()=>["Idea","Habla"].includes(document.querySelector(".foton-lab-avatar [data-animation]")?.dataset.animation));
 assert.ok(await page.locator(".foton-source-grid a[href='/juegos/orbi-dash']").isVisible());
 await page.screenshot({path:output+"/avatar-answer.jpg",quality:86});
 await page.getByRole("textbox",{name:"Pregunta para FOTON local"}).fill("¿Cuántas estrellas tiene Andrómeda?");
 await page.getByRole("button",{name:"Enviar",exact:true}).click();
 await page.waitForFunction(()=>document.querySelector(".foton-lab-avatar [data-animation]")?.dataset.animation==="No_entiendo");
 await page.getByRole("textbox",{name:"Pregunta para FOTON local"}).fill("Gracias");
 await page.getByRole("button",{name:"Enviar",exact:true}).click();
 await page.waitForFunction(()=>document.querySelector(".foton-lab-avatar [data-animation]")?.dataset.animation==="Feliz");
 await page.getByRole("button",{name:"Desactivar avatar 3D"}).click();
 assert.equal(await page.locator(".foton-lab-avatar canvas").count(),0);
 assert.deepEqual(errors,[]);
 console.log("PASS real Meshopt model under actual CSP, listening, idea/talk, confused, thanks, WebGL dispose");
 // Verify compressed runtime really decompresses and compiles. No model weight download.
 const runtime=await page.evaluate(async()=>{const r=await fetch("/assets/foton-lab/runtime-v1/ort-asyncify.wasm.gz");const b=await new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();await WebAssembly.compile(b);return b.byteLength});
 assert.ok(runtime>25_000_000);console.log("PASS real deferred ONNX WASM decompression and compilation",runtime);
 await page.emulateMedia({reducedMotion:"reduce"});await load("/foton-lab");await page.getByRole("button",{name:"Animar avatar 3D"}).click();await avatar.waitFor({timeout:25000});
 await page.getByRole("button",{name:"¿Qué divisiones tiene ORBI?"}).click();assert.equal(await avatar.locator("[data-animation]").getAttribute("data-animation"),"Reposo");
 await page.getByRole("button",{name:"Desactivar avatar 3D"}).click();
 // Keep first context open for single-process Chromium.
 // Real worker runtime and actual ONNX calculation, before any model requests.
 const ctx=await browser.newContext({viewport:{width:1366,height:900}});
 const attempted=[];await ctx.route("https://huggingface.co/**",route=>{attempted.push(route.request().url());return route.abort();});
 const real=await ctx.newPage();await real.goto(base+"/foton-lab",{waitUntil:"networkidle"});
 assert.equal(attempted.length,0);
 await real.getByRole("button",{name:"Comprobar dispositivo (sin modelo)"}).click();
 await real.getByRole("button",{name:"Comprobar dispositivo (sin modelo)"}).waitFor({timeout:120000});
 const diagnostic=real.locator(".foton-diagnostic");await diagnostic.waitFor();
 console.log("REAL ONNX DIAGNOSTIC",await diagnostic.innerText());
 assert.equal(await diagnostic.locator("dd").nth(0).innerText(),"Disponible","Real WASM MatMul must pass");
 assert.equal(attempted.length,0,"Diagnostic must never fetch model weights");
 if(await diagnostic.locator("dd").nth(2).innerText()==="Disponible"){
   await real.getByRole("checkbox").check();await real.getByRole("button",{name:"Activar IA local"}).click();
   await real.getByRole("button",{name:"Reintentar modelo"}).waitFor({timeout:120000});
   assert.ok(attempted.some(u=>u.includes(MODEL_REVISION)));
 }else{
   assert.ok(await diagnostic.locator(".foton-diagnostic-error").isVisible(),"Unavailable WebGPU should report specific error");
   assert.equal(attempted.length,0);
 }
 await real.getByRole("button",{name:"¿Qué es PVMetrics IA?"}).click();assert.ok(await real.locator(".foton-source-grid a[href*='project-orbi-pvmetrics']").isVisible());
 console.log("PASS live worker WASM calculation, no-model diagnostic and fallback; real Qwen not tested");
 // Explicitly simulated message transport for UI lifecycle; the model itself is not validated by this test.
 const simulated=await browser.newContext();
 await simulated.addInitScript(()=>{
   Object.defineProperty(navigator,"gpu",{configurable:true,value:{requestAdapter:async()=>({})}});
   window.Worker=class {onmessage=null;onerror=null;onmessageerror=null;dead=false;
    postMessage(m){if(m.type==="load"){setTimeout(()=>!this.dead&&this.onmessage?.({data:{type:"progress",label:"Prueba de carga",loaded:10,total:100}}),50);setTimeout(()=>!this.dead&&this.onmessage?.({data:{type:"ready",elapsedMs:230}}),500);}
      else setTimeout(()=>!this.dead&&this.onmessage?.({data:{type:"answer",id:m.id,text:"Respuesta de prueba del protocolo.",elapsedMs:150,tokens:8}}),250);}
    terminate(){this.dead=true;}
   };
 });
 const mock=await simulated.newPage();await mock.goto(base+"/foton-lab",{waitUntil:"networkidle"});await mock.getByRole("checkbox").check();
 await mock.getByRole("button",{name:"Activar IA local"}).click();await mock.getByRole("button",{name:"Cancelar descarga"}).click();assert.ok(await mock.getByRole("button",{name:"Activar IA local"}).isVisible());
 await mock.getByRole("button",{name:"Activar IA local"}).click();await mock.getByRole("button",{name:"Liberar IA"}).waitFor();
 await mock.getByRole("button",{name:"¿Qué divisiones tiene ORBI?"}).click();await mock.getByText("Respuesta de prueba del protocolo.").waitFor();
 await mock.getByRole("button",{name:"Borrar caché del modelo"}).click();await mock.getByText(/Caché del modelo eliminada/).waitFor();assert.equal(await mock.locator(".foton-generated").count(),0);/* Context closes with browser. */
 console.log("PASS simulated worker protocol: cancellation, ready, generation UI, cache unload (not Qwen inference)");
 const h=await fetch(base+"/foton-lab"),k=await fetch(base+"/climate-recovery"),child=await fetch(base+"/juegos/orbi-blocks-kids"),worker=await fetch(base+"/assets/foton-lab/runtime-v1/ort-asyncify.mjs");
 assert.ok(h.headers.get("content-security-policy").includes("wasm-unsafe-eval"));assert.ok(!h.headers.get("content-security-policy").includes("https://huggingface.co"));assert.ok(!k.headers.get("content-security-policy").includes("wasm-unsafe-eval"));assert.ok(!child.headers.get("content-security-policy").includes("wasm-unsafe-eval"));assert.ok(worker.headers.get("content-security-policy").includes("https://huggingface.co"));assert.equal(worker.status,200);
 console.log("PASS scoped worker network policy and child / competition isolation");
}finally{await browser.close();server.close();}
