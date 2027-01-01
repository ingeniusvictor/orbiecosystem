import { chromium } from "playwright";
import { releaseServer } from "./release-server.mjs";
import assert from "node:assert/strict";
import {mkdir,writeFile} from "node:fs/promises";
const server=releaseServer();await new Promise(r=>server.listen(0,"127.0.0.1",r));const base="http://127.0.0.1:"+server.address().port;
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:["--no-sandbox","--disable-dev-shm-usage","--single-process","--no-zygote","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]});
const out=process.env.QA_OUT||"/tmp/orbi8-qa";await mkdir(out,{recursive:true});const results=[];
const routes=["/divisiones/desarrollo","/divisiones/empresas","/divisiones/academy","/divisiones/instalaciones","/divisiones/sleep","/juegos"];
try{
 // Axe requires script injection. CSP is unmodified in the application and tested by qa-season.mjs.
 const page=await browser.newPage({viewport:{width:1366,height:900},bypassCSP:true});
 let errors=[],external=[],media=[];
 page.on("pageerror",e=>errors.push(e.message));page.on("console",m=>{if(m.type()==="error")errors.push(m.text())});
 page.on("request",r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith(base))external.push(r.url());if(/\.(mp4|mp3|glb|ogg)(\?|$)/.test(r.url()))media.push(r.url())});
 for(const width of [320,390,768,1366]){
   await page.setViewportSize({width,height:width<768?844:900});
   for(const path of routes){
     errors=[];external=[];media=[];
     const response=await page.goto(base+path,{waitUntil:"networkidle"});
     assert.equal(response.status(),200);
     const info=await page.evaluate(()=>({scrollWidth:document.documentElement.scrollWidth,h1:document.querySelectorAll("h1").length,broken:[...document.querySelectorAll("a[href^='#']")].map(a=>a.hash).filter(h=>h&&h!=="#"&&!document.getElementById(h.slice(1)))}));
     assert.ok(info.scrollWidth<=width+1,JSON.stringify({path,width,...info}));assert.equal(info.h1,1);assert.deepEqual(info.broken,[]);
     assert.deepEqual(errors,[]);assert.deepEqual(external,[]);assert.deepEqual(media,[]);
     if(width===390||width===1366){
       await page.addScriptTag({path:"node_modules/axe-core/axe.min.js"});
       const violations=await page.evaluate(async()=> (await window.axe.run({runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa"]}})).violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})));
       assert.deepEqual(violations,[],JSON.stringify({path,width,violations}));
       const name=path.replaceAll("/","-")+"-"+width;
       await page.screenshot({path:out+"/"+name+"-hero.jpg",quality:80});
       const stage=page.locator(".experience-stage,.world-stage,.listen-stage");await stage.scrollIntoViewIfNeeded();await page.screenshot({path:out+"/"+name+"-interaction.jpg",quality:80});
     }
     results.push({path,width,status:200,...info});console.log("PASS",path,width);
   }
 }
 await page.setViewportSize({width:1366,height:900});
 for(const path of routes.slice(0,4)){
   await page.goto(base+path,{waitUntil:"networkidle"});
   const controls=page.locator(".experience-control");
   for(let i=0;i<await controls.count();i++){
     const c=controls.nth(i);await c.click();assert.equal(await c.getAttribute("aria-pressed"),"true");
     assert.equal(await page.locator(".experience-control[aria-pressed=true]").count(),1);
     const href=await page.locator("#experience-selection .orbi-action").getAttribute("href");
     if(href.startsWith("#"))assert.equal(await page.locator(href).count(),1);
   }
   console.log("PASS interactive",path);
 }
 await page.goto(base+"/divisiones/academy",{waitUntil:"networkidle"});assert.equal(await page.locator("video").count(),0);
 await page.getByRole("button",{name:"Ver extracto visual"}).click();assert.equal(await page.locator("video").count(),1);assert.equal(await page.locator("video").evaluate(a=>a.paused),true);await page.getByRole("button",{name:"Cerrar video"}).click();assert.equal(await page.locator("video").count(),0);
 await page.goto(base+"/divisiones/sleep",{waitUntil:"networkidle"});assert.equal(await page.locator("audio").count(),0);
 for(let i=0;i<3;i++){
   await page.locator(".listen-track").nth(i).click();await page.getByRole("button",{name:"Escuchar muestra"}).click();
   const audio=page.locator("audio");assert.equal(await audio.count(),1);assert.equal(await audio.evaluate(a=>a.paused),true);assert.equal(await audio.getAttribute("preload"),"none");assert.match(await audio.getAttribute("src"),/sleep-00[569]\.mp3$/);
   await audio.evaluate(a=>a.play());await page.waitForFunction(()=>document.querySelector("audio")?.currentTime>0.15,{},{timeout:10000});await audio.evaluate(a=>a.pause());
   await page.getByRole("button",{name:"Cerrar reproductor"}).click();assert.equal(await audio.count(),0);
 }
 console.log("PASS all three audio samples user-controlled; video on demand");
 await page.goto(base+"/juegos",{waitUntil:"networkidle"});assert.equal(await page.locator(".world-select").count(),5);assert.match(await page.locator(".world-select[aria-pressed=true]").innerText(),/Nexus Chess/);for(let i=0;i<5;i++){await page.locator(".world-select").nth(i).click();assert.equal(await page.locator(".world-select[aria-pressed=true]").count(),1);assert.equal(await page.locator("#world-selection a[href^='https:']").count(),i===0?0:1);}
 const gameSlugs=["orbi-dash","orbi-energy-swarm","orbi-nexus-serpent","orbi-blocks-kids","orbi-nexus-chess"];
 for(const slug of gameSlugs){
   await page.goto(base+"/juegos/"+slug,{waitUntil:"networkidle"});const first=page.locator(".game-gallery a").first();await first.click();
   const dialog=page.getByRole("dialog");await dialog.waitFor({state:"visible"});const firstCaption=await dialog.locator("figcaption").textContent();await page.keyboard.press("ArrowRight");assert.notEqual(await dialog.locator("figcaption").textContent(),firstCaption);await page.keyboard.press("Escape");await dialog.waitFor({state:"hidden"});assert.equal(await first.evaluate(e=>document.activeElement===e),true);
   console.log("PASS gallery",slug);
 }
 await page.emulateMedia({reducedMotion:"reduce"});await page.goto(base+routes[0]);await page.mouse.move(1000,300);assert.equal(await page.locator(".division-cinema-scene img").evaluate(el=>getComputedStyle(el).transform),"none");
 assert.deepEqual(errors,[]);console.log("PASS reduced motion");
}finally{await writeFile(out+"/results.json",JSON.stringify(results,null,2));await browser.close();server.close();}
