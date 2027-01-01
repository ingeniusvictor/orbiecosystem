// Pages serves these small, locally owned media assets; a bounded byte-range
// adapter allows seeking and playback in browsers that require 206 responses.
const publicMedia = new Set([
  "/assets/videos/orbi-intro.mp4",
  "/assets/videos/orbi-docs-ia.mp4",
  "/assets/videos/orbi-geo.mp4",
  "/assets/videos/orbi-chatbox-ia-core.mp4",
  "/assets/videos/orbi-media-core-ia.mp4",
  "/assets/divisions/projects/academy-ep007.mp4",
  "/assets/divisions/audio/sleep-005.mp3",
  "/assets/divisions/audio/sleep-006.mp3",
  "/assets/divisions/audio/sleep-009.mp3",
]);
const MAX_MEDIA_BYTES = 4_000_000;
type PagesMediaContext = { request: Request; env: { ASSETS: { fetch(request: Request): Promise<Response> } } };

export async function servePagesMedia({ request, env }: PagesMediaContext): Promise<Response> {
  const path = new URL(request.url).pathname;
  if (!publicMedia.has(path)) return new Response("Not found", { status: 404 });
  if (request.method !== "GET" && request.method !== "HEAD")
    return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });

  const range = request.headers.get("Range");
  const assetHeaders = new Headers(request.headers);
  assetHeaders.delete("Range");
  assetHeaders.delete("If-Range");
  const upstream = await env.ASSETS.fetch(new Request(request, { headers: assetHeaders }));
  if (upstream.status !== 200) return upstream;
  const headers = new Headers(upstream.headers);
  headers.set("Accept-Ranges", "bytes");
  headers.set("X-Content-Type-Options", "nosniff");
  const fullResponse = () => new Response(upstream.body, { status: 200, headers });
  if (request.method === "HEAD" || !range) return fullResponse();

  const ifRange = request.headers.get("If-Range");
  if (ifRange) {
    const etag = headers.get("ETag");
    const modified = headers.get("Last-Modified");
    const sameTag = etag && !etag.startsWith("W/") && ifRange === etag;
    const sameDate = modified && ifRange === modified;
    if (!sameTag && !sameDate) return fullResponse();
  }
  // Ignore unsupported or multiple ranges rather than fabricating multipart bodies.
  const matched = /^bytes=(\d*)-(\d*)$/i.exec(range.trim());
  if (!matched || (!matched[1] && !matched[2])) return fullResponse();
  if (headers.has("Content-Encoding") && headers.get("Content-Encoding") !== "identity") return fullResponse();
  // ASSETS may omit Content-Length (for example in local workerd). Read
  // a strictly bounded stream only for these nine known media files.
  const statedLength = Number(headers.get("Content-Length"));
  if (statedLength > MAX_MEDIA_BYTES || !upstream.body) return fullResponse();
  const buffer = new Uint8Array(MAX_MEDIA_BYTES);
  const reader = upstream.body.getReader();
  let length = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (length + value.byteLength > MAX_MEDIA_BYTES) {
        await reader.cancel();
        return new Response("Media unavailable", { status: 502 });
      }
      buffer.set(value, length);
      length += value.byteLength;
    }
  } finally { reader.releaseLock(); }
  if (!length || (statedLength && statedLength !== length))
    return new Response("Media unavailable", { status: 502 });

  const first = matched[1] ? Number(matched[1]) : Math.max(0, length - Number(matched[2]));
  const last = matched[1] && matched[2] ? Math.min(length - 1, Number(matched[2])) : length - 1;
  if (!Number.isSafeInteger(first) || !Number.isSafeInteger(last) || first < 0 || first >= length || last < first || (!matched[1] && Number(matched[2]) === 0)) {
    headers.set("Content-Range", "bytes */" + length);
    headers.set("Content-Length", "0");
    return new Response(null, { status: 416, headers });
  }
  const body = buffer.slice(first, last + 1);
  headers.set("Content-Range", `bytes ${first}-${last}/${length}`);
  headers.set("Content-Length", String(body.byteLength));
  return new Response(body, { status: 206, headers });
}
