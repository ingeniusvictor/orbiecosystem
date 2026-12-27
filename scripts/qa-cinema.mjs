import { chromium } from "playwright";
import { releaseServer } from "./release-server.mjs";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { cinemaEntries } from "../src/content/cinema.ts";
const out=process.env.QA_OUT||"/tmp/orbi10-qa";await mkdir(out,{recursive:true});
const server=releaseServer();await new Promise(r=>server.listen(0,"127.0.0.1",r));const base="http://127.0.0.1:"+server.address().port;
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:["--no-sandbox","--disable-dev-shm-usage","--single-process","--no-zygote","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]});
try {
 const page=await browser.newPage({viewport:{width:1366,height:900},bypassCSP:true});
 let errors=[],media=[],external=[];
 page.on("pageerror",e=>errors.push(e.message));page.on("request",r=>{if(/\.(mp4|mp3|glb|ogg)(\?|$)/.test(r.url()))media.push(r.url());if(/^https?:/.test(r.url())&&!r.url().startsWith(base))external.push(r.url());});
 await page.addInitScript(()=>{window.addEventListener("pagereveal",e=>{window.__cinemaTransition=Boolean(e.viewTransition);});});
 const load=async(path)=>{errors=[];media=[];external=[];const r=await page.goto(base+path,{waitUntil:"networkidle"});assert.equal(r.status(),200);assert.deepEqual(media,[]);assert.deepEqual(external,[]);assert.deepEqual(errors,[]);};
 const stage=page.locator("#en-accion");
 for(const width of [320,390,768,1024,1366]){
   await page.setViewportSize({width,height:900});await load("/");
   await stage.scrollIntoViewIfNeeded();
   assert.equal(await stage.locator(".cinema-choice").count(),6);
   for(const entry of cinemaEntries){
     await stage.getByRole("button",{name:entry.division.title,exact:true}).click();
     assert.equal(await stage.locator("h3").textContent(),entry.title);
     assert.equal(await stage.getByRole("link",{name:entry.action}).getAttribute("href"),entry.href);
     await stage.locator(".cinema-screen img").evaluate(async img=>{await img.decode();if(!img.naturalWidth)throw Error("Missing image");});
     assert.equal(await stage.locator("[aria-pressed=true]").count(),1);
   }
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   assert.deepEqual(media,[]);assert.deepEqual(external,[]);assert.deepEqual(errors,[]);
   if(width>=1024){
     const menu=page.locator(".orbi-desktop-nav details");await menu.locator("summary").click();
     const rect=await menu.locator(".orbi-megamenu").boundingBox();assert.ok(rect.x>=0&&rect.x+rect.width<=width+1,JSON.stringify(rect));
     assert.equal(await menu.locator("a").count(),6);await page.keyboard.press("Escape");assert.equal(await menu.evaluate(el=>el.open),false);
   }
   if(width===390||width===1366){
     await stage.getByRole("button",{name:"Corporate System",exact:true}).click();
     await stage.scrollIntoViewIfNeeded();await page.waitForTimeout(300);await page.screenshot({path:out+"/cinema-"+width+".jpg",quality:85});
     await page.addScriptTag({path:"node_modules/axe-core/axe.min.js"});
     const violations=await page.evaluate(async()=> (await window.axe.run({runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa"]}})).violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})));
     assert.deepEqual(violations,[]);
   }
   console.log("PASS six project selections, images, no unsolicited media",width);
 }
 await stage.getByRole("button",{name:"Academy",exact:true}).click();
 const trigger=stage.getByRole("button",{name:"Ver extracto de 8 s"});await trigger.click();await page.getByRole("dialog").waitFor();
 assert.equal(await page.locator("dialog video").getAttribute("src"),"/assets/divisions/projects/academy-ep007.mp4");
 assert.equal(await page.locator("dialog video").evaluate(v=>v.autoplay),false);
 await page.keyboard.press("Escape");await page.getByRole("dialog").waitFor({state:"hidden"});assert.equal(await trigger.evaluate(el=>el===document.activeElement),true);
 for(const entry of cinemaEntries){
   await load(entry.division.path);
   const nav=page.getByRole("navigation",{name:"Recorrido por las seis divisiones"});
   assert.equal(await nav.locator("a").count(),6);assert.equal(await nav.locator("[aria-current=page]").getAttribute("href"),entry.division.path);
   assert.ok(await page.locator(".cinema-destination").count()===2);
   assert.ok(await page.locator('link[href="/assets/cinema/route-transitions.css"]').count()===1);
 }
 await page.locator(".cinema-destination").last().click();await page.waitForURL(base+"/divisiones/desarrollo");await page.waitForLoadState("networkidle");
 console.log("PASS native link navigation, pagereveal transition:",await page.evaluate(()=>window.__cinemaTransition));
 await page.getByRole("button",{name:"Reproducir presentación de ORBI Media Core IA"}).click();
 await page.getByRole("dialog").waitFor();assert.equal(await page.locator("dialog video").getAttribute("src"),"/assets/videos/orbi-media-core-ia.mp4");await page.keyboard.press("Escape");
 await page.emulateMedia({reducedMotion:"reduce"});await load("/");await stage.getByRole("button",{name:"Sleep Frequencies",exact:true}).click();
 assert.equal(await stage.locator(".cinema-screen").evaluate(el=>getComputedStyle(el).animationName),"none");
 await load("/climate-recovery");assert.equal(await page.locator('link[href="/assets/cinema/route-transitions.css"]').count(),0);
 console.log("PASS dialogue controls, return focus, six journeys, reduced motion, competition isolation");
}finally{await browser.close();server.close();}
