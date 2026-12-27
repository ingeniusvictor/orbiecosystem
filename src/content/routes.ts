import { games, gamePath } from "./games";
import { PVMETRICS_PATH, SITE_NAME } from "./site";

export const divisions = [
  { id: "development", path: "/divisiones/desarrollo", title: "Development System", summary: "Software, APIs y automatización inteligente.", description: "Conoce los laboratorios de ORBI Voice, L.U.M.I.A., Motion Studio y herramientas de ingeniería de agentes.", accent: "violet" },
  { id: "corporate", path: "/divisiones/empresas", title: "Corporate System", summary: "Tecnología aplicada al trabajo y las operaciones.", description: "Explora PVMetrics IA, Comander, DOCS IA y prototipos para organizar operaciones, documentación e inspecciones.", accent: "emerald" },
  { id: "academy", path: "/divisiones/academy", title: "Academy", summary: "Aprendizaje práctico de tecnología y energía.", description: "Experimentos de ORBI AI LAB, resultados de pruebas de modelos locales y publicaciones de Cultura Anime.", accent: "cyan" },
  { id: "services", path: "/divisiones/instalaciones", title: "Instalaciones y Servicios", summary: "Energía solar y automatización del hogar.", description: "Herramientas preliminares ORBI Solar Quote y TE Studio para evaluación fotovoltaica y documentación eléctrica.", accent: "amber" },
  { id: "sleep", path: "/divisiones/sleep", title: "Sleep Frequencies", summary: "Experiencias sonoras para momentos de calma.", description: "Escucha muestras de composiciones de nuestro archivo creativo de Sleep Frequencies. Sin reproducción automática ni promesas médicas.", accent: "blue" },
  { id: "games", path: "/juegos", title: "Game System", summary: "Videojuegos y mundos del universo ORBI.", description: "La división de videojuegos reúne aventuras, estrategia, construcción y aprendizaje bajo la identidad energética de ORBI.", accent: "rose" },
] as const;
export type DivisionRoute = typeof divisions[number];

type PublicRoute = { path: string; title: string; description: string; index?: boolean };
export const routes: readonly PublicRoute[] = [
  { path: "/", title: SITE_NAME, description: "Empresa chilena que desarrolla software, inteligencia artificial, energía solar y videojuegos desde Rancagua." },
  ...divisions.map(d => ({ path: d.path, title: "ORBI " + d.title, description: d.summary + " " + d.description })),
  ...games.map(g => ({ path: gamePath(g), title: g.name, description: g.summary })),
  { path: "/foton-lab", title: "FOTON Local Intelligence", description: "Laboratorio experimental de asistencia local de ORBI Ecosystem; consulta proyectos públicos y prueba Qwen de forma opcional.", index: false },
  { path: "/showroom", title: "Digital Showroom", description: "Explora los proyectos, juegos, publicaciones y creaciones de las seis divisiones de ORBI Ecosystem." },
  { path: "/nosotros", title: "Nosotros", description: "Conoce ORBI Ecosystem SpA, empresa chilena fundada en 2026." },
  { path: "/contacto", title: "Contacto", description: "Contacto institucional de ORBI Ecosystem SpA. Solicitudes, demostraciones y canales oficiales en Rancagua, Chile.", index: false },
  { path: "/privacidad", title: "Privacidad", description: "Información de privacidad del sitio, demos, cada juego, protección infantil y solicitudes de datos personales.", index: false },
  { path: "/terminos", title: "Términos de uso", description: "Condiciones de uso del sitio corporativo, demostraciones, juegos, propiedad intelectual y contacto.", index: false },
  { path: "/climate-recovery", title: "ORBI PVMetrics IA | Climate Recovery Intelligence", description: "Climate Recovery Edition." },
  { path: "/climate-recovery/en", title: "ORBI PVMetrics IA | Climate Recovery Intelligence", description: "Climate Recovery Edition." },
  { path: PVMETRICS_PATH, title: "ORBI PVMetrics IA | Technical Product Profile", description: "Ficha técnica pública de ORBI PVMetrics IA." },
];
export const notFoundRoute: PublicRoute = { path: "/404", title: "Página no encontrada", description: "Explora las divisiones y videojuegos de ORBI Ecosystem.", index: false };
export { normalizePath } from "../routeEntry";
import { normalizePath } from "../routeEntry";
export const getRoute = (path: string) => routes.find(route => route.path === normalizePath(path)) ?? notFoundRoute;
