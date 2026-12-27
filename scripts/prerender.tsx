import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { renderToString } from "react-dom/server";
import { StrictMode } from "react";
import App from "../src/App";
import { routes, notFoundRoute } from "../src/content/routes";
import { getPathMetadata, seoPublicRoutes } from "../src/seoMetadata";
import { SITE_URL } from "../src/content/site";
import { routeEntry } from "../src/routeEntry";

const escape = (text: string) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
const meta = (name: string, value: string, prop = "name") => `<meta ${prop}="${escape(name)}" content="${escape(value)}" />`;
const skeleton = await readFile("dist/index.html", "utf8");
const manifest = JSON.parse(await readFile("dist/.vite/manifest.json", "utf8")) as Record<string,{file:string; imports?:string[]}>;
function routePreloads(path: string) {
  const entry = {home:"src/HomeApp.tsx",foton:"src/FotonLabApp.tsx",interior:"src/InteriorApp.tsx",competition:"src/CompetitionApp.tsx"}[routeEntry(path)];
  const visited = new Set<string>();
  const tags: string[] = [];
  function visit(key:string) {
    if (visited.has(key)) return;
    visited.add(key);
    const chunk = manifest[key];
    if (!chunk) throw new Error("Missing manifest entry " + key);
    for (const dependency of chunk.imports ?? []) visit(dependency);
    if (!skeleton.includes('/'+chunk.file)) tags.push(`<link rel="modulepreload" crossorigin href="/${chunk.file}" />`);
  }
  visit(entry);
  return tags;
}
for (const route of [...routes, notFoundRoute]) {
  const data = getPathMetadata(route.path);
  const tags = [
    meta("description", data.description),
    ...(route.path === "/" ? ['<link rel="preload" as="image" href="/assets/orbitron/core.webp" media="(min-width: 601px)" fetchpriority="high" /><link rel="preload" as="image" href="/assets/orbitron/core-mobile.webp" media="(max-width: 600px)" fetchpriority="high" /><link rel="preload" as="font" type="font/woff2" crossorigin href="/assets/fonts/inter-latin-wght-normal.woff2" /><link rel="preload" as="font" type="font/woff2" crossorigin href="/assets/fonts/orbitron-latin-wght-normal.woff2" />'] : []),
    ...routePreloads(route.path),
    ...(routeEntry(route.path)!=="competition"?['<link rel="stylesheet" href="/assets/cinema/route-transitions.css" />']:[]),
    `<link rel="canonical" href="${escape(data.canonical)}" />`,
    ...Object.entries({ title: data.openGraph.title, description: data.openGraph.description, type: data.openGraph.type, url: data.openGraph.url, site_name: data.openGraph.siteName, ...(data.openGraph.image ? { image: data.openGraph.image } : {}) }).map(([key,value]) => meta("og:" + key, value, "property")),
    ...(data.openGraph.image ? [meta("og:image:width","1200","property"),meta("og:image:height","630","property")] : []),
    ...Object.entries(data.twitter).map(([key,value]) => meta("twitter:" + key, value)),
    ...(data.alternates ?? []).map(a => `<link rel="alternate" hreflang="${escape(a.hreflang)}" href="${escape(a.href)}" />`),
    ...(route.index === false ? [meta("robots", "noindex, follow")] : []),
    ...data.structuredData.map(value => `<script type="application/ld+json">${JSON.stringify(value).replaceAll("<", "\\u003c")}</script>`),
  ].join("\n");
  const body = renderToString(<StrictMode><App path={route.path} /></StrictMode>);
  const styles = skeleton.match(/<link rel="stylesheet"[^>]*>/g) ?? [];
  const orderedSkeleton = skeleton.replace(/<link rel="stylesheet"[^>]*>/g,"").replace("<!--ORBI_META-->",styles.join("\n")+"\n<!--ORBI_META-->");
  const html = orderedSkeleton.replace(/<html lang="[^"]*">/, `<html lang="${escape(data.lang)}">`)
    .replace(/<title>[^<]*<\/title>/, () => `<title>${escape(data.title)}</title>\n${tags}`)
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
  if (!html.includes("<h1") || !html.includes(body)) throw new Error("Prerender failed for " + route.path);
  const target = route === notFoundRoute ? "dist/404.html" : join("dist", route.path.slice(1), "index.html");
  await mkdir(dirname(target), {recursive:true});
  await writeFile(target, html);
  console.log("Prerender", route.path, target);
}
await writeFile("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${seoPublicRoutes.map(url => `  <url><loc>${escape(url)}</loc></url>`).join("\n")}\n</urlset>\n`);
await writeFile("dist/robots.txt", `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`);
