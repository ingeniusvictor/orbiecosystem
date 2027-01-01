// Run against wrangler pages dev dist or a deployed Pages URL.
// Usage: ORBI_PAGES_TEST_URL=http://127.0.0.1:8973 node scripts/test-pages.mjs
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
const base = process.env.ORBI_PAGES_TEST_URL ?? "http://127.0.0.1:8973";
const origin = process.env.VITE_ORBI_SITE_URL ?? "https://orbiecosystemweb.pages.dev";
const get = (path, options) => fetch(base + path, options);
const pages = ["/","/foton-lab/","/divisiones/desarrollo/","/divisiones/empresas/","/divisiones/academy/","/divisiones/sleep/","/divisiones/instalaciones/","/juegos/"];
for (const path of pages) {
  const response = await get(path);
  assert.equal(response.status, 200, path);
  const policy = response.headers.get("Content-Security-Policy");
  assert.match(policy, /wasm-unsafe-eval/, path);
  assert.doesNotMatch(policy, /huggingface\.co/, path);
  assert.ok((await response.text()).includes('rel="canonical" href="' + origin + path + '"'), path);
}
for (const path of ["/juegos/orbi-blocks-kids/","/juegos/orbi-nexus-chess/","/climate-recovery/"]) {
  const response = await get(path);
  assert.equal(response.status, 200);
  assert.doesNotMatch(response.headers.get("Content-Security-Policy"), /wasm-unsafe-eval|huggingface\.co/);
}
const worker = (await readdir("dist/assets/foton-lab")).find(name => /^foton\.worker-.*\.js$/.test(name));
assert.ok(worker);
const workerResponse = await get("/assets/foton-lab/" + worker);
assert.equal(workerResponse.status, 200);
assert.match(workerResponse.headers.get("Content-Security-Policy"), /https:\/\/transfer\.xethub\.hf\.co/);
await workerResponse.body.cancel();
assert.equal((await get("/foton-lab")).status, 200);
assert.equal((await get("/missing-pages-test")).status, 404);
assert.ok((await (await get("/sitemap.xml")).text()).includes(origin + "/juegos/"));
console.log("PASS Pages canonical routes, isolated CSP, worker allowlist, sitemap and 404");

async function api(body, status=200, headers={"Content-Type":"application/json"}) {
  const response = await get("/api/foton-chat", {method:"POST",body,headers});
  assert.equal(response.status,status);
  assert.equal(response.headers.get("Cache-Control"),"no-store");
  return response.json();
}
assert.ok((await api(JSON.stringify({question:"¿Qué divisiones tiene ORBI?"}))).answer);
const chess=await api(JSON.stringify({question:"¿Puedo jugar Nexus Chess?"}));
assert.match(chess.answer,/Nexus Chess|Ajedrez del universo ORBI/);
assert.ok(chess.suggestedActions.some(a=>a.href==="https://orbi-nexus-chess.vercel.app/"));
assert.equal((await api(JSON.stringify({question:"Busca en internet las noticias actuales"}))).status,"needs_connector");
await api('{"question":"x"}',403,{"Content-Type":"application/json",Origin:"https://example.com"});
await api('{"question":""}',400);
await api(JSON.stringify({question:"x".repeat(501)}),400);
await api("x".repeat(4097),413);
await api("{invalid}",400);
await api("{}",415,{"Content-Type":"text/plain"});
const method = await get("/api/foton-chat");
assert.equal(method.status,405);
assert.equal(method.headers.get("Allow"),"POST");
console.log("PASS FOTON API, validation, no external connectors");

const routes = JSON.parse(await readFile("dist/_routes.json","utf8"));
for (const path of routes.include.filter(p=>/\.(mp4|mp3)$/.test(p))) {
  const file=await readFile("dist"+path);
  for(const [range,start,end] of [["bytes=0-31",0,31],["bytes=-10",file.length-10,file.length-1],["bytes=10-",10,file.length-1]]) {
    const response = await get(path,{headers:{Range:range}});
    assert.equal(response.status,206,path+" "+range);
    assert.equal(response.headers.get("Content-Range"),`bytes ${start}-${end}/${file.length}`);
    assert.deepEqual(Buffer.from(await response.arrayBuffer()),file.subarray(start,end+1));
  }
  const invalid=await get(path,{headers:{Range:"bytes=999999999-"}});
  assert.equal(invalid.status,416);
  assert.equal(invalid.headers.get("Content-Range"),"bytes */"+file.length);
  assert.equal((await get(path,{method:"HEAD"})).status,200);
  const mismatch=await get(path,{headers:{Range:"bytes=0-31","If-Range":'"mismatch"'}});
  assert.equal(mismatch.status,200);
  assert.deepEqual(Buffer.from(await mismatch.arrayBuffer()),file);
  console.log("PASS media ranges",path);
}
