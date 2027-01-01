import { createFotonAssistantResponse } from "../../src/server/fotonAssistant.js";

const MAX_BODY = 4096;
const json = (body: unknown, status = 200, headers: Record<string, string> = {}) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", ...headers } });
const error = (message: string, status: number, headers?: Record<string, string>) => json({ error: message }, status, headers);

export async function onRequest({ request }: { request: Request }): Promise<Response> {
  if (request.method !== "POST") return error("Método no permitido", 405, { Allow: "POST" });
  const origin = request.headers.get("Origin");
  if (origin && origin !== new URL(request.url).origin) return error("Origen no permitido", 403);
  if (request.headers.get("Content-Type")?.split(";")[0].trim().toLowerCase() !== "application/json")
    return error("Se requiere JSON", 415);
  if (Number(request.headers.get("Content-Length")) > MAX_BODY) return error("Consulta demasiado extensa", 413);
  let body: unknown;
  try {
    const reader = request.body?.getReader();
    if (!reader) return error("JSON inválido", 400);
    const buffer = new Uint8Array(MAX_BODY);
    let offset = 0;
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (offset + value.byteLength > MAX_BODY) {
          await reader.cancel().catch(() => {});
          return error("Consulta demasiado extensa", 413);
        }
        buffer.set(value, offset);
        offset += value.byteLength;
      }
    } finally { reader.releaseLock(); }
    body = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(buffer.subarray(0, offset)));
  } catch { return error("JSON inválido", 400); }
  const question = (body as { question?: unknown } | null)?.question;
  if (typeof question !== "string" || !question.trim() || question.length > 500)
    return error("La consulta debe tener entre 1 y 500 caracteres", 400);
  try {
    return json(await createFotonAssistantResponse({ question: question.trim() }, { allowConnectors: false }));
  } catch { return error("Consulta no disponible", 500); }
}
