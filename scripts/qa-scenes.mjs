import {chromium} from "playwright";
import assert from "node:assert/strict";
import {readFile,stat,mkdir,writeFile} from "node:fs/promises";
import {releaseServer} from "./release-server.mjs";

const routes=[
 ["development","/divisiones/desarrollo",3],
 ["corporate","/divisiones/empresas",3],
 ["academy","/divisiones/academy",3],
 ["services","/divisiones/instalaciones",3],
 ["sleep","/divisiones/sleep",3],
 ["games","/juegos",4]
];
const output=process.env.QA_OUT||"/tmp/orbi9-qa";
await mkdir(output,{recursive:true});
for(const [id] of routes){
 const p="public/assets/models/divisions/"+id;
 const b=await readFile(p+".glb");
 assert.equal(b.toString("ascii",0,4),"glTF");assert.equal(b.readUInt32LE(4),2);assert.equal(b.readUInt32LE(8),b.length);assert.ok(b.length<240000);
 assert.ok((await stat(p+".webp")).size<110000);
}
const server=releaseServer();await new Promise(r=>server.listen(0,"127.0.0.1",r));const base="http://127.0.0.1:"+server.address().port;
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:["--no-sandbox","--disable-dev-shm-usage","--single-process","--no-zygote","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]});
const results=[];
try{
 const page=await browser.newPage({viewport:{width:1366,height:900},bypassCSP:true});
 let requests=[],errors=[],external=[];
 page.on("pageerror",e=>errors.push(e.message));page.on("request",r=>{requests.push(r.url());if(/^https?:/.test(r.url())&&!r.url().startsWith(base))external.push(r.url());});
 const scene=page.locator("#escena-3d");
 const model=scene.locator("model-viewer");
 const load=async()=>{
  await scene.getByRole("button",{name:"Activar escena 3D",exact:true}).click();
  await page.waitForFunction(()=>document.querySelector("#escena-3d model-viewer")?.loaded===true,{},{timeout:26000});
  await scene.locator(".model-loaded").waitFor();
 };
 for(const [id,path,count] of routes){
  requests=[];errors=[];external=[];
  await page.goto(base+path,{waitUntil:"networkidle"});
  await page.getByRole("link",{name:"Explorar en 3D",exact:true}).click();await scene.scrollIntoViewIfNeeded();
  await scene.locator(".scene-poster").evaluate(async img=>{if(!img.complete)await img.decode();});
  // Poster and chapter controls must work before any GLB or viewer bundle downloads.
  assert.deepEqual(requests.filter(u=>/\.glb(?:$|\?)|\/model-viewer-.*\.js/.test(u)),[]);
  assert.equal(await model.count(),0);assert.equal(await scene.locator("[data-scene-chapter]").count(),count);
  await page.screenshot({path:output+"/"+id+"-poster.jpg",quality:83});
  await load();
  assert.ok(requests.some(u=>u.endsWith("/"+id+".glb")));
  assert.equal(await model.locator(".scene-hotspot").count(),count);
  await model.scrollIntoViewIfNeeded();await page.waitForTimeout(350);
  await page.screenshot({path:output+"/"+id+"-model.jpg",quality:87});
  const orbit=await model.getAttribute("camera-orbit");
  const selectedIndex=Number(await scene.locator(".scene-chapter-active").getAttribute("data-scene-chapter"));
  const nextIndex=(selectedIndex+1)%count;
  if(id==="development"){
   await model.locator(".scene-hotspot").nth(nextIndex).click();
  }else{
   await scene.locator(`[data-scene-chapter="${nextIndex}"]`).getByRole("button").click();
  }
  await page.waitForFunction(i=>document.querySelector(".scene-chapter-active")?.getAttribute("data-scene-chapter")===String(i),nextIndex,{timeout:10000});
  assert.notEqual(await model.getAttribute("camera-orbit"),orbit);
  assert.ok(await model.getAttribute("camera-target"));
  // Check the actual camera converges, allowing slow software rendering.
  await page.waitForFunction(()=>{
   const el=document.querySelector("#escena-3d model-viewer");if(!el?.loaded)return false;
   const orbit=el.getAttribute("camera-orbit");const match=orbit?.match(/^(-?[0-9.]+)deg [0-9.]+deg ([0-9.]+)m$/);if(!match)return false;
   const measured=el.getCameraOrbit(),desired=Number(match[1])*Math.PI/180;
   const delta=Math.atan2(Math.sin(measured.theta-desired),Math.cos(measured.theta-desired));
   return Math.abs(delta)<.12&&Math.abs(measured.radius-Number(match[2]))<.30;
  },{},{timeout:12000});
  if(id==="development"){
   // No click: scrolling to a different chapter must change the actual camera.
   const scrollIndex=(nextIndex+1)%count;
   await scene.locator(`[data-scene-chapter="${scrollIndex}"]`).evaluate(el=>el.scrollIntoView({block:"center",behavior:"instant"}));
   await page.waitForFunction(i=>document.querySelector(".scene-chapter-active")?.getAttribute("data-scene-chapter")===String(i),scrollIndex);
   await page.waitForTimeout(850);
   assert.ok((await model.getAttribute("camera-orbit")).endsWith("m"));
   console.log("PASS scroll-driven chapter change");
  }
  await scene.getByRole("button",{name:"Desactivar escena 3D",exact:true}).click();assert.equal(await model.count(),0);
  assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
  results.push({id,path,count,desktop:true,loaded:true,orbitChanged:true,noExternal:true});
  console.log("PASS real GLB + camera",id);
 }
 // Offscreen deactivation and mobile manual chapter selection / reduced-motion.
 await page.setViewportSize({width:390,height:844});await page.emulateMedia({reducedMotion:"reduce"});
 await page.goto(base+routes[4][1],{waitUntil:"networkidle"});await page.getByRole("link",{name:"Explorar en 3D",exact:true}).click();
 await load();await model.scrollIntoViewIfNeeded();
 assert.equal(await model.getAttribute("interpolation-decay"),"0");
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=390));
 await page.screenshot({path:output+"/mobile-model.jpg",quality:85});
 await scene.getByLabel("Perspectiva",{exact:true}).selectOption("1");assert.equal(await scene.getByRole("button",{name:"Órbitas",exact:true}).getAttribute("aria-pressed"),"true");
 assert.ok((await model.getAttribute("camera-orbit")).startsWith("112deg"));
 await page.addScriptTag({path:"node_modules/axe-core/axe.min.js"});
 const violations=await page.evaluate(async()=> (await window.axe.run({runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa"]}})).violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})));
 assert.deepEqual(violations,[],JSON.stringify(violations));
 await page.evaluate(()=>window.scrollTo(0,0));await model.waitFor({state:"detached"});
 console.log("PASS mobile perspective picker / reduced motion / offscreen WebGL release / axe");
 // Network failure must preserve usable, static content.
 await page.setViewportSize({width:1366,height:900});
 await page.route("**/assets/models/divisions/services.glb",r=>r.abort("failed"));
 await page.goto(base+routes[3][1],{waitUntil:"networkidle"});await page.getByRole("link",{name:"Explorar en 3D",exact:true}).click();await scene.getByRole("button",{name:"Activar escena 3D",exact:true}).click();
 await scene.locator(".scene-error").waitFor({timeout:26000});assert.equal(await model.count(),0);assert.equal(await scene.locator(".scene-poster").isVisible(),true);
 await scene.getByRole("button",{name:"Desactivar escena 3D",exact:true}).click();assert.equal(await scene.locator(".scene-error").count(),0);
 console.log("PASS failure fallback");
}finally{await writeFile(output+"/results.json",JSON.stringify(results,null,2));await browser.close();server.close();}
