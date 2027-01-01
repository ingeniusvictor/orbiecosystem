// Preview remains read-only unless a separate database is expressly provisioned.
import type { Request, Response } from "express";
export default function handler(_req:Request,res:Response){
  res.setHeader("Cache-Control","no-store");
  return res.status(503).json({error:"Estadísticas no disponibles en este entorno de revisión"});
}
