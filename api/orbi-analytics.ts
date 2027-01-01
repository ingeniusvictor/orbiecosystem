import type { Request, Response } from "express";
export default function handler(_req:Request,res:Response){
  res.setHeader("Cache-Control","no-store");res.setHeader("X-Robots-Tag","noindex");
  return res.status(404).send("No disponible.");
}
