import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { renderToString } from "react-dom/server";
import { StrictMode } from "react";
import App from "../src/App";
import { routes, notFoundRoute } from "../src/content/routes";
import { getPathMetadata, seoPublicRoutes } from "../src/seoMetadata";
import { SITE_URL } from "../src/content/site";

const escape = (text: string) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
const meta = (name: string, value: string, prop = "name") => `<meta ${prop}="${escape(name)}" content="${escape(value)}" />`;
const skeleton = await readFile("dist/index.html", "utf8");
for (const route of [...routes, notFoundRoute]) {
  const data = getPathMetadata(route.path);
  const tags = [
    meta("description", data.description),
    `<link rel="canonical" href="${escape(data.canonical)}" />`,
    ...Object.entries({ title: data.openGraph.title, description: data.openGraph.description, type: data.openGraph.type, url: data.openGraph.url, site_name: data.openGraph.siteName, ...(data.openGraph.image ? { image: data.openGraph.image } : {}) }).map(([key,value]) => meta("og:" + key, value, "property")),
    ...Object.entries(data.twitter).map(([key,value]) => meta("twitter:" + key, value)),
    ...(data.alternates ?? []).map(a => `<link rel="alternate" hreflang="${escape(a.hreflang)}" href="${escape(a.href)}" />`),
    ...(route.index === false ? [meta("robots", "noindex, follow")] : []),
    ...data.structuredData.map(value => `<script type="application/ld+json">${JSON.stringify(value).replaceAll("<", "\\u003c")}</script>`),
  ].join("\n");
  const body = renderToString(<StrictMode><App path={route.path} /></StrictMode>);
  const html = skeleton.replace(/<html lang="[^"]*">/, `<html lang="${escape(data.lang)}">`)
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
