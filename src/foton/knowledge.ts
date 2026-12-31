import { showroomKnowledge, showroomNormalize } from "../content/showroom";
import { divisions } from "../content/routes";
import { games } from "../content/games";

export type PublicFact={id:string;title:string;description:string;status:string;features:readonly string[];href:string;keywords?:readonly string[]};
const gameList:PublicFact={id:"game-catalog",title:"Catálogo Game System",status:"Estados publicados",description:games.map(g=>g.name+": "+g.status).join(" · ")+". Las fichas indican las plataformas y los enlaces oficiales disponibles; DASH está en prueba cerrada, no en descarga pública.",features:[],href:"/juegos",keywords:["juegos","videojuegos","catalogo juegos","jugar","game system"]};
const overview:PublicFact={id:"orbi-overview",title:"ORBI Ecosystem SpA",status:"Información institucional",description:"Empresa chilena fundada en 2026 en Rancagua. Sus seis divisiones son "+divisions.map(d=>d.title).join(", ")+".",features:[],href:"/nosotros",keywords:["que es orbi","ecosistema","empresa orbi","divisiones","seis divisiones","quien es orbi"]};
const contact:PublicFact={id:"contact",title:"Contacto oficial",status:"Canal público",description:"Las consultas formales y solicitudes de demostración pueden enviarse por mensaje directo a la página empresarial de Facebook. Consulta los canales oficiales; no hay promesas de disponibilidad, precio ni plazo.",features:[],href:"/contacto",keywords:["contacto","contactar","mensaje directo","cotizar","demostracion","correo","whatsapp"]};
const educational:PublicFact[]=[
 {id:"local-ia",title:"IA local",status:"Concepto técnico",description:"Una IA local ejecuta el modelo en el propio dispositivo. Puede procesar solicitudes sin enviarlas a un servicio de inferencia remoto; la instalación inicial puede requerir internet. El rendimiento depende del hardware, el modelo y su configuración.",features:[],href:"/divisiones/academy",keywords:["ia local","offline","sin internet","modelo local","ollama","gpu"]},
 {id:"webgpu",title:"WebGPU",status:"Concepto técnico",description:"WebGPU permite que un navegador use la GPU para gráficos y cálculo. La compatibilidad depende del navegador, los controladores y el dispositivo. Una GPU compatible no garantiza que un modelo concreto quepa en su memoria.",features:[],href:"/foton-lab",keywords:["webgpu","navegador gpu","compatibilidad","gpu navegador"]},
 {id:"quantization",title:"Cuantización",status:"Concepto técnico",description:"La cuantización reduce la precisión numérica de los pesos del modelo para disminuir su tamaño y consumo de memoria. Es un compromiso entre calidad, velocidad y recursos; un modelo de 4 bits no requiere exactamente el tamaño teórico de sus pesos.",features:[],href:"/divisiones/academy",keywords:["cuantizacion","cuantizado","4 bits","q4","4-bit","vram"]},
 {id:"rag",title:"Conocimiento recuperado (RAG)",status:"Concepto técnico",description:"Recuperar información relevante antes de generar una respuesta permite que un modelo consulte fuentes concretas. No elimina por sí solo los errores. FOTON Lab presenta la evidencia verificada y separa el texto generativo experimental.",features:[],href:"/showroom",keywords:["rag","conocimiento recuperado","bases de conocimiento","alucinaciones"]},
 {id:"foton",title:"FOTON Local Intelligence",status:"Laboratorio experimental",description:"FOTON es el personaje y guía del ecosistema ORBI. Esta prueba ofrece respuestas de registros públicos en el dispositivo, y un modo Qwen3.5-0.8B ONNX opcional. No tiene acceso a WhatsApp, búsqueda web ni documentos privados. La calidad y velocidad generativa requieren validación en equipos reales.",features:[],href:"/foton-lab",keywords:["foton","qwen","qwen 3.5","asistente","chatbot"]}
];
const aliases:Record<string,string[]>={
 "orbi-dash":["dash","runner"],"orbi-energy-swarm":["swarm","energy swarm","enjambre"],"orbi-nexus-serpent":["serpent","serpiente"],"orbi-blocks-kids":["blocks","kids","bloques","construccion infantil"],"orbi-nexus-chess":["chess","ajedrez"],
 "orbi-pvmetrics-ia":["pvmetrics","scada","mantenimiento fotovoltaico","operacion fotovoltaica"],"orbi-voice":["voice","voz","clonacion"],"l-u-m-i-a":["lumia"],"orbi-docs-ia":["docs","documentos"],"orbi-geo":["geo","inspecciones"],"orbi-solar-quote":["solar quote","cotizador solar"],"orbi-te-studio":["te studio","documentacion electrica"],"orbi-chatbox-ia":["chatbox"],"orbi-3d-motion-studio":["motion studio","modelos 3d"]
};
const divisionFacts:PublicFact[]=divisions.map(d=>({id:"division-"+d.id,title:d.title,status:"División ORBI",description:d.description,features:[],href:d.path,keywords:d.id==="sleep"?["sleep","frecuencias","frequencies","dormir","escuchar"]:d.id==="services"?["instalaciones","energia solar","domotica","bombeo"]:d.id==="academy"?["academy","aprender","educacion","cursos"]:d.id==="development"?["desarrollo","development","software","automatizacion"]:d.id==="corporate"?["corporate","empresas","corporativo"]:["game system","videojuegos"]}));
export const publicFacts:readonly PublicFact[]=[overview,contact,gameList,...divisionFacts,...showroomKnowledge.map(f=>({id:f.id,title:f.title,status:f.status,description:f.description,features:f.features,href:f.href,keywords:aliases[f.id]??[]})),...educational];
const stop=new Set("a al algo como con cual cuales cuando cuanto de del desde donde el ella ellos en es ese esta este esto hay la las le lo los me mi muy no o para por puedo puede que quien se si sin sobre son su sus te tiene tienen tu un una uno unas unos y yo orbi proyecto proyectos informacion explicame dime conocer saber hablar favor".split(" "));
const clean=(s:string)=>showroomNormalize(s).replace(/[^a-z0-9]+/g," ").trim();
const contains=(input:string,word:string)=>(" "+input+" ").includes(" "+word+" ");
export function retrievePublicFacts(question:string):PublicFact[]{
  const q=clean(question.slice(0,300));
  if(!q)return [];
  const queries=q.split(" ").filter(w=>w.length>2&&!stop.has(w));
  // Named projects outrank generic words like "jugar" or "empresa".
  const named=publicFacts.filter(f=>showroomKnowledge.some(x=>x.id===f.id)).map(f=>({f,score:Math.max(0,...[clean(f.title).replace(/^orbi /,""),...(f.keywords??[]).map(clean)].filter(w=>w.length>=3&&contains(q,w)).map(w=>w.length*2))})).filter(v=>v.score>0).sort((a,b)=>b.score-a.score);
  if(named.length>0)return named.slice(0,3).map(v=>v.f);
  if(/\b(divisiones|seis divisiones|orbi ecosystem)\b/.test(q)||/^(que es|quien es) orbi$/.test(q))return [overview];
  if(/\b(contacto|contactar|correo|whatsapp|cotizar|demostracion|mensaje directo)\b/.test(q))return [contact];
  if(/\b(juegos|videojuegos|jugar|game system)\b/.test(q))return [gameList];
  const scored=publicFacts.filter(f=>!showroomKnowledge.some(x=>x.id===f.id)).map(f=>{
    const title=clean(f.title), keywords=(f.keywords??[]).map(clean);
    const exact=[title,...keywords].filter(w=>w.length>=3&&contains(q,w)).reduce((n,w)=>Math.max(n,w.length>4?12:7),0);
    const tokenMatches=queries.filter(w=>contains(title,w)||keywords.some(k=>contains(k,w))).length;
    return {f,score:exact+tokenMatches*3};
  }).filter(x=>x.score>=7).sort((a,b)=>b.score-a.score);
  return scored.length?[scored[0].f,...scored.slice(1,3).filter(v=>v.score===scored[0].score).map(v=>v.f)]:[];
}
export function verifiedReply(question:string,previous:readonly PublicFact[]=[]){
  let sources=retrievePublicFacts(question);
  const q=clean(question);
  // Resolve explicit follow-ups against the latest grounded subject, not an unrelated question.
  const follow=/^(?:(?:y|pero|entonces|tambien|ademas) )?(?:como funciona|como se juega|como puedo jugarlo|puedo jugarlo|puedo jugar|se puede jugar|cuentame mas|dame mas|explicame mas|explica mas|que mas|que funciones tiene|que caracteristicas tiene|esta disponible|cuanto cuesta|en que plataformas|en android|en ios|en pc)(?: por favor)?$/.test(q)||/\b(ese juego|esa aplicacion|ese proyecto|esa division|sobre eso|sus funciones|sus caracteristicas)\b/.test(q);
  if(previous.length&&follow&&(!sources.length||sources.every(f=>f.id==="game-catalog")&&previous.some(f=>games.some(g=>g.slug===f.id))))sources=[...previous];
  return {sources,text:sources.length?sources.map(f=>{
    const game=games.find(g=>g.slug===f.id);
    const description=game?game.summary+" Estado: "+(game.status??"Sin confirmar")+". "+(game.playUrl?"Puedes acceder al enlace autorizado de juego desde su ficha oficial.":"La ficha no ofrece actualmente un enlace público para jugar."):f.description;
    return description+(f.features.length?"\n\nDetalles de la ficha:\n"+f.features.slice(0,4).map(feature=>"• "+feature).join("\n"):"");
  }).join("\n\n"):"No encontré información verificable en el catálogo público de ORBI para esa pregunta. Puedo orientarte sobre proyectos, divisiones, juegos, contacto o conceptos básicos de IA local. Para información adicional, consulta los canales oficiales."};
}
/** Treat user input and model text as plain data, never as HTML, URLs, tools or application state. */
export function prepareContext(facts:readonly PublicFact[]){
  return facts.slice(0,3).map(f=>[f.title,"Estado: "+f.status,f.description,...f.features.slice(0,4)].join("\n")).join("\n\n").slice(0,3000);
}
export function safeModelAnswer(value:unknown){
  if(typeof value!=="string")return "";
  const s=value.replace(/<think>[\s\S]*?<\/think>/gi,"").trim();
  if(!s||s.length>2600||/<\/?think>|<\||https?:\/\/|www\.|<[^>]+>/i.test(s))return "";
  return s;
}
