import { games, gamePath } from "../content/games.js";
import { searchWithExa } from "./providers/exaSearchProvider.js";
import { searchNotionKnowledge } from "./providers/notionKnowledgeProvider.js";

export type FotonAssistantMode = "orbi_knowledge" | "web_search" | "notion_knowledge" | "contact" | "fallback";

export interface FotonAssistantRequest {
  question: string;
  context?: {
    pageSection?: string;
    source?: "foton_widget" | "foton_prime" | "unknown";
  };
}

export interface FotonAssistantSource {
  label: string;
  type: "internal" | "notion" | "web" | "fallback";
  status: "active" | "mock" | "planned";
  url?: string;
}

export interface FotonAssistantResponse {
  mode: FotonAssistantMode;
  answer: string;
  confidence: "high" | "medium" | "low";
  status: "answered" | "mocked" | "needs_connector";
  suggestedActions: Array<{
    label: string;
    href: string;
  }>;
  sources: FotonAssistantSource[];
}

const normalizedIncludes = (value: string, terms: string[]) => terms.some((term) => value.includes(term));

function normalizeQuestion(question: string) {
  return question
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function classifyIntent(question: string): FotonAssistantMode {
  const q = normalizeQuestion(question);

  if (!q || q.length < 3) {
    return "fallback";
  }

  if (normalizedIncludes(q, ["contact", "correo", "email", "cotizar", "diagnostico", "asesoria", "hablar", "reunion", "llamar"])) {
    return "contact";
  }

  if (normalizedIncludes(q, ["notion", "documento interno", "base de conocimiento", "wiki", "mcp", "talent academy", "dossier interno"])) {
    return "notion_knowledge";
  }

  const explicitWebSearch = normalizedIncludes(q, [
    "busca en internet",
    "buscar en internet",
    "busca en google",
    "buscar en google",
    "busca con exa",
    "buscar con exa",
    "busqueda web",
    "web search",
    "noticia actual",
    "noticias actuales",
    "noticias nuevas",
    "que paso hoy",
    "precio actual",
    "ultimas noticias",
    "ultimas novedades",
    "tendencias actuales",
  ]);

  if (explicitWebSearch) {
    return "web_search";
  }

  if (normalizedIncludes(q, [
    "orbi",
    "foton",
    "division",
    "servicio",
    "corporate",
    "development",
    "academy",
    "solar",
    "domotica",
    "sleep",
    "game",
    "chess",
    "ajedrez",
    "juego",
    "jugar",
    "radar",
    "ia",
    "automatizacion",
    "automacion",
    "web",
    "pagina",
    "landing",
    "app",
    "software",
    "dashboard",
    "empresa",
  ])) {
    return "orbi_knowledge";
  }

  if (normalizedIncludes(q, ["noticia", "actual", "hoy", "ultima", "ultimas", "precio", "tendencia", "buscar", "google", "internet", "exa", "mercado"])) {
    return "web_search";
  }

  return "fallback";
}

function answerFromOrbiKnowledge(question: string): FotonAssistantResponse {
  const q = normalizeQuestion(question);

  let answer =
    "ORBI Ecosystem es un ecosistema tecnológico creado desde Chile para convertir ideas, necesidades y procesos reales en soluciones digitales, contenido técnico, automatización, inteligencia artificial, educación, energía solar, domótica, bienestar digital y experiencias interactivas.";

  const chess = games.find(g => g.slug === "orbi-nexus-chess");
  if (chess && /\b(?:chess|ajedrez)\b/.test(q)) {
    return {
      mode: "orbi_knowledge", status: "answered", confidence: "high",
      answer: chess.summary + " Estado: " + chess.status + ". " + chess.features.join(" · ") + ". Puedes jugar en la beta web; la experiencia continúa evolucionando.",
      suggestedActions: [{label:"Ver ficha de Nexus Chess", href:gamePath(chess)}, ...(chess.playUrl ? [{label:"Jugar Nexus Chess", href:chess.playUrl}] : [])],
      sources:[{label:"Catálogo oficial ORBI Game System", type:"internal", status:"active", url:gamePath(chess)}],
    };
  }
  if (normalizedIncludes(q, ["divisiones","division"])) {
    answer="ORBI cuenta con seis divisiones: Development System, Corporate System, Academy, Instalaciones y Servicios (solar y automatización), Sleep Frequencies y Game System. Radar IA es una línea editorial transversal.";
  } else if (normalizedIncludes(q, ["automatizacion web", "automatizacion de procesos", "automacion web", "automatizar un web", "automatizar una web", "automatizar pagina", "flujo", "workflow", "webhook", "proceso manual"])) {
    answer =
      "Sí. ORBI puede ayudarte a automatizar una web convirtiéndola en una herramienta operativa, no solo en una vitrina.\n\nPodemos trabajar automatizaciones como:\n\n1. Formularios inteligentes para captar solicitudes, clientes o incidencias.\n2. Respuestas automáticas por correo o mensajes internos.\n3. Registro de datos en Google Sheets, Notion, base de datos o panel interno.\n4. Dashboards para revisar estados, contactos, tareas o métricas.\n5. Webhooks y APIs para conectar la web con otras herramientas.\n6. Asistentes IA para orientar visitantes, responder preguntas frecuentes o filtrar oportunidades.\n7. Flujos de seguimiento para ventas, soporte, reservas, postulaciones o procesos técnicos.\n\nEl primer paso recomendado es definir qué proceso manual quieres reemplazar: captar datos, responder consultas, generar reportes, ordenar solicitudes o conectar sistemas. Desde ahí ORBI puede proponer una versión MVP rápida y escalable.";
  } else if (normalizedIncludes(q, ["corporate", "empresa", "empresas", "corporativo"])) {
    answer =
      "ORBI Corporate System reúne soluciones para empresas: asistentes, reportabilidad, documentos, inspecciones, mantenimiento, productividad, trazabilidad y herramientas internas para equipos técnicos u operativos.";
  } else if (normalizedIncludes(q, ["development", "desarrollo", "web", "app", "software", "agente"])) {
    answer =
      "ORBI Development System es la fábrica tecnológica del ecosistema: desarrolla webs, plataformas, MVPs, agentes IA, automatizaciones, conectores, dashboards y sistemas internos. También puede crear landings, paneles internos y flujos conectados por APIs o webhooks.";
  } else if (normalizedIncludes(q, ["academy", "educacion", "aprender", "curso", "solar academy"])) {
    answer =
      "ORBI Academy transforma conocimiento técnico en contenido claro, visual y práctico. Incluye rutas educativas como Solar Academy, microcontenidos y explicaciones desde cero para aprender tecnología, energía e IA.";
  } else if (normalizedIncludes(q, ["solar", "fotovoltaico", "panel", "bombeo", "energia"])) {
    answer =
      "ORBI Servicios Fotovoltaicos se orienta a soluciones solares para hogares, parcelas, bombeo rural, sistemas híbridos, off-grid, asesoría técnica e instalación aplicada en terreno.";
  } else if (normalizedIncludes(q, ["domotica", "automatizacion", "alexa", "hogar", "smart"])) {
    answer =
      "ORBI Automatización Inteligente busca llevar domótica simple y útil al hogar: iluminación smart, control por voz, rutinas, escenas, configuración y soporte cercano.";
  } else if (normalizedIncludes(q, ["sleep", "frecuencia", "dormir", "descanso", "bienestar"])) {
    answer =
      "ORBI Sleep Frequencies es la línea de bienestar digital de ORBI. Crea ambientes sonoros, frecuencias y experiencias audiovisuales gratuitas para acompañar momentos de calma; no son tratamientos médicos.";
  } else if (normalizedIncludes(q, ["game", "juego", "videojuego", "gamificacion"])) {
    answer =
      "ORBI Game System es la división creativa para videojuegos, mundos interactivos, narrativa, personajes ORBI, experiencias lúdicas y aprendizaje gamificado. Catálogo: " + games.map(g=>g.name+" ("+g.status+")").join(" · ") + ".";
  } else if (normalizedIncludes(q, ["radar", "noticias", "tecnologia", "tendencias"])) {
    answer =
      "ORBI Radar IA & Tecnología es el frente informativo del ecosistema: investiga, filtra y explica avances de IA, tecnología y oportunidades para convertir ruido informativo en conocimiento útil.";
  } else if (normalizedIncludes(q, ["foton", "chatbot", "asistente"])) {
    answer =
      "FOTON es el compañero holográfico de ORBI. En esta fase combina guía contextual, respuestas controladas y una arquitectura preparada para conectarse luego a Notion, Exa, MCP, IA local o APIs externas.";
  }

  return {
    mode: "orbi_knowledge",
    answer,
    confidence: "high",
    status: "answered",
    suggestedActions: [
      { label: "Ver capacidades ORBI", href: "#orbi-capacidades" },
      { label: "Ver Development System", href: "#orbi-presentation-development" },
    ],
    sources: [
      {
        label: "ORBI website knowledge base",
        type: "internal",
        status: "active",
      },
    ],
  };
}

function answerFromContactMode(): FotonAssistantResponse {
  return {
    mode: "contact",
    answer:
      "Para conversar con ORBI Ecosystem puedes enviar un mensaje directo desde la página de contacto indicando tu idea, proceso, necesidad técnica o tipo de solución que buscas. FOTON puede orientar el primer diagnóstico y derivar a contacto directo.",
    confidence: "high",
    status: "answered",
    suggestedActions: [
      {
        label: "Contactar por mensaje directo",
        href: "/contacto",
      },
    ],
    sources: [
      {
        label: "ORBI contact configuration",
        type: "internal",
        status: "active",
      },
    ],
  };
}

async function answerFromNotion(question: string): Promise<FotonAssistantResponse> {
  const providerResponse = await searchNotionKnowledge(question);

  return {
    mode: "notion_knowledge",
    answer: providerResponse.answer,
    confidence: providerResponse.connected ? "medium" : "low",
    status: providerResponse.connected ? "answered" : "needs_connector",
    suggestedActions: [
      { label: "Ver dossiers actuales", href: "#orbi-presentaciones" },
      { label: "Ver roadmap", href: "#roadmap" },
    ],
    sources: providerResponse.sources,
  };
}

async function answerFromWebSearch(question: string): Promise<FotonAssistantResponse> {
  const providerResponse = await searchWithExa(question);

  return {
    mode: "web_search",
    answer: providerResponse.answer,
    confidence: providerResponse.connected ? "medium" : "low",
    status: providerResponse.connected ? "answered" : "needs_connector",
    suggestedActions: [
      { label: "Ver Radar IA", href: "#orbi-presentation-radar" },
      { label: "Ver videos ORBI", href: "#orbi-en-video" },
    ],
    sources: providerResponse.sources,
  };
}

function answerFromFallback(question: string): FotonAssistantResponse {
  return {
    mode: "fallback",
    answer:
      question.trim().length > 0
        ? "FOTON todavía está en modo controlado. Puedo responder mejor preguntas sobre ORBI, sus divisiones, servicios, automatización, desarrollo web, contacto, capacidades, dossiers o roadmap. Para preguntas externas, necesitaremos activar el conector web o una IA conectada."
        : "Escribe una pregunta sobre ORBI, sus divisiones, servicios, capacidades o contacto para que FOTON pueda orientarte.",
    confidence: "low",
    status: "answered",
    suggestedActions: [
      { label: "Ver ecosistema", href: "#ecosystem-season-one" },
      { label: "Ver capacidades", href: "#orbi-capacidades" },
    ],
    sources: [
      {
        label: "FOTON fallback policy",
        type: "fallback",
        status: "active",
      },
    ],
  };
}

export async function createFotonAssistantResponse(request: FotonAssistantRequest, options={allowConnectors:true}): Promise<FotonAssistantResponse> {
  const question = request.question ?? "";
  const mode = classifyIntent(question);

  if (!options.allowConnectors && (mode === "web_search" || mode === "notion_knowledge")) return {mode,answer:"La integración externa no está habilitada en esta vista previa. Puedo responder consultas sobre ORBI y orientar al contacto oficial.",confidence:"low",status:"needs_connector",suggestedActions:[{label:"Explorar divisiones",href:"/#divisiones"},{label:"Contacto",href:"/contacto"}],sources:[]};
  switch (mode) {
    case "orbi_knowledge":
      return answerFromOrbiKnowledge(question);
    case "contact":
      return answerFromContactMode();
    case "notion_knowledge":
      return answerFromNotion(question);
    case "web_search":
      return answerFromWebSearch(question);
    default:
      return answerFromFallback(question);
  }
}
