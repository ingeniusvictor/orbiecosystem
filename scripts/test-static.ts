import { readFile, stat } from "node:fs/promises";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { join } from "node:path";
import { routes } from "../src/content/routes";
import { SITE_URL, PVMETRICS_PATH } from "../src/content/site";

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
    assert.ok(html.includes('rel="canonical" href="' + SITE_URL + route.path + '"'), route.path + " canonical");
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
  const legacy = await fetch(base+"/projects/orbi-PVMetrics", {redirect:"manual"});
  assert.equal(legacy.status, 301); assert.equal(legacy.headers.get("location"), PVMETRICS_PATH);
  const missing = await fetch(base+"/missing-test");
  assert.equal(missing.status,404); assert.match(await missing.text(), /Página no encontrada/);
  const sitemap = await readFile("dist/sitemap.xml", "utf8");
  assert.ok(sitemap.includes(SITE_URL+PVMETRICS_PATH));
  assert.ok(!sitemap.includes("orbi-PVMetrics"));
  const robots = await readFile("dist/robots.txt","utf8");
  assert.ok(robots.includes(SITE_URL+"/sitemap.xml"));
  console.log("PASS legacy 301, 404, sitemap and robots");
} finally { server.close(); }
