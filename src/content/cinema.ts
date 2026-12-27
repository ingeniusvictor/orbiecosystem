import { divisions, type DivisionRoute } from "./routes";

export type CinemaEntry = {
  division: DivisionRoute;
  title: string;
  media: string;
  alt: string;
  note: string;
  description: string;
  href: string;
  action: string;
  clip?: string;
};
export const cinemaEntries: readonly CinemaEntry[] = [
  {division:divisions[0],title:"ORBI 3D Motion Studio",media:"/assets/divisions/projects/motion.webp",alt:"Interfaz real del prototipo Motion Studio con visor de modelos 3D",note:"Captura de la beta de Motion Studio · visor sin modelo cargado",description:"Nuestro laboratorio de inspección de modelos y animaciones 3D. Una herramienta local en evolución.",href:"/divisiones/desarrollo#project-orbi-3d-motion-studio",action:"Explorar Motion Studio"},
  {division:divisions[1],title:"ORBI DOCS IA",media:"/assets/divisions/projects/docs.webp",alt:"Captura del espacio de trabajo de la demo ORBI DOCS IA",note:"Captura de la demo incluida en el sitio · datos de ejemplo",description:"Un espacio de trabajo documental en desarrollo: la interfaz de su demostración y la presentación original del proyecto.",href:"/divisiones/empresas#project-orbi-docs-ia",action:"Explorar DOCS IA",clip:"orbi-docs-ia"},
  {division:divisions[2],title:"ORBI AI LAB 007",media:"/assets/divisions/projects/academy-ep007.webp",alt:"Presentador digital generado con IA en el episodio 007",note:"Fotograma del extracto audiovisual · generado con IA",description:"IA para explicar la IA. Nuestro presentador digital acompaña una prueba práctica de modelos locales.",href:"/divisiones/academy#portafolio",action:"Explorar Academy",clip:"academy-ep007"},
  {division:divisions[3],title:"ORBI Solar Quote",media:"/assets/divisions/projects/solar.webp",alt:"Captura de ORBI Solar Quote",note:"Demostración de la interfaz; sin cotización real",description:"Prototipo para comparar escenarios fotovoltaicos preliminares con supuestos visibles y revisión profesional.",href:"/divisiones/instalaciones#project-orbi-solar-quote",action:"Explorar Solar Quote"},
  {division:divisions[4],title:"Inner Vision Drift · 852 Hz",media:"/assets/divisions/projects/sleep-006.webp",alt:"Portada original ORBI Sleep Frequencies 006 — 852 Hz Inner Vision Drift",note:"Portada original de la colección Sleep Frequencies",description:"Una pausa en el universo ORBI. Explora los paisajes sonoros del archivo creativo y elige cuándo escuchar.",href:"/divisiones/sleep#explorar",action:"Abrir sala de escucha"},
  {division:divisions[5],title:"ORBI DASH",media:"/assets/games/gallery/dash-play3.webp",alt:"FOTON recorriendo la pista solar durante una partida",note:"Captura de la demo V25 · no de la prueba cerrada Android",description:"Recorre las pistas del multiverso energético y conoce los cuatro mundos principales de Game System.",href:"/juegos/orbi-dash",action:"Conocer ORBI DASH"},
];
export const cinemaScreenings = {
  development:[{id:"orbi-media-core-ia",title:"ORBI Media Core IA",description:"Presentación original del archivo audiovisual de ORBI.",poster:"/assets/cinema/orbi-media-core-ia.webp"}],
  corporate:[
    {id:"orbi-docs-ia",title:"ORBI DOCS IA",description:"Presentación del espacio de trabajo documental.",poster:"/assets/cinema/orbi-docs-ia.webp"},
    {id:"orbi-geo",title:"ORBI GEO",description:"Presentación conceptual de inspección y registro en terreno.",poster:"/assets/cinema/orbi-geo.webp"},
    {id:"orbi-chatbox-ia-core",title:"ORBI ChatBox IA",description:"Material de presentación del asistente; integraciones futuras.",poster:"/assets/cinema/orbi-chatbox-ia-core.webp"},
  ],
} as const;
