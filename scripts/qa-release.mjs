import { chromium } from "playwright";
import { createRequire } from "node:module";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { releaseServer } from "./release-server.mjs";
const require=createRequire(import.meta.url);
const axeSource=await readFile(require.resolve("axe-core/axe.min.js"),"utf8");
const server=releaseServer();
await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
const base="http://127.0.0.1:"+server.address().port;
const out=process.env.ORBI_QA_OUTPUT||"docs/qa/fase6";
await mkdir(out,{recursive:true});
const routes=["/","/divisiones/desarrollo","/divisiones/empresas","/divisiones/academy","/divisiones/instalaciones","/divisiones/sleep","/juegos","/juegos/orbi-dash","/juegos/orbi-energy-swarm","/juegos/orbi-nexus-serpent","/juegos/orbi-blocks-kids","/juegos/orbi-nexus-chess","/nosotros","/contacto","/privacidad","/terminos","/climate-recovery","/climate-recovery/en","/projects/orbi-pvmetrics","/ruta-inexistente-qa"];
const views=[[320,720],[360,800],[390,844],[768,1024],[1366,768],[1920,1080]];
const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH,args:["--no-sandbox","--disable-dev-shm-usage","--single-process","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]}:{})});
const checks=[],accessibility=[],interactions={},errors=[],external=[];
try{
 const ctx=await browser.newContext({permissions:["clipboard-read","clipboard-write"]});const page=await ctx.newPage();
 page.on("pageerror",e=>errors.push(e.message));
 page.on("console",m=>{if(m.type()==="error"&&!/status of 404/.test(m.text()))errors.push(m.text())});
 page.on("request",r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith(base))external.push(r.url())});
 for(const [width,height] of views){
  await page.setViewportSize({width,height});
  for(const path of routes){
   errors.length=0;external.length=0;
   const response=await page.goto(base+path,{waitUntil:"networkidle"});
   await page.evaluate(()=>document.fonts.ready);
   const initial=await page.evaluate(()=>({bytes:[...performance.getEntriesByType("navigation"),...performance.getEntriesByType("resource")].reduce((n,r)=>n+r.transferSize,0),pageHeight:document.documentElement.scrollHeight,resources:performance.getEntriesByType("resource").map(r=>r.name.replace(location.origin,""))}));
   await page.evaluate(()=>Array.from(document.images).forEach(i=>i.loading="eager"));
   await page.waitForFunction(()=>Array.from(document.images).every(i=>i.complete),{},{timeout:6000}).catch(()=>{});
   const result=await page.evaluate(()=>({docWidth:document.documentElement.scrollWidth,h1:document.querySelectorAll("h1").length,missingImages:Array.from(document.images).filter(i=>!i.complete||!i.naturalWidth).map(i=>i.getAttribute("src")),brokenAnchors:Array.from(document.querySelectorAll('a[href^="#"]')).map(a=>a.getAttribute("href")).filter(h=>h.length>1&&!document.getElementById(h.slice(1)))}));
   const check={path,width,height,status:response.status(),expected:path===routes.at(-1)?404:200,...result,overflow:result.docWidth>width,errors:[...errors],external:[...new Set(external)],...(!path.localeCompare("/")&&width===390?{initial}:{}),csp:!!response.headers()["content-security-policy"]};
   checks.push(check);
   if(check.overflow||check.h1!==1||check.missingImages.length||check.brokenAnchors.length||check.errors.length||check.external.length||check.status!==check.expected||!check.csp)console.log("FAIL",JSON.stringify(check));
   if(width===390||width===1366){
    // Playwright evaluates the audit in its own context without changing the actual CSP.
    await page.evaluate(axeSource);
    const r=await page.evaluate(async()=>{const r=await axe.run({runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa","wcag22aa"]}});return {passes:r.passes.length,violations:r.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}))}});
    accessibility.push({path,width,...r});
    if(r.violations.length)console.log("AXE FAIL",path,width,JSON.stringify(r.violations));
    await page.screenshot({path:`${out}/${path==="/"?"inicio":path.slice(1).replaceAll("/","-")}_${width}.jpg`,type:"jpeg",quality:73});
   }
  }
  console.log("Completed",width);
 }
 await page.setViewportSize({width:390,height:844});
 await page.goto(base+"/",{waitUntil:"networkidle"});
 const cold=await browser.newContext({viewport:{width:390,height:844}});const fresh=await cold.newPage();await fresh.goto(base+"/",{waitUntil:"networkidle"});
 const initial=await fresh.evaluate(()=>({bytes:[...performance.getEntriesByType("navigation"),...performance.getEntriesByType("resource")].reduce((n,r)=>n+r.transferSize,0),pageHeight:document.documentElement.scrollHeight,resources:performance.getEntriesByType("resource").map(r=>r.name.replace(location.origin,""))}));
 checks.find(r=>r.path==="/"&&r.width===390).initial=initial;
 console.log("INITIAL",JSON.stringify(initial));
 assert.ok(!initial.resources.some(r=>/\.mp4|\.mp3|\.ogg|\.wav/.test(r)),"Media not preloaded");
 assert.ok(!initial.resources.some(r=>/InteriorApp|CompetitionApp/.test(r)),"Only home route code loaded");
 assert.ok(initial.bytes<900000,"Initial mobile transfer below 900 KB");
 assert.ok(initial.pageHeight<844*9,"Home below nine mobile screens");
 await page.getByRole("button",{name:"Abrir menú"}).click();await page.getByRole("navigation",{name:"Menú móvil"}).waitFor({state:"visible"});
 await page.keyboard.press("Escape");await page.getByRole("navigation",{name:"Menú móvil"}).waitFor({state:"hidden"});
 interactions.mobileMenu=true;
 await page.getByRole("button",{name:"Ver presentación"}).click();
 await page.getByRole("dialog").waitFor({state:"visible"});
 assert.equal(await page.locator("video").count(),1);
 assert.equal(await page.locator("video").getAttribute("preload"),"none");
 await page.locator("video").evaluate(v=>{v.muted=true;v.play().catch(()=>{})});
 await page.waitForFunction(()=>document.querySelector("video").readyState>=2,{}, {timeout:10000});
 await page.keyboard.press("Escape");await page.getByRole("dialog").waitFor({state:"hidden"});interactions.presentation=true;
 await page.goto(base+"/divisiones/sleep",{waitUntil:"networkidle"});
 assert.equal(await page.locator("audio").count(),0);
 await page.getByRole("button",{name:"Escuchar muestra"}).first().click();
 await page.locator("audio").waitFor({state:"visible"});
 await page.locator("audio").evaluate(a=>{a.muted=true;a.play().catch(()=>{})});
 await page.waitForFunction(()=>document.querySelector("audio").readyState>=2,{}, {timeout:10000});
 await page.getByRole("button",{name:"Escuchar muestra"}).first().click();
 assert.equal(await page.locator("audio").count(),1);
 await page.getByRole("button",{name:"Cerrar reproductor"}).click();assert.equal(await page.locator("audio").count(),0);
 interactions.sleepSamples=true;
 await page.goto(base+"/divisiones/academy",{waitUntil:"networkidle"});
 assert.equal(await page.locator("video").count(),0);
 await page.getByRole("button",{name:"Ver extracto visual"}).click();
 await page.locator("video").evaluate(v=>v.play().catch(()=>{}));
 await page.waitForFunction(()=>document.querySelector("video").readyState>=2,{}, {timeout:10000});
 await page.getByRole("button",{name:"Cerrar video"}).click();assert.equal(await page.locator("video").count(),0);
 interactions.academyClip=true;
 await page.goto(base+"/contacto",{waitUntil:"networkidle"});
 await page.locator("#orbi-contact-topic").selectOption("privacy");
 const draft=await page.locator("#orbi-contact-draft").inputValue();assert.match(draft,/privacidad/i);
 await page.getByRole("button",{name:"Copiar mensaje"}).click();
 await page.waitForFunction(()=>document.querySelector("[role=status]").textContent.includes("Listo."));
 assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),draft);interactions.contact=true;
 const nojs=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});const q=await nojs.newPage();
 await q.goto(base+"/");await q.getByText("Menú de ORBI",{exact:true}).click();await q.getByRole("link",{name:"Sleep Frequencies",exact:true}).first().click();
 await q.waitForURL("**/divisiones/sleep");interactions.noJsNavigation=true;
 await q.goto(base+"/ruta-inexistente-qa");assert.equal(await q.getByRole("link",{name:"Volver al inicio"}).count(),1);interactions.noJs404=true;
 const redirect=await fetch(base+"/projects/orbi-PVMetrics",{redirect:"manual"});assert.equal(redirect.status,301);
 const clip=await fetch(base+"/assets/videos/orbi-intro.mp4",{headers:{Range:"bytes=0-99"}});assert.equal(clip.status,206);assert.equal((await clip.arrayBuffer()).byteLength,100);interactions.mediaRange=true;
 const demo=await fetch(base+"/orbi-docs/");assert.equal(demo.status,200);assert.equal(demo.headers.get("content-security-policy"),null);interactions.docsSeparate=true;
} finally{
 await writeFile(`${out}/qa-results.json`,JSON.stringify({checks,accessibility,interactions},null,2));
 await browser.close().catch(()=>{});server.close();
}
const issues=checks.filter(c=>c.overflow||c.h1!==1||c.missingImages.length||c.brokenAnchors.length||c.errors.length||c.external.length||c.status!==c.expected||!c.csp);
console.log("QA",checks.length,"checks;",issues.length,"errors;",accessibility.length,"axe audits;",accessibility.filter(a=>a.violations.length).length,"with violations");
assert.equal(checks.length,120);
assert.equal(issues.length,0);assert.equal(accessibility.filter(a=>a.violations.length).length,0);
