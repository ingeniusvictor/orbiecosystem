import {createFotonAssistantResponse} from "../src/server/fotonAssistant.js";
import type {IncomingMessage,ServerResponse} from "node:http";
type Request = IncomingMessage & {body?:unknown};
type Response = ServerResponse & {status:(code:number)=>Response;json:(body:unknown)=>void};
export default async function handler(req:Request,res:Response){
 res.setHeader("Cache-Control","no-store");
 if(req.method!=="POST"){res.setHeader("Allow","POST");return res.status(405).json({error:"Método no permitido"});}
 if(req.headers.origin){try{if(new URL(req.headers.origin).host!==req.headers.host)return res.status(403).json({error:"Origen no permitido"});}catch{return res.status(403).json({error:"Origen no válido"});}}
 if(!String(req.headers["content-type"]||"").startsWith("application/json"))return res.status(415).json({error:"Se requiere JSON"});
 let body=req.body;
 if(typeof body==="string"){try{body=JSON.parse(body);}catch{return res.status(400).json({error:"JSON inválido"});}}
 const question=(body as {question?:unknown}|null)?.question;
 if(typeof question!=="string"||!question.trim()||question.length>500)return res.status(400).json({error:"La consulta debe tener entre 1 y 500 caracteres"});
 try{return res.status(200).json(await createFotonAssistantResponse({question:question.trim()},{allowConnectors:false}));}catch{return res.status(500).json({error:"Consulta no disponible"});}
}
