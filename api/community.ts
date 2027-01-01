import type { Request, Response } from "express";
export default function handler(_req:Request,res:Response){
  res.setHeader("Cache-Control","no-store");res.setHeader("X-Robots-Tag","noindex");
  return res.status(503).send("Comunidad no disponible en este entorno de revisión. Usa la vista de Cloudflare.");
}
