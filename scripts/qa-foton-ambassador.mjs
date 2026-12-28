import {chromium} from "playwright";
import assert from "node:assert/strict";
import {mkdir,readFile} from "node:fs/promises";
import {releaseServer} from "./release-server.mjs";
import {MODEL_CACHE} from "../src/foton/protocol.ts";
import {showroomEntries} from "../src/content/showroom.ts";
const out=process.env.QA_OUT||"/tmp/orbi14-qa";await mkdir(out,{recursive:true});
const server=releaseServer();await new Promise(r=>server.listen(0,"127.0.0.1",r));const base="http://127.0.0.1:"+server.address().port;
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:["--no-sandbox","--disable-dev-shm-usage","--single-process","--no-zygote","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]});
try {
 const page=await browser.newPage({viewport:{width:1366,height:900}});let external=[],errors=[],paths=[];
 page.on("request",r=>{paths.push(r.url());if(/^https?:/.test(r.url())&&!r.url().startsWith(base))external.push(r.url())});page.on("pageerror",e=>errors.push(e.message));
 const load=async(path)=>{external=[];errors=[];paths=[];const r=await page.goto(base+path,{waitUntil:"networkidle"});assert.equal(r.status(),200);assert.deepEqual(external,[]);};
 const boxes=async(a,b)=>{const [x,y]=await Promise.all([page.locator(a).boundingBox(),page.locator(b).boundingBox()]);assert.ok(x&&y);return [x,y];};
 const aligned=async(a,b,epsilon=2)=>{const [x,y]=await boxes(a,b);assert.ok(Math.abs(x.x+x.width/2-y.x-y.width/2)<epsilon,JSON.stringify([a,b,x,y]));assert.ok(Math.abs(x.y+x.height/2-y.y-y.height/2)<epsilon,JSON.stringify([a,b,x,y]));};
 const contained=async(a,b)=>{const [x,y]=await boxes(a,b);assert.ok(x.x>=y.x-1&&x.y>=y.y-1&&x.x+x.width<=y.x+y.width+1&&x.y+x.height<=y.y+y.height+1,JSON.stringify([a,b,x,y]));};
 const axe=async()=>{await page.evaluate(await readFile("node_modules/axe-core/axe.min.js","utf8"));const failures=await page.evaluate(async()=> (await window.axe.run({runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa"]}})).violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})));assert.deepEqual(failures,[]);};
 for(const width of [320,390,768,1024,1366]){
   await page.setViewportSize({width,height:width<800?844:900});await load("/foton-lab");
   assert.ok(!paths.some(u=>u.includes("/avatar/orbi-foton-baby.glb")||u.includes("/runtime-v1/")));
   await aligned(".foton-lab-stage",".foton-lab-orbit");await aligned(".foton-lab-avatar",".foton-lab-orbit");
   const [stage,footer]=await boxes(".foton-lab-stage",".foton-lab-portrait-foot");assert.ok(stage.y+stage.height<=footer.y+1);
   if([390,768,1366].includes(width))await page.locator(".foton-lab-portrait").screenshot({path:out+"/poster-"+width+".png"});
   await page.getByRole("button",{name:"Animar avatar 3D"}).click();
   await page.locator(".foton-lab-avatar[data-avatar-ready=true]").waitFor({timeout:25000});
   await aligned(".foton-lab-avatar canvas",".foton-lab-orbit");await contained(".foton-lab-avatar canvas",".foton-lab-stage");
   if([390,768,1366].includes(width))await page.locator(".foton-lab-portrait").screenshot({path:out+"/avatar-"+width+".png",animations:"disabled"});
   await page.getByRole("button",{name:"Desactivar avatar 3D"}).click();assert.equal(await page.locator(".foton-lab-avatar canvas").count(),0);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
   await load("/");
   await page.getByRole("button",{name:"Abrir ORBI FOTON"}).click();
   const guide=page.locator(".foton-guide-avatar .animated-foton[data-avatar-ready=true]");await guide.waitFor({timeout:25000});
   await aligned(".foton-guide-avatar canvas",".foton-guide-avatar");await contained(".foton-guide-avatar canvas",".foton-guide-avatar");
   if([390,768,1366].includes(width))await page.locator("#foton-guide-panel").screenshot({path:out+"/guide-"+width+".png"});
   await page.getByRole("button",{name:"Explorar por interés"}).click();
   const selections=[["Crear con IA","development"],["Optimizar mi empresa","corporate"],["Aprender tecnología","academy"],["Explorar energía solar","services"],["Descubrir música","sleep"],["Jugar y explorar","games"]];
   for(const [label,id] of selections){
     await page.getByRole("button",{name:label,exact:true}).click();
     const links=await page.locator(".foton-rec-card").evaluateAll(els=>els.map(a=>({href:a.getAttribute("href"),name:a.querySelector("strong").textContent,status:a.querySelector("small").textContent})));
     assert.ok(links.length>=2);for(const link of links)assert.ok(showroomEntries.some(e=>e.division.id===id&&e.href===link.href&&e.title===link.name&&link.status.startsWith(e.status)),JSON.stringify(link));
     assert.equal(await page.locator(".foton-rec-links a").last().getAttribute("href"),"/showroom#"+id);
   }
   if([390,1366].includes(width)){
     await page.locator(".foton-ambassador").scrollIntoViewIfNeeded();await page.locator("#foton-guide-panel").screenshot({path:out+"/interests-"+width+".png"});await axe();
   }
   assert.equal(await page.getByRole("button",{name:"Preguntas rápidas",exact:true}).isVisible(),true);
   await page.getByRole("button",{name:"Preguntas rápidas",exact:true}).click();assert.ok(await page.getByRole("button",{name:"¿Qué es ORBI?"}).isVisible());
   await page.keyboard.press("Escape");assert.equal(await page.locator(".foton-guide-avatar canvas").count(),0);
   assert.ok(await page.getByRole("button",{name:"Abrir ORBI FOTON"}).evaluate(el=>el===document.activeElement));
   assert.deepEqual(external,[]);assert.deepEqual(errors,[]); console.log("PASS portrait alignment, guide bounds, six curated recommendations, disposal",width);
 }
 await load("/divisiones/empresas");await page.getByRole("button",{name:"Abrir ORBI FOTON"}).click();await page.getByRole("button",{name:"Explorar por interés"}).click();
 assert.equal(await page.getByRole("button",{name:"Optimizar mi empresa"}).getAttribute("aria-pressed"),"true");
 assert.ok(await page.getByText("ORBI PVMetrics IA",{exact:true}).last().isVisible());await page.keyboard.press("Escape");
 await load("/foton-lab");await page.getByText("¿Ya tienes Qwen instalado?",{exact:true}).click();assert.ok(await page.getByText(/Ollama, LM Studio o GGUF/).isVisible());
 // Seed a local test cache, not actual weights; validate informational notice and explicit removal.
 await page.evaluate(async cache=>{await (await caches.open(cache)).put("/qa-foton-cache-only",new Response("test"));},MODEL_CACHE);await load("/foton-lab");
 await page.getByText(/Se detectaron archivos en la caché/).waitFor();
 assert.ok(!paths.some(u=>u.includes("huggingface.co")||u.includes("/runtime-v1/")));
 await page.getByRole("button",{name:"Borrar caché del modelo"}).click();
 await page.getByText(/Caché del modelo eliminada/).waitFor();
 assert.equal(await page.evaluate(cache=>caches.has(cache),MODEL_CACHE),false);
 await page.emulateMedia({reducedMotion:"reduce"});await load("/foton-lab");await page.getByRole("button",{name:"Animar avatar 3D"}).click();await page.locator(".foton-lab-avatar[data-avatar-ready=true]").waitFor();assert.equal(await page.locator(".foton-lab-avatar [data-animation]").getAttribute("data-animation"),"Reposo");
 console.log("PASS contextual selection, cache information and clearing, reduced motion");
}finally{await browser.close();server.close();}
