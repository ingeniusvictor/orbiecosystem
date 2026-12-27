// Public-only catalogue. Source records are shared with the original division pages.
import { divisions, type DivisionRoute } from "./routes";
import { developmentProjects, corporateProjects, serviceProjects, academyEditions, creativeEditions, digitalTwin, socialGuide, sleepTracks, type Project, type Edition } from "./divisions";
import { games, gamePath } from "./games";

export type ShowroomMedia = { src:string; alt:string; caption:string };
export type ShowroomEntry = {
  id:string; division:DivisionRoute; title:string; category:string; status:string;
  description:string; features:readonly string[]; media:readonly ShowroomMedia[];
  href:string; linkLabel:string; action?:{label:string;href:string}; clip?:string;
};
const slug=(value:string)=>value.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const footage=(src:string,alt:string,caption:string):ShowroomMedia=>({src,alt,caption});
const presentation=(id:string,title:string)=>footage("/assets/cinema/"+id+".webp","Fotograma de la presentación original de "+title,"Fotograma de presentación · no acredita una versión operativa");
const projectExtras:Record<string,{clip:string;media?:ShowroomMedia}> = {
  "ORBI DOCS IA":{clip:"orbi-docs-ia"},
  "ORBI ChatBox IA":{clip:"orbi-chatbox-ia-core",media:presentation("orbi-chatbox-ia-core","ORBI ChatBox IA")},
  "ORBI GEO":{clip:"orbi-geo",media:presentation("orbi-geo","ORBI GEO")},
};
const project=(p:Project,d:DivisionRoute):ShowroomEntry=>{
  const extra=projectExtras[p.name];
  return {id:slug(p.name),division:d,title:p.name,category:p.category,status:p.status,description:p.description,features:p.features,
    media:p.image?[footage(p.image,p.alt??p.name,p.caption??"Material del proyecto")]:extra?.media?[extra.media]:[],
    href:d.path+"#project-"+p.name.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/-$/,""),linkLabel:"Ver ficha",action:p.action,clip:extra?.clip};
};
const edition=(e:Edition,d:DivisionRoute,index:number,academy=false):ShowroomEntry=>({
  id:slug(e.series+"-"+e.title),division:d,title:e.title,category:e.series,status:"Publicación",description:e.text,
  features:[e.date,e.platform],media:academy&&index===0?[footage("/assets/divisions/projects/academy-ep007.webp","Presentador digital del episodio 007","Fotograma de la publicación · generado con IA")]:[],
  href:d.path+(academy?"#portafolio":d.id==="academy"?"#creatividad":"#portafolio"),linkLabel:"Ver en la división",action:{label:"Publicación original",href:e.url},
  clip:academy&&index===0?"academy-ep007":undefined
});
export const showroomEntries:readonly ShowroomEntry[]=[
  ...developmentProjects.map(p=>project(p,divisions[0])),
  ...[digitalTwin,socialGuide].map((e,i)=>edition(e,divisions[0],i)),
  {id:"orbi-media-core-ia",division:divisions[0],title:"ORBI Media Core IA",category:"Archivo audiovisual",status:"Presentación",description:"Presentación original del archivo audiovisual de ORBI.",features:[],media:[presentation("orbi-media-core-ia","ORBI Media Core IA")],href:divisions[0].path+"#portafolio",linkLabel:"Ver división",clip:"orbi-media-core-ia"},
  ...corporateProjects.map(p=>project(p,divisions[1])),
  ...academyEditions.map((e,i)=>edition(e,divisions[2],i,true)),
  ...creativeEditions.map((e,i)=>edition(e,divisions[2],i)),
  ...serviceProjects.map(p=>project(p,divisions[3])),
  ...sleepTracks.map((t):ShowroomEntry=>({id:"sleep-"+t.id,division:divisions[4],title:t.title,category:"Archivo creativo sonoro",status:"Escucha disponible",description:"Pieza del archivo creativo de Sleep Frequencies. Escucha a tu ritmo, sin promesas médicas.",features:["Duración "+t.duration],media:[footage(t.image,t.alt,t.id==="006"?"Portada original de la colección":"Ilustración conceptual de la colección")],href:divisions[4].path+"#explorar",linkLabel:"Abrir sala de escucha"})),
  ...games.map((g):ShowroomEntry=>({id:g.slug,division:divisions[5],title:g.name,category:g.genre,status:g.status??"En desarrollo",description:g.summary,features:g.features,media:[footage(g.image,g.imageAlt,"Imagen oficial del proyecto"),...g.gallery.map(m=>({...m,caption:m.caption+(g.mediaNote?" · "+g.mediaNote:"")}))],href:gamePath(g),linkLabel:"Ver ficha del juego",action:g.playUrl&&g.slug!=="orbi-blocks-kids"?{label:"Jugar beta",href:g.playUrl}:undefined})),
];
// A clean text representation for a future, explicitly opt-in FOTON retrieval layer.
// Do not include private repos, credentials, speculative claims, or unverified links.
export const showroomKnowledge = showroomEntries.map(e=>({
  id:e.id,division:e.division.title,title:e.title,category:e.category,status:e.status,
  description:e.description,features:e.features,href:e.href
}));
export const showroomNormalize=(value:string)=>value.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
export function findShowroomEntries(division:string,query:string) {
  const words=showroomNormalize(query).split(/\s+/).filter(Boolean);
  return showroomEntries.filter(e=>(division==="all"||e.division.id===division)&&words.every(w=>showroomNormalize([e.title,e.category,e.status,e.description,e.division.title,...e.features].join(" ")).includes(w)));
}
