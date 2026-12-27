import { chromium } from "playwright";
import { releaseServer } from "./release-server.mjs";
import assert from "node:assert/strict";
import {writeFile,mkdir} from "node:fs/promises";
const server=releaseServer();await new Promise(r=>server.listen(0,"127.0.0.1",r));const base="http://127.0.0.1:"+server.address().port;
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:["--no-sandbox","--disable-dev-shm-usage","--single-process","--no-zygote","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]});
const out="/tmp/orbi7-qa";await mkdir(out,{recursive:true});const result=[];
try{
 const page=await browser.newPage({viewport:{width:1366,height:900}});let errors=[],external=[];page.on("pageerror",e=>errors.push(e.message));page.on("console",m=>{if(m.type()==="error")errors.push(m.text())});page.on("request",r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith(base))external.push(r.url())});
 for(const width of [390,1366]){await page.setViewportSize({width,height:width===390?844:900});for(const path of ["/","/divisiones/desarrollo","/divisiones/empresas","/divisiones/academy","/divisiones/instalaciones","/divisiones/sleep","/juegos"]){
  errors=[];external=[];const response=await page.goto(base+path,{waitUntil:"networkidle"});const data=await page.evaluate(()=>({width:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,h1:document.querySelectorAll("h1").length,broken:[...document.querySelectorAll("a[href^='#']")].map(a=>a.hash).filter(h=>h&&h!=="#"&&!document.getElementById(h.slice(1))),media:[...performance.getEntriesByType("resource")].filter(r=>/\.(mp4|mp3|glb|ogg)$/.test(r.name)).map(r=>r.name),bytes:[...performance.getEntriesByType("navigation"),...performance.getEntriesByType("resource")].reduce((n,r)=>n+r.transferSize,0)}));
  const check={path,width,status:response.status(),...data,viewport:width,errors:[...errors],external:[...external]};result.push(check);console.log(JSON.stringify(check));await page.screenshot({path:out+"/"+(path==="/"?"home":path.replaceAll("/","-"))+"-"+width+".jpg",quality:82});
 }}
 await page.goto(base+"/",{waitUntil:"networkidle"});await page.getByRole("button",{name:"Ver presentación",exact:true}).click();await page.getByRole("dialog").waitFor({state:"visible"});await page.keyboard.press("Escape");await page.getByRole("dialog").waitFor({state:"hidden"});
 await page.locator("#foton-orbit").scrollIntoViewIfNeeded();await page.getByRole("button",{name:"Activar modelo 3D",exact:true}).click();await page.waitForFunction(()=>document.querySelector("#foton-orbit model-viewer")?.loaded===true,{},{timeout:25000});await page.screenshot({path:out+"/foton-3d.jpg",quality:90});console.log("PASS real GLB loaded");
 await page.getByRole("button",{name:"Desactivar 3D",exact:true}).click();
 await page.getByRole("button",{name:"Abrir ORBI FOTON"}).click();await page.waitForFunction(()=>[...document.querySelectorAll("model-viewer")].some(el=>el.loaded),{},{timeout:25000});await page.screenshot({path:out+"/foton-companion.jpg",quality:86});console.log("PASS companion GLB loaded");
 const response=await page.request.post(base+"/api/foton-chat",{data:{question:"¿Qué divisiones tiene ORBI?"}});assert.equal(response.status(),200);const chat=await response.json();assert.match(chat.answer,/seis divisiones/);const ext=await page.request.post(base+"/api/foton-chat",{data:{question:"Consulta la base Notion de ORBI"}});assert.equal((await ext.json()).status,"needs_connector");console.log("PASS FOTON endpoint local, external connector disabled");
 const get=await page.request.get(base+"/api/foton-chat");assert.equal(get.status(),405);const invalid=await page.request.post(base+"/api/foton-chat",{data:{question:"x".repeat(501)}});assert.equal(invalid.status(),400);
}finally{await writeFile(out+"/results.json",JSON.stringify(result,null,2));await browser.close();server.close();}
