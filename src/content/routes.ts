import { games, gamePath } from "./games";
import { PVMETRICS_PATH, SITE_NAME } from "./site";

export const divisions = [
  { id: "development", path: "/divisiones/desarrollo", title: "Development System", summary: "Software, APIs y automatización inteligente.", description: "Diseñamos aplicaciones, agentes de inteligencia artificial, integraciones y prototipos orientados a problemas reales. La división conecta las ideas con herramientas digitales y flujos de trabajo concretos.", accent: "violet" },
  { id: "corporate", path: "/divisiones/empresas", title: "Corporate System", summary: "Tecnología aplicada al trabajo y las operaciones.", description: "ORBI reúne iniciativas de mantenimiento, inspección, documentación y reportabilidad. La inteligencia artificial recomienda y la persona responsable decide.", accent: "emerald" },
  { id: "academy", path: "/divisiones/academy", title: "Academy", summary: "Aprendizaje práctico de tecnología y energía.", description: "ORBI Academy transforma conocimiento técnico en explicaciones, microcontenidos y material educativo sobre energía solar, inteligencia artificial y tecnología.", accent: "cyan" },
  { id: "services", path: "/divisiones/instalaciones", title: "Instalaciones y Servicios", summary: "Energía solar y automatización del hogar.", description: "Esta división explora soluciones fotovoltaicas, sistemas aislados, bombeo solar y automatización inteligente. Su enfoque es conectar las necesidades energéticas y tecnológicas con soluciones concretas.", accent: "amber" },
  { id: "sleep", path: "/divisiones/sleep", title: "Sleep Frequencies", summary: "Experiencias sonoras para momentos de calma.", description: "Una propuesta creativa de sonidos y ambientes audiovisuales para acompañar el descanso, la relajación y la desconexión. No sustituye tratamientos médicos.", accent: "blue" },
  { id: "games", path: "/juegos", title: "Game System", summary: "Videojuegos y mundos del universo ORBI.", description: "La división de videojuegos reúne aventuras, estrategia, construcción y aprendizaje bajo la identidad energética de ORBI.", accent: "rose" },
] as const;
export type DivisionRoute = typeof divisions[number];

type PublicRoute = { path: string; title: string; description: string; index?: boolean };
export const routes: readonly PublicRoute[] = [
  { path: "/", title: SITE_NAME, description: "Empresa chilena que desarrolla software, inteligencia artificial, energía solar y videojuegos desde Rancagua." },
  ...divisions.map(d => ({ path: d.path, title: "ORBI " + d.title, description: d.summary + " " + d.description })),
  ...games.map(g => ({ path: gamePath(g), title: g.name, description: g.description[0] })),
  { path: "/nosotros", title: "Nosotros", description: "Conoce ORBI Ecosystem SpA, empresa chilena fundada en 2026." },
  { path: "/contacto", title: "Contacto", description: "ORBI Ecosystem SpA, Rancagua, Chile.", index: false },
  { path: "/privacidad", title: "Privacidad", description: "Información de privacidad del sitio corporativo y sus videojuegos.", index: false },
  { path: "/terminos", title: "Términos de uso", description: "Información sobre el uso del sitio y sus contenidos.", index: false },
  { path: "/climate-recovery", title: "ORBI PVMetrics IA | Climate Recovery Intelligence", description: "Climate Recovery Edition." },
  { path: "/climate-recovery/en", title: "ORBI PVMetrics IA | Climate Recovery Intelligence", description: "Climate Recovery Edition." },
  { path: PVMETRICS_PATH, title: "ORBI PVMetrics IA | Technical Product Profile", description: "Ficha técnica pública de ORBI PVMetrics IA." },
];
export const notFoundRoute: PublicRoute = { path: "/404", title: "Página no encontrada", description: "Explora las divisiones y videojuegos de ORBI Ecosystem.", index: false };
export const normalizePath = (path: string) => (path.replace(/\/+$/, "") || "/").toLowerCase();
export const getRoute = (path: string) => routes.find(route => route.path === normalizePath(path)) ?? notFoundRoute;
