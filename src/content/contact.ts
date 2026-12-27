// Canales autorizados por Victor para el sitio institucional (27-12-2026).
// No se publican correos privados, datos fiscales ni domicilio particular.
export const channels = {
  facebook: {
    name: "Facebook", account: "Orbi Ecosystem",
    href: "https://www.facebook.com/1291980870660676/",
    message: "https://m.me/1291980870660676",
  },
  instagram: {
    name: "Instagram", account: "@ingenius.victor",
    href: "https://www.instagram.com/ingenius.victor/",
  },
  youtube: {
    name: "YouTube", account: "Ingenius Victor",
    href: "https://www.youtube.com/channel/UCli2eUUupckyGgW3f9WJ2JQ",
  },
} as const;

export const contactTopics = [
  {id:"demo",label:"Demostraciones empresariales",message:"Hola, equipo ORBI. Me gustaría conocer una demostración de sus soluciones empresariales y conversar sobre una necesidad concreta."},
  {id:"development",label:"Software e IA",message:"Hola, equipo ORBI. Me interesa conocer sus desarrollos de software, inteligencia artificial o automatización."},
  {id:"services",label:"Energía e instalaciones",message:"Hola, equipo ORBI. Quisiera consultar por la posibilidad de evaluar una necesidad energética o de automatización."},
  {id:"academy",label:"Academy y aprendizaje",message:"Hola, equipo ORBI. Me interesa conocer sus publicaciones y experiencias de aprendizaje en Academy."},
  {id:"games",label:"Game System y soporte",message:"Hola, equipo ORBI. Quisiera consultar sobre uno de los juegos del ecosistema. Puedo indicar el juego, versión y situación observada."},
  {id:"sleep",label:"Sleep Frequencies",message:"Hola, equipo ORBI. Quisiera consultar sobre la colección creativa Sleep Frequencies."},
  {id:"privacy",label:"Privacidad y derechos",message:"Hola, equipo ORBI. Quisiera contactar por una consulta sobre privacidad o ejercicio de derechos relacionados con datos personales."},
  {id:"other",label:"Colaboraciones y consultas",message:"Hola, equipo ORBI. Me gustaría conversar sobre una idea de colaboración o una consulta general."},
] as const;
