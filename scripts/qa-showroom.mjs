import {chromium} from "playwright";
import assert from "node:assert/strict";
import {mkdir} from "node:fs/promises";
import {releaseServer} from "./release-server.mjs";
import {divisions} from "../src/content/routes.ts";
import {showroomEntries} from "../src/content/showroom.ts";

const output=process.env.QA_OUT||"/tmp/orbi12-qa";await mkdir(output,{recursive:true});
const server=releaseServer();await new Promise(r=>server.listen(0,"127.0.0.1",r));const base="http://127.0.0.1:"+server.address().port;
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:["--no-sandbox","--disable-dev-shm-usage","--single-process","--no-zygote","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]});
try{
 const page=await browser.newPage({viewport:{width:1366,height:900},bypassCSP:true});
 let errors=[],media=[],external=[];
 page.on("pageerror",e=>errors.push(e.message));page.on("request",r=>{if(/\.(mp4|mp3|glb|ogg)(\?|$)/.test(r.url()))media.push(r.url());if(/^https?:/.test(r.url())&&!r.url().startsWith(base))external.push(r.url());});
 const load=async(path)=>{errors=[];media=[];external=[];let r=await page.goto(base+path,{waitUntil:"networkidle"});if(!r)r=await page.reload({waitUntil:"networkidle"});assert.equal(r.status(),200);assert.deepEqual(media,[]);assert.deepEqual(external,[]);assert.deepEqual(errors,[]);};
 for(const width of [320,390,768,1024,1366]){
   await page.setViewportSize({width,height:width<800?844:900});
   await load("/showroom");assert.equal(await page.locator(".showroom-card").count(),showroomEntries.length);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   if(width===390||width===1366){
     await page.screenshot({path:output+"/showroom-"+width+".jpg",quality:86});
     await page.addScriptTag({path:"node_modules/axe-core/axe.min.js"});
     const violations=await page.evaluate(async()=> (await window.axe.run({runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa"]}})).violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})));
     assert.deepEqual(violations,[]);
   }
   console.log("PASS catalogue without overflow or unsolicited media",width);
 }
 for(const division of divisions){
   await load("/showroom#"+division.id);
   assert.equal(await page.getByRole("button",{name:division.title,exact:true}).getAttribute("aria-pressed"),"true");
   assert.equal(await page.locator(".showroom-card").count(),showroomEntries.filter(e=>e.division.id===division.id).length);
 }
 const field=page.getByRole("searchbox",{name:"Buscar en el showroom"});
 await field.fill("serpent");assert.equal(await page.locator(".showroom-card").count(),1);
 await field.fill("sin coincidencias 8346");await page.getByRole("heading",{name:"No encontramos coincidencias."}).waitFor();
 await page.getByRole("button",{name:"Restablecer búsqueda"}).click();assert.equal(await page.locator(".showroom-card").count(),showroomEntries.length);
 const inspect=page.getByRole("button",{name:"Inspeccionar ORBI Energy Swarm",exact:true});await inspect.click();
 await page.getByRole("heading",{name:"ORBI Energy Swarm",level:2,exact:true}).waitFor();assert.equal(await page.locator("#showroom-selected").evaluate(el=>el===document.activeElement),true);
 await page.getByRole("button",{name:"Imagen siguiente"}).click();assert.match(await page.locator(".showroom-gallery span").innerText(),/^2 \/ /);
 const expand=page.getByRole("button",{name:"Ampliar imagen de ORBI Energy Swarm"});await expand.click();await page.getByRole("dialog").waitFor();await page.keyboard.press("Escape");await page.getByRole("dialog").waitFor({state:"hidden"});assert.equal(await expand.evaluate(el=>el===document.activeElement),true);
 await page.route("**/assets/games/**",r=>r.abort());
 await expand.click();await page.getByRole("dialog").waitFor();
 await page.getByText("No se pudo cargar la imagen.",{exact:false}).waitFor();
 assert.equal(await page.getByRole("dialog").getByRole("link",{name:"Ver ficha del juego"}).count(),1);
 await page.keyboard.press("Escape");await page.unroute("**/assets/games/**");
 await page.getByRole("button",{name:"Corporate System",exact:true}).click();
 await page.getByRole("button",{name:"Inspeccionar ORBI DOCS IA",exact:true}).click();
 await page.getByRole("button",{name:"Ver presentación",exact:true}).click();
 await page.getByRole("dialog").waitFor();assert.equal(await page.locator("dialog video").getAttribute("src"),"/assets/videos/orbi-docs-ia.mp4");assert.equal(await page.locator("dialog video").evaluate(el=>el.autoplay),false);await page.keyboard.press("Escape");
 await page.getByRole("button",{name:"Academy",exact:true}).click();await page.getByRole("button",{name:"Ver extracto de 8 s"}).click();
 assert.equal(await page.locator("dialog video").getAttribute("src"),"/assets/divisions/projects/academy-ep007.mp4");await page.keyboard.press("Escape");
 await page.emulateMedia({reducedMotion:"reduce"});assert.equal(await page.locator(".showroom-card").first().evaluate(el=>getComputedStyle(el).transitionDuration),"0s");
 const nojs=await browser.newPage({javaScriptEnabled:false});await nojs.goto(base+"/showroom");assert.equal(await nojs.locator(".showroom-card a").count(),showroomEntries.length);await nojs.close();
 console.log("PASS six deep links, search, empty/reset, image gallery, focus, intentional video, no-JS links, reduced motion");
}finally{await browser.close();server.close();}
