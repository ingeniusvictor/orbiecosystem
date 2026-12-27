import {chromium} from "playwright";
import assert from "node:assert/strict";
import {mkdir} from "node:fs/promises";
import {releaseServer} from "./release-server.mjs";
import {divisions} from "../src/content/routes.ts";

const output=process.env.QA_OUT||"/tmp/orbi11-qa";await mkdir(output,{recursive:true});
const server=releaseServer();await new Promise(r=>server.listen(0,"127.0.0.1",r));const base="http://127.0.0.1:"+server.address().port;
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:["--no-sandbox","--disable-dev-shm-usage","--single-process","--no-zygote","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]});
try {
 const page=await browser.newPage({viewport:{width:1366,height:900},bypassCSP:true});
 let errors=[],media=[],external=[];
 page.on("pageerror",e=>errors.push(e.message));page.on("request",r=>{if(/\.(mp4|mp3|glb|ogg)(\?|$)/.test(r.url()))media.push(r.url());if(/^https?:/.test(r.url())&&!r.url().startsWith(base))external.push(r.url());});
 const load=async(path)=>{errors=[];media=[];external=[];const r=await page.goto(base+path,{waitUntil:"networkidle"});assert.equal(r.status(),200);assert.deepEqual(media,[]);assert.deepEqual(external,[]);assert.deepEqual(errors,[]);};
 const launcher=page.getByRole("button",{name:"Abrir ORBI FOTON",exact:true});
 const panel=page.getByRole("complementary",{name:"Guía de FOTON",exact:true});
 const atlas=page.getByRole("navigation",{name:"Explorar las seis divisiones",exact:true});
 await load("/");
 await page.screenshot({path:output+"/hero-desktop.jpg",quality:87});
 await page.evaluate(()=>window.scrollTo({top:350,behavior:"instant"}));
 await page.waitForFunction(()=>Number(document.querySelector("#hero").style.getPropertyValue("--hero-progress"))>.2);
 await page.screenshot({path:output+"/hero-scroll.jpg",quality:86});
 assert.ok(parseFloat(await page.locator("#hero").evaluate(el=>el.style.getPropertyValue("--hero-zoom")))>1.04);
 for(const [i,d] of divisions.entries()){
   const stop=atlas.locator("a").nth(i);
   assert.equal(await stop.getAttribute("href"),d.path);
   await stop.evaluate(el=>el.scrollIntoView({block:"center",behavior:"instant"}));
   await page.waitForFunction(index=>document.querySelectorAll(".atlas-stop")[index]?.dataset.active==="true",i);
   assert.equal(await page.locator(".atlas-stage h3").textContent(),d.title);
   assert.equal(await page.locator(".atlas-stage").getAttribute("href"),d.path);
 }
 await atlas.locator("a").nth(0).hover();await page.waitForFunction(()=>document.querySelector(".atlas-stage").getAttribute("href")==="/divisiones/desarrollo");
 await page.locator("#divisiones").evaluate(el=>el.scrollIntoView({block:"start",behavior:"instant"}));await page.waitForTimeout(350);
 await page.screenshot({path:output+"/atlas-desktop.jpg",quality:86});assert.deepEqual(media,[]);
 await page.locator("#en-accion").scrollIntoViewIfNeeded();
 const expand=page.getByRole("button",{name:"Ampliar imagen de ORBI 3D Motion Studio"});
 await expand.click();const dialog=page.getByRole("dialog");await dialog.waitFor();assert.equal(await dialog.locator("img").getAttribute("src"),"/assets/divisions/projects/motion.webp");
 await page.screenshot({path:output+"/project-dialog.jpg",quality:86});
 await page.keyboard.press("Escape");await dialog.waitFor({state:"hidden"});assert.ok(await expand.evaluate(el=>el===document.activeElement));assert.deepEqual(media,[]);
 console.log("PASS hero scroll-driven camera, six atlas stops, pointer preview, real image dialog and focus");
 for(const width of [320,390,768,1024,1366]){
   await page.setViewportSize({width,height:width<768?844:900});await load("/");
   assert.equal(await atlas.locator("a").count(),6);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   if(width===390){await page.screenshot({path:output+"/hero-mobile.jpg",quality:85});await page.locator("#divisiones").scrollIntoViewIfNeeded();await page.screenshot({path:output+"/atlas-mobile.jpg",quality:85});}
   await launcher.click();await panel.waitFor();
   assert.equal(await page.locator(".foton-guide-launch").getAttribute("aria-expanded"),"true");
   await panel.getByRole("button",{name:"¿Qué es FOTON?",exact:true}).click();assert.match(await panel.locator(".foton-answer p").textContent(),/integraciones futuras/);
   assert.ok(await panel.evaluate(el=>{const r=el.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight;}));
   if(width===390||width===1366){
     await page.waitForFunction(()=>document.querySelector(".foton-guide-model.is-loaded")?.loaded===true,{},{timeout:25000});
     await page.screenshot({path:output+"/foton-"+width+".jpg",quality:85});
     await page.addScriptTag({path:"node_modules/axe-core/axe.min.js"});
     const violations=await page.evaluate(async()=> (await window.axe.run({runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa"]}})).violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})));
     assert.deepEqual(violations,[]);
   }
   await panel.getByRole("button",{name:"Cerrar guía de FOTON"}).click();await panel.waitFor({state:"hidden"});assert.ok(await launcher.evaluate(el=>el===document.activeElement));assert.equal(await page.locator(".foton-guide-model").count(),0);
   assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
   console.log("PASS FOTON panel, visible controls, no overflow, focus and dispose",width);
 }
 for(const division of divisions){
   await load(division.path);
   assert.equal(await page.locator(".division-energy-field").count(),1);
   await launcher.click();await panel.waitFor();assert.equal(await panel.locator("h2").textContent(),division.title);
   assert.equal(await panel.getByRole("link",{name:"FOTON Prime",exact:true}).getAttribute("href"),"/#foton-prime");
   await page.keyboard.press("Escape");await panel.waitFor({state:"hidden"});
   console.log("PASS contextual FOTON and energy field",division.id);
 }
 // Verify the guide is still useful with a failed 3D asset and that the modal has an actionable fallback.
 await page.route("**/assets/models/orbi-foton.glb",route=>route.abort());
 await load("/");await launcher.click();await panel.waitFor();
 await panel.locator(".foton-fallback").waitFor({timeout:25000});
 assert.ok(await panel.locator(".foton-guide-avatar img").isVisible());
 assert.ok(await panel.getByRole("link",{name:"FOTON Prime",exact:true}).isVisible());
 await panel.getByRole("button",{name:"Cerrar guía de FOTON"}).click();await page.unroute("**/assets/models/orbi-foton.glb");
 await page.route("**/assets/divisions/projects/motion.webp",route=>route.abort());
 await load("/");await expand.click();await dialog.getByRole("status").waitFor();
 assert.ok(await dialog.getByRole("link",{name:"Explorar Motion Studio"}).isVisible());
 await page.keyboard.press("Escape");await page.unroute("**/assets/divisions/projects/motion.webp");
 console.log("PASS 3D and gallery image failure fallbacks");
 await load("/juegos/orbi-blocks-kids");assert.equal(await launcher.count(),0);
 await load("/climate-recovery");assert.equal(await launcher.count(),0);
 await page.emulateMedia({reducedMotion:"reduce"});await load("/");
 await page.evaluate(()=>window.scrollTo({top:350,behavior:"instant"}));await page.waitForTimeout(150);
 assert.equal(await page.locator("#hero").evaluate(el=>el.style.getPropertyValue("--hero-progress")),"");
 assert.equal(await page.locator(".atlas-stage-art").evaluate(el=>getComputedStyle(el).animationName),"none");
 console.log("PASS reduced motion, child-game and competition isolation");
}finally{await browser.close();server.close();}
