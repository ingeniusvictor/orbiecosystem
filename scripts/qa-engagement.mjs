import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { DatabaseSync } from "node:sqlite";
import { chromium } from "playwright";
import { engagementResponse } from "../src/engagement/server.ts";
import { GAME_STATS } from "../src/engagement/protocol.ts";
import { releaseServer } from "./release-server.mjs";
const schema=await readFile("migrations/0001_engagement.sql","utf8");
const sqlite=new DatabaseSync(":memory:");sqlite.exec(schema);
const db={prepare(sql){
  const stmt=sqlite.prepare(sql);
  const statement={values:[],bind(...values){this.values=values;return this},async all(){return{results:stmt.all(...this.values)}},async run(){return stmt.run(...this.values)}};
  // SQLite JS distinguishes numbered parameter names; D1 accepts normal bind().
  const execute=(method,values)=>values.length?stmt[method](Object.fromEntries(values.map((v,i)=>[String(i+1),v]))):stmt[method]();
  return{...statement,async all(){return{results:execute("all",this.values)}},async run(){return execute("run",this.values)}};
}};
const origin="https://orbiecosystemweb.pages.dev",url=origin+"/api/engagement",now=new Date("2027-01-01T12:00:00Z");
const post=(metric,headers={},date=now)=>engagementResponse(new Request(url,{method:"POST",headers:{"Origin":origin,"Content-Type":"application/json",...headers},body:JSON.stringify({metric})}),db,date);
const read=async()=> (await engagementResponse(new Request(url),db,now)).json();
assert.equal((await engagementResponse(new Request(url))).status,503);
assert.equal((await read()).site.total,0);
assert.equal((await post("site:visit",{},new Date("2026-11-01T00:00:01Z"))).status,204);
for(const _ of Array.from({length:3}))assert.equal((await post("site:visit")).status,204);
assert.equal((await read()).site.total,4);assert.equal((await read()).site.recent,3);
for(const g of GAME_STATS){
  assert.equal((await post("view:"+g.slug)).status,204);
  if(g.playUrl)assert.equal((await post("play:"+g.slug)).status,204);
  else assert.equal((await post("play:"+g.slug)).status,400);
}
assert.equal((await post("play:fake")).status,400);
assert.equal((await post("site:visit",{Origin:"https://example.org"})).status,403);
assert.equal((await post("site:visit",{"Sec-Fetch-Site":"cross-site"})).status,403);
assert.equal((await post("site:visit",{"DNT":"1"})).status,204);
assert.equal((await post("site:visit",{"Sec-GPC":"1"})).status,204);
assert.equal((await post("site:visit",{"User-Agent":"Googlebot"})).status,204);
assert.equal((await read()).site.total,4);
assert.equal((await engagementResponse(new Request(url,{method:"POST",headers:{Origin:origin,"Content-Type":"application/json"},body:JSON.stringify({metric:"site:visit",email:"a@x.test"})}),db,now)).status,400);
assert.equal((await engagementResponse(new Request(url,{method:"POST",headers:{Origin:origin,"Content-Type":"application/json"},body:" ".repeat(300)}),db,now)).status,413);
assert.deepEqual((await read()).games.map(g=>[g.slug,g.views.total,g.plays?.total??null]),GAME_STATS.map(g=>[g.slug,1,g.playUrl?1:null]));
assert.deepEqual(sqlite.prepare("PRAGMA table_info(daily_engagement)").all().map(c=>c.name),["day","metric","total"]);
console.log("PASS real SQLite: atomic increment, zero without fabricated data, 30-day and lifetime separation, allowlist, no Dash launches, privacy and body bounds");
sqlite.exec("DELETE FROM daily_engagement");
const server=releaseServer({engagementDB:db});await new Promise(r=>server.listen(0,"127.0.0.1",r));
const base="http://127.0.0.1:"+server.address().port;
const browser=await chromium.launch({headless:true,args:["--no-sandbox","--disable-dev-shm-usage","--single-process","--no-zygote"]});
try{
 const page=await browser.newPage({viewport:{width:1366,height:900},reducedMotion:"reduce",bypassCSP:true,userAgent:"Mozilla/5.0 ORBI Browser QA"});
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.route("https://orbi-nexus-chess.vercel.app/**",route=>route.fulfill({status:200,body:"QA destination",contentType:"text/plain"}));
 const current=async()=> (await fetch(base+"/api/engagement")).json();
 await page.goto(base+"/juegos/orbi-nexus-chess",{waitUntil:"networkidle"});
 await page.waitForFunction(()=>document.querySelector(".engagement-reach")?.textContent.includes("1 visitas"));
 assert.equal((await current()).site.total,1);
 await page.reload({waitUntil:"networkidle"});assert.equal((await current()).site.total,1);
 await page.getByRole("link",{name:"Jugar",exact:true}).click();
 await page.waitForURL("https://orbi-nexus-chess.vercel.app/");
 assert.equal((await current()).games.find(g=>g.slug==="orbi-nexus-chess").plays.total,1);
 await page.goto(base+"/juegos",{waitUntil:"networkidle"});
 await page.locator(".engagement-panel").scrollIntoViewIfNeeded();
 await page.getByRole("button",{name:"Histórico",exact:true}).click();
 const table=page.locator(".engagement-table");assert.equal(await table.locator("tbody tr").count(),5);
 assert.match(await table.getByRole("row").filter({hasText:"ORBI Nexus Chess"}).innerText(),/1\s+1/);
 assert.match(await table.getByRole("row").filter({hasText:"ORBI DASH"}).innerText(),/Sin acceso público/);
 for(const width of [320,390,768,1366]){
  await page.setViewportSize({width,height:900});
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  await page.locator(".engagement-panel").screenshot({path:"/tmp/orbi-engagement-"+width+".jpg"});
 }
 await page.addScriptTag({path:"node_modules/axe-core/axe.min.js"});
 const violations=await page.evaluate(async()=> (await window.axe.run(".engagement-panel",{runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa"]}})).violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})));
 assert.deepEqual(violations,[]);
 await page.goto(base+"/climate-recovery",{waitUntil:"networkidle"});assert.equal((await current()).site.total,1);
 assert.deepEqual(errors,[]);
 console.log("PASS browser: visit dedup, real outbound click, unchanged destination, 5 game rows, 30-day/lifetime, 4 viewports, axe, competition isolated");
}finally{await browser.close();server.close();sqlite.close()}
