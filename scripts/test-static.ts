import { readFile, stat, readdir } from "node:fs/promises";
import assert from "node:assert/strict";
import { gzipSync } from "node:zlib";
import { createServer } from "node:http";
import { join } from "node:path";
import { divisionEditorial, developmentProjects, corporateProjects, serviceProjects, academyEditions, creativeEditions, digitalTwin, socialGuide, sleepTracks } from "../src/content/divisions";
import { routes, divisions } from "../src/content/routes";
import { games, gamePath, labConcepts } from "../src/content/games";
import { channels, contactTopics } from "../src/content/contact";
import { showroomEntries, showroomKnowledge, findShowroomEntries } from "../src/content/showroom";
import { SITE_URL, PVMETRICS_PATH, canonicalUrlFor } from "../src/content/site";

// Verify static files through a small test-only HTTP server, no SPA fallback.
const server = createServer(async (req, res) => {
  const path = new URL(req.url ?? "/", "http://localhost").pathname;
  if (path === "/projects/orbi-PVMetrics") {
    res.writeHead(301, {Location:PVMETRICS_PATH}).end();
    return;
  }
  const route = routes.find(r => r.path === path || r.path + "/" === path);
  const file = route ? join("dist", route.path.slice(1), "index.html") : "dist/404.html";
  try {
    res.writeHead(route ? 200 : 404, {"content-type":"text/html; charset=utf-8"}).end(await readFile(file));
  } catch { res.writeHead(500).end(); }
});
await new Promise<void>(resolve => server.listen(0, "127.0.0.1", resolve));
try {
  const {port} = server.address() as {port:number};
  const base = "http://127.0.0.1:" + port;
  for (const route of routes) {
    const response = await fetch(base + route.path);
    assert.equal(response.status, 200, route.path);
    const html = await response.text();
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1, route.path + " one H1");
    assert.match(html, /<title>[^<]+<\/title>/, route.path);
    assert.match(html, /<p[ >]/, route.path + " paragraphs");
    assert.ok(html.includes('rel="canonical" href="' + canonicalUrlFor(route.path) + '"'), route.path + " canonical");
    assert.ok(!html.includes('<div id="root"></div>'), route.path + " SSR content");
    const hrefs = [...html.matchAll(/href="(\/[^"#?]+)"/g)].map(match => match[1]);
    for (const href of hrefs) {
      if (href.startsWith("//")) continue;
      const rel = href.replace(/^\//, "");
      const exists = await stat(join("dist",rel)).then(() => true).catch(() => false);
      assert.ok(exists, route.path + " link " + href);
    }
    console.log("PASS", route.path);
  }
  // Every game is a genuine static, self-contained product page sourced from the registry.
  const catalog = await (await fetch(base+"/juegos")).text();
  for (const concept of labConcepts) assert.ok(catalog.includes(concept), "lab concept " + concept);
  for (const game of games) {
    const html = await (await fetch(base+gamePath(game))).text();
    const words = game.description.join(" ").trim().split(/\s+/).length;
    assert.ok(words >= 250 && words <= 400, game.name + " editorial word count");
    assert.ok(game.gallery.length >= 2 && game.gallery.length <= 3, game.name + " gallery count");
    assert.ok(html.includes('id="sobre-el-juego"') && html.includes('id="como-jugar"') && html.includes('id="preguntas"'));
    assert.ok(html.includes('href="/privacidad"'), game.name + " privacy");
    assert.ok(catalog.includes('href="' + gamePath(game) + '"'), game.name + " catalogue link");
    assert.ok(html.includes('property="og:image" content="' + SITE_URL + game.socialImage + '"'), game.name + " OG image");
    assert.ok(html.includes('"@type":"VideoGame"') && html.includes('"@type":"BreadcrumbList"'), game.name + " schema");
    for (const image of [game.image, game.socialImage, ...game.gallery.map(item=>item.src)]) {
      assert.ok((await stat(join("dist",image.slice(1)))).size > 0, game.name + " image " + image);
    }
    if (game.playUrl) assert.ok(html.includes('href="' + game.playUrl + '"'), game.name + " authorized play CTA");
    else assert.ok(html.includes('href="#como-jugar"') && !html.includes('>Jugar <'), game.name + " no unapproved play URL");
    if (game.slug === "orbi-blocks-kids") {
      assert.equal(game.adsAllowed, false);
      assert.ok(html.includes("Para madres, padres y cuidadores"));
      assert.ok(!/adsbygoogle|googletag|google-analytics|https:\/\/(?:www\.)?(?:instagram|facebook|youtube|linkedin)\.com/i.test(html), "no advertising/social links on Blocks Kids");
    }
    console.log("PASS game", game.name, words, "words;", game.gallery.length, "screenshots");
  }
  // Fase 4: portfolio real, fuentes trazables, medios bajo demanda y rutas estáticas.
  for (const [path, projects] of [
    ["/divisiones/desarrollo",developmentProjects],
    ["/divisiones/empresas",corporateProjects],
    ["/divisiones/instalaciones",serviceProjects],
  ] as const) {
    const html = await (await fetch(base+path)).text();
    for (const project of projects) {
      assert.ok(html.includes(project.name), project.name);
      assert.ok(html.includes(project.status), project.name + " status");
      if(project.source) assert.ok(html.includes('href="'+project.source+'"'), project.name + " source");
      if(project.image) assert.ok((await stat(join("dist",project.image.slice(1)))).size>0, project.name+" image");
    }
    assert.ok(html.includes('id="explorar"'));
    console.log("PASS projects",path,projects.length);
  }
  const academy = await (await fetch(base+"/divisiones/academy")).text();
  const development = await (await fetch(base+"/divisiones/desarrollo")).text();
  for(const edition of [...academyEditions,...creativeEditions]) assert.ok(academy.includes('href="'+edition.url+'"'), edition.title);
  for(const edition of [digitalTwin,socialGuide]) assert.ok(development.includes('href="'+edition.url+'"'),edition.title);
  assert.ok(academy.includes("77,79")&&academy.includes("102,82")&&academy.includes("aislamiento total"));
  assert.ok(!/<video[ >]|<iframe[ >]/.test(academy),"Academy video on demand");
  for(const f of ["academy-ep007.webp","academy-ep007.mp4"]) assert.ok((await stat(join("dist/assets/divisions/projects",f))).size>0);
  const sleep=await (await fetch(base+"/divisiones/sleep")).text();
  assert.ok(!/<audio[ >]|autoplay(?:=|\s)/i.test(sleep),"Sleep media on demand");
  for(const track of sleepTracks) {
    assert.ok(sleep.includes(track.title)&&sleep.includes(track.duration),track.id);
    assert.ok((await stat(join("dist",track.audio.slice(1)))).size>0);
    assert.ok((await stat(join("dist",track.image.slice(1)))).size>0);
  }
  const about=await (await fetch(base+"/nosotros")).text();
  for(const division of divisions) assert.ok(about.includes('href="'+division.path+'"'),division.title);
  assert.equal(Object.keys(divisionEditorial).length,5);
  console.log("PASS Academy sources, Sleep assets, About six divisions");
  // Fase 5: contacto auténtico y legal por producto. Ningún formulario ni rastreador.
  const contact=await (await fetch(base+"/contacto")).text();
  const privacy=await (await fetch(base+"/privacidad")).text();
  const terms=await (await fetch(base+"/terminos")).text();
  const home=await (await fetch(base+"/")).text();
  for(const channel of Object.values(channels)) {
    assert.ok(contact.includes('href="'+channel.href+'"'),channel.name+" official channel");
    assert.ok(home.includes('href="'+channel.href+'"'),channel.name+" footer");
    assert.ok(home.includes('"sameAs":[')&&home.includes(channel.href),channel.name+" schema");
  }
  assert.ok(contact.includes('href="'+channels.facebook.message+'"'),"direct Messenger");
  assert.ok(privacy.includes('href="'+channels.facebook.message+'"'),"privacy channel");
  for(const t of contactTopics) assert.ok(contact.includes('value="'+t.id+'"'),t.id);
  assert.ok(contact.includes('readOnly=""')&&contact.includes('role="status"'),"local composer");
  assert.ok(!/<form\b|mailto:|<iframe\b|<script[^>]+src="https?:/i.test(contact),"no submission, invented email or external tracking script");
  for(const g of games) {
    assert.ok(privacy.includes('id="'+g.slug+'"')&&privacy.includes('href="'+gamePath(g)+'"'),g.name+" privacy");
    assert.ok(terms.includes('href="'+gamePath(g)+'"'),g.name+" terms");
  }
  assert.ok(privacy.includes("IndexedDB")&&privacy.includes("No tiene publicidad")&&privacy.includes("Ley 19.628")&&privacy.includes("Ley 21.719"));
  for(const html of [contact,privacy,terms]) {
    assert.ok(!/ids?=ca-pub-|adsbygoogle|googletagmanager|google-analytics|fbq\(/i.test(html));
    assert.ok(html.includes('name="robots" content="noindex, follow"'),"prelaunch legal route flag preserved");
  }
  console.log("PASS official contact channels, local composer, privacy per game, terms and no trackers");
  const legacy = await fetch(base+"/projects/orbi-PVMetrics", {redirect:"manual"});
  assert.equal(legacy.status, 301); assert.equal(legacy.headers.get("location"), PVMETRICS_PATH);
  const missing = await fetch(base+"/missing-test");
  assert.equal(missing.status,404); const missingHtml=await missing.text(); assert.match(missingHtml, /Página no encontrada/);
  assert.ok(missingHtml.includes("Volver al inicio")); for(const d of divisions) assert.ok(missingHtml.includes('href="'+d.path+'"'), "404 recovery "+d.title);
  const sitemap = await readFile("dist/sitemap.xml", "utf8");
  assert.ok(sitemap.includes(SITE_URL+PVMETRICS_PATH));
  assert.ok(!sitemap.includes("orbi-PVMetrics"));
  const robots = await readFile("dist/robots.txt","utf8");
  assert.ok(robots.includes(SITE_URL+"/sitemap.xml"));
  console.log("PASS legacy 301, 404, sitemap and robots");
  const titles = new Set<string>(), descriptions = new Set<string>();
  for(const route of routes){
    const html=await readFile(join("dist",route.path.slice(1),"index.html"),"utf8");
    const title=html.match(/<title>([^<]+)<\/title>/)?.[1];
    const description=html.match(/<meta name="description" content="([^"]+)"/)?.[1];
    assert.ok(title&&description&&!titles.has(title)&&!descriptions.has(description),route.path+" unique metadata");
    titles.add(title);descriptions.add(description);
    assert.ok(html.includes('property="og:image"')&&html.includes('property="og:image:width" content="1200"')&&html.includes('property="og:image:height" content="630"'),route.path+" social metadata");
  }
  const paths = await readdir("dist",{recursive:true,withFileTypes:true});
  for(const item of paths.filter(item=>item.isFile())){
    const path=join(item.parentPath,item.name), size=(await stat(path)).size;
    assert.ok(size<25_000_000,path+" Cloudflare maximum");
    if(path.endsWith(".mp4"))assert.ok(size<4_000_000&&size>1000,path+" playable video budget");
  }
  const showroom = await (await fetch(base+"/showroom")).text();
  assert.equal(new Set(showroomEntries.map(e=>e.id)).size,showroomEntries.length);
  assert.equal(showroomKnowledge.length,showroomEntries.length);
  assert.equal(findShowroomEntries("games","beta").length,4);
  assert.ok(findShowroomEntries("games","ajedrez beta").some(e=>e.id==="orbi-nexus-chess"&&e.action?.href==="https://orbi-nexus-chess.vercel.app/"));
  assert.ok(catalog.includes("Cinco mundos de ORBI"));
  for(const g of games) for(const width of [360,680]) assert.ok((await stat("dist"+g.image.replace(/\.webp$/, "-"+width+".webp"))).size>1000);
  assert.ok(findShowroomEntries("all","fotovoltaico").some(e=>e.id==="orbi-pvmetrics-ia"));
  assert.ok(home.includes('href="/showroom"')&&showroom.includes("Digital "));
  for(const entry of showroomEntries){
    assert.ok(showroom.includes('href="'+entry.href+'"'),entry.id+" public link");
    const [path,anchor]=entry.href.split("#");
    const page=await (await fetch(base+path)).text();
    if(anchor)assert.ok(page.includes('id="'+anchor+'"'),entry.id+" valid anchor");
    for(const media of entry.media)assert.ok((await stat("dist"+media.src)).size>1000,media.src);
  }
  for(const division of divisions)assert.ok((await (await fetch(base+division.path)).text()).includes('href="/showroom#'+division.id+'"'),division.id);
  console.log("PASS showroom public records, all six division links, search, media and target anchors");
  const lab = await (await fetch(base+"/foton-lab")).text();
  assert.match(lab,/FOTON Local Intelligence/);
  assert.ok(lab.includes('name="robots" content="noindex, follow"'));
  assert.ok(!(await readFile("dist/sitemap.xml","utf8")).includes("/foton-lab"));
  assert.ok(home.includes('href="/foton-lab"'));
  const compressedAvatar=await readFile("dist/avatar/orbi-foton-baby.glb");
  const universalAvatar=await readFile("dist/assets/models/orbi-foton.glb");
  for(const buffer of [compressedAvatar,universalAvatar]){
    const length=buffer.readUInt32LE(12);
    const gltf=JSON.parse(buffer.subarray(20,20+length).toString("utf8"));
    assert.equal(gltf.animations.length,19);
    for(const name of ["Reposo","Saludo","Escucha","Piensa","Idea","Habla","Feliz","Triste","No_entiendo"])assert.ok(gltf.animations.some(a=>a.name===name));
  }
  assert.ok(compressedAvatar.length<550_000&&universalAvatar.length<2_000_000);
  assert.ok((await stat("dist/assets/foton-lab/runtime-v1/ort-asyncify.wasm.gz")).size<8_000_000);
  assert.ok(!home.includes("foton.worker-")&&!lab.includes("foton.worker-"));
  console.log("PASS FOTON noindex lab, original 19-clip avatars, deferred runtime");
  // Cinematic navigation: corporate routes opt in; competition pages remain isolated.
  const transitionLink = 'href="/assets/cinema/route-transitions.css"';
  assert.ok(home.includes(transitionLink)&&home.includes('id="en-accion"'));
  for (const division of divisions) {
    const html = await (await fetch(base+division.path)).text();
    assert.ok(html.includes(transitionLink)&&html.includes('aria-label="Recorrido por las seis divisiones"'), division.title);
  }
  for (const path of ["/climate-recovery","/climate-recovery/en",PVMETRICS_PATH]) assert.ok(!(await (await fetch(base+path)).text()).includes(transitionLink),path);
  for(const file of ["orbi-docs-ia.webp","orbi-geo.webp","orbi-chatbox-ia-core.webp","orbi-media-core-ia.webp"]) assert.ok((await stat(join("dist/assets/cinema",file))).size<100_000);
  console.log("PASS cinematic route isolation, poster budget and six division journeys");
  const homeChunks=[...new Set([...home.matchAll(/(?:href|src)="(\/assets\/build\/[^"]+\.js)"/g)].map(m=>m[1]))];
  const gzipTotal=(await Promise.all(homeChunks.map(async path=>gzipSync(await readFile("dist"+path)).byteLength))).reduce((a,b)=>a+b,0);
  assert.ok(gzipTotal<125_000,"Initial compressed JS budget: "+gzipTotal);
  assert.match(await readFile("dist/_headers","utf8"),/Content-Security-Policy/);
  assert.match(await readFile("dist/_redirects","utf8"),/301/);
  console.log("PASS unique metadata, social image dimensions, Cloudflare file limits, JS budget",gzipTotal,"bytes");
} finally { server.close(); }
