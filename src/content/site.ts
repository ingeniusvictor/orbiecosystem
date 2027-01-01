// Build-time origin shared by browser, prerender and static checks. The
// Vercel default is retained for existing previews, while Pages sets its URL.
const buildEnv = (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env;
const browserOrigin = buildEnv?.VITE_ORBI_SITE_URL;
const browserPages = buildEnv?.VITE_ORBI_PAGES;
const readEnv = (key: string) => (key === "VITE_ORBI_SITE_URL" ? browserOrigin : browserPages) ?? (typeof process !== "undefined" ? process.env[key] : undefined);
const candidate = readEnv("VITE_ORBI_SITE_URL") || "https://orbiecosystem.vercel.app";
const origin = new URL(candidate);
if (origin.protocol !== "https:" || origin.username || origin.password || origin.pathname !== "/" || origin.search || origin.hash)
  throw new Error("VITE_ORBI_SITE_URL must be an HTTPS origin");
export const SITE_URL = origin.origin;
export const SITE_NAME = "ORBI Ecosystem SpA";
export const PVMETRICS_PATH = "/projects/orbi-pvmetrics";
export const siteUrlFor = (path: string) => SITE_URL + path;
const pages = readEnv("VITE_ORBI_PAGES") === "true" || origin.hostname.endsWith(".pages.dev");
export const canonicalUrlFor = (path: string) => siteUrlFor(pages && !path.endsWith("/") ? path + "/" : path);
