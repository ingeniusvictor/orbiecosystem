// Registro editorial de Fase 4. Las fuentes y los límites están en docs/qa/fase4/PRODUCT_SOURCES.md.
export type DivisionId = "development" | "corporate" | "academy" | "services" | "sleep";
export type Project = {
  name: string; category: string; status: "En desarrollo" | "Concepto" | "Beta" | "Disponible";
  description: string; features: readonly string[];
  source?: string; action?: { label: string; href: string };
  image?: string; alt?: string; caption?: string;
};
export type Edition = { title: string; series: string; text: string; url: string; platform: string; date: string };
export const divisionEditorial = {
  development: {
    headline: "Ideas que se convierten en tecnología.",
    lead: "Investigamos qué puede hacer la inteligencia artificial cuando se combina con ingeniería, ejecución local y una experiencia de usuario propia. Desde la voz hasta los agentes y las herramientas de creación, cada laboratorio busca convertir una hipótesis en una prueba reproducible.",
    sectionTitle: "Ingeniería en movimiento",
    sectionLead: "Proyectos que nacen de pruebas, desarrollo de software y nuevas formas de interacción.",
    principles: [
      ["IA local", "Experimentamos con modelos ejecutados en equipos personales, evaluando rendimiento y calidad antes de escalar."],
      ["Interacción natural", "Voz, visión y movimiento digital para explorar formas más intuitivas de conversar con la tecnología."],
      ["Desarrollo verificable", "Separar la evidencia del laboratorio, las funciones previstas y la decisión de desplegar una solución."]
    ],
    related: ["academy","corporate","games"]
  },
  corporate: {
    headline: "Del dato a la decisión.",
    lead: "Desarrollamos herramientas para organizar evidencia, documentación y operaciones. Nuestra experiencia técnica orienta el diseño de soluciones para mantenimiento fotovoltaico, inspección y gestión: la inteligencia artificial propone; la persona responsable decide.",
    sectionTitle: "Tecnología para operaciones reales",
    sectionLead: "Un portafolio de desarrollos y demostraciones que conectan terreno, oficina y análisis.",
    principles: [
      ["Evidencia primero", "Distinguir hechos, hipótesis y datos faltantes para orientar una revisión técnica."],
      ["Trabajo trazable", "Integrar registros, documentos y seguimiento en flujos que puedan revisarse."],
      ["Control humano", "Las recomendaciones no sustituyen la decisión profesional ni autorizan operar equipos."]
    ],
    related: ["development","services","academy"]
  },
  academy: {
    headline: "Aprende haciendo.",
    lead: "El conocimiento se vuelve útil cuando se puede poner a prueba. ORBI Academy reúne nuestras experiencias de divulgación, experimentos con IA local y creación audiovisual, explicados de manera práctica y con las limitaciones a la vista.",
    sectionTitle: "Laboratorio abierto",
    sectionLead: "Contenido publicado de ORBI AI LAB: aprende con experimentos propios, no con promesas.",
    principles: [
      ["Entender", "Identificar qué se quiere medir y por qué antes de ejecutar una prueba."],
      ["Probar", "Experimentar con herramientas y recursos que están al alcance del usuario."],
      ["Compartir", "Documentar resultados, errores y condiciones para que otros puedan aprender."]
    ],
    related: ["development","corporate","games"]
  },
  services: {
    headline: "Energía que conecta con tu realidad.",
    lead: "Exploramos soluciones para necesidades energéticas y automatización en hogares y entornos técnicos. La división combina conocimiento fotovoltaico y desarrollo de herramientas para preparar evaluaciones y diseños preliminares.",
    sectionTitle: "Herramientas de diseño y evaluación",
    sectionLead: "Proyectos en los que trabajamos para estructurar una conversación técnica desde los primeros antecedentes.",
    principles: [
      ["Entender la necesidad", "Revisar consumos, entorno, restricciones y objetivos antes de sugerir alternativas."],
      ["Comparar escenarios", "Evaluar opciones conectadas a red, aisladas e híbridas con supuestos identificables."],
      ["Validar en terreno", "Una propuesta preliminar necesita revisión profesional, visita técnica y diseño de detalle."]
    ],
    related: ["corporate","development","academy"]
  },
  sleep: {
    headline: "Un espacio para desconectar.",
    lead: "ORBI Sleep Frequencies nació de la búsqueda creativa de momentos de calma en un mundo cada vez más conectado. Combinamos paisajes sonoros y arte cósmico para acompañar una pausa personal, la lectura o el final del día.",
    sectionTitle: "Colección sonora ORBI",
    sectionLead: "Escucha fragmentos de composiciones recuperadas de nuestro archivo creativo. Tú eliges cuándo comenzar y detener cada muestra.",
    principles: [
      ["Paisajes sonoros", "Texturas ambientales, música suave y una estética espacial que forman parte de nuestro universo creativo."],
      ["Tú eliges", "Sin reproducción automática; usa un volumen que te resulte cómodo."],
      ["Bienestar creativo", "Una experiencia de escucha, no un tratamiento ni una promesa de resultados clínicos."]
    ],
    related: ["academy","development","games"]
  }
} as const;

const repo = (name: string) => "https://github.com/ingeniusvictor/" + name;
export const developmentProjects: readonly Project[] = [
  { name:"ORBI Voice", category:"Voz local · Android",status:"En desarrollo",
    description:"Prototipo Android con grabación de referencia, transcripción editable, síntesis, clonación autorizada y exportación WAV. La investigación para computador se desarrolla en ORBI Voice Studio IA.",
    features:["Procesamiento en dispositivo","Control de velocidad","Investigación y desarrollo; sin oferta comercial"],source:repo("orbi-omnivoice-android") },
  { name:"L.U.M.I.A.",category:"Asistente · Interacción digital",status:"En desarrollo",
    description:"Investigamos asistentes conversacionales y una identidad visual animada. El laboratorio de movimiento conserva la arquitectura del proyecto y explora expresiones, cabeza animada y sincronización de voz; el cuerpo completo es una línea de evolución.",
    features:["Conversación y voz","Motion Lab","Investigación de IA local"],source:repo("lumia-motion-lab") },
  { name:"ORBI Agent Engineering Kit",category:"Ingeniería de agentes",status:"En desarrollo",
    description:"Capa de herramientas de ingeniería propia, con verificaciones, revisión de seguridad, gestión de contexto y procedimientos reutilizables. La versión 0.3.0 documenta validación por repositorio en cinco proyectos, sin habilitar autonomía privilegiada.",
    features:["Validación determinística","Revisión de seguridad","Adaptación selectiva de habilidades"],source:repo("orbi-agent-kit") },
  { name:"ORBI Edge Mesh",category:"Infraestructura · IA distribuida",status:"Concepto",
    description:"Proyecto de investigación para reutilizar dispositivos Android como nodos de IA local. Su primera meta es certificar un nodo reproducible antes de intentar coordinación entre equipos.",
    features:["Local-first","Reutilización de hardware","Medición antes de escalar"],source:repo("orbi-edge-mesh") },
  { name:"ORBI 3D Motion Studio",category:"Creación · Movimiento 3D",status:"En desarrollo",
    description:"Visualizador e inspector local de modelos 3D, iniciado para inspeccionar modelos y animaciones. La integración de clips compatibles pertenece a su evolución; no se presenta como sistema de rigging terminado.",
    features:["Modelos 3D","Inspección de animaciones","Flujo local"],source:repo("orbi-3d-motion-studio"),image:"/assets/divisions/projects/motion.webp",alt:"Interfaz real del prototipo Motion Studio con visor de modelos 3D",caption:"Captura de la beta de Motion Studio · visor sin modelo cargado" },
  { name:"ORBI Creative Studio",category:"Creación audiovisual",status:"Concepto",
    description:"Adaptación de un proyecto de código abierto para explorar una estación de creación audiovisual asistida. Su documentación inicial separa la base de referencia de las futuras capas propias de imagen, video, cine y voz.",
    features:["Laboratorio de creación","Orquestación prevista","Evaluación local y nube"],source:repo("orbi-creative-studio") },
];
export const digitalTwin: Edition = { title:"ORBI Digital Twin",series:"Experimento audiovisual",text:"La creación del gemelo digital de nuestro presentador incluyó pruebas de identidad facial, movimiento, expresión y sincronización labial. El video publicado es generado con IA, no una grabación convencional.",url:"https://www.instagram.com/reel/DgtGCKJtYop/",platform:"Instagram",date:"8 dic 2026" };
export const corporateProjects: readonly Project[] = [
  {name:"ORBI PVMetrics IA",category:"Operación y mantenimiento fotovoltaico",status:"En desarrollo",
    description:"Demostración de análisis operacional local con un copiloto de incidentes que separa evidencias, hipótesis, conflictos e información faltante. La edición de demostración utiliza cuatro escenarios sintéticos y revisión humana. No se conecta a SCADA ni controla equipos.",
    features:["Análisis de escenarios sintéticos","Revisión de evidencia","Recomendaciones no operativas"],source:repo("orbi-pvmetrics-build-week"),action:{label:"Ver ficha técnica",href:"/projects/orbi-pvmetrics"},image:"/assets/divisions/projects/pvmetrics.webp",alt:"Interfaz real de la demostración local de PVMetrics con datos sintéticos",caption:"Captura de la demo local · datos sintéticos"},
  {name:"ORBI Comander IA",category:"Gestión operacional · O&M",status:"En desarrollo",
    description:"Plataforma de comando operacional desarrollada para explorar planificación de cuadrillas, órdenes de trabajo, permisos, inventario y reportabilidad. Su repositorio documenta un modo demostración y validación de datos; no acredita despliegue en plantas de clientes.",
    features:["Órdenes de trabajo","Permisos y documentación","Analítica de demostración"],source:repo("orbi-comander-ia")},
  {name:"ORBI DOCS IA",category:"Productividad documental",status:"En desarrollo",
    description:"Prototipo web de espacio de trabajo para creación y revisión documental. El ecosistema conserva una demostración de su interfaz; sus capacidades de IA y operación con datos reales requieren validación adicional.",
    features:["Edición de documentos","Interfaz de trabajo","Demostración local"],image:"/assets/divisions/projects/docs.webp",alt:"Captura del espacio de trabajo de la demo ORBI DOCS IA",caption:"Captura de la demo incluida en el sitio · datos de ejemplo",action:{label:"Conocer la demo",href:"/orbi-docs/"}},
  {name:"ORBI ChatBox IA",category:"Asistentes · Gestión de conocimiento",status:"En desarrollo",description:"Prototipo de conversación con conocimiento local y herramientas controladas. La documentación de su MVP distingue la continuidad temporal de las conversaciones de las integraciones futuras; no se anuncia un servicio de mensajería comercial.",features:["Conocimiento local","Conversaciones de prueba","Herramientas sujetas a control"],source:repo("orbi-chatbox-ia-core")+"/tree/feature/0k-36-commercial-hardening"},
  {name:"ORBI GEO",category:"Inspección en terreno",status:"Concepto",
    description:"Propuesta de aplicación para registrar inspecciones, fotografías georreferenciadas y antecedentes de entrega de reportes. El sitio conserva material de presentación del proyecto; no se anuncia descarga ni versión operativa sin comprobar.",
    features:["Registro de evidencia","Georreferenciación prevista","Flujo de inspección"]},
  {name:"ORBI Sentinel IA",category:"Monitoreo técnico",status:"En desarrollo",
    description:"Laboratorio de diagnóstico de comunicaciones y evidencia para sistemas CCTV. La documentación diferencia el modo simulado de las pruebas controladas de laboratorio y la futura integración real.",
    features:["Diagnóstico de comunicaciones","Modo simulado","Evidencia técnica"],source:repo("orbi-sentinel-ia")},
  {name:"ORBI POS Core",category:"Comercio · Punto de venta",status:"En desarrollo",
    description:"Prototipo de punto de venta para pequeños negocios con catálogo visual, edición de precios, presentación de productos y flujo de ventas de prueba. Los pagos reales y la puesta en producción tienen validaciones pendientes.",
    features:["Catálogo visual","Presentación de productos","Pruebas aisladas de venta"],source:repo("orbi-pos-core")},
  {name:"ORBI Condo",category:"Comunidades · Mantenimiento",status:"En desarrollo",
    description:"Proyecto de visualización de calendarios de mantenimiento para comunidades, con tarjetas de sistemas y explicación de intervenciones. La experiencia se encuentra en etapa de presentación; no se anuncia una contratación ni servicio activo.",
    features:["Calendario de mantenimiento","Información visual","Prototipo responsive"],source:repo("orbi-condo-pc2")},
];
export const serviceProjects: readonly Project[] = [
  {name:"ORBI Solar Quote",category:"Fotovoltaica · Evaluación preliminar",status:"En desarrollo",
    description:"Cotizador fotovoltaico preliminar para Chile. El prototipo combina consumo, tarifa, características de cubierta y equipos de referencia con simulaciones horarias y un PDF de demostración. Los datos y precios de muestra no constituyen una oferta.",
    features:["Estimaciones con supuestos visibles","Comparación de escenarios","No sustituye ingeniería de detalle"],source:repo("orbi-solar-quote")+"/tree/feat/sq-04d-enertik-voltronic-presets",image:"/assets/divisions/projects/solar.webp",alt:"Captura de ORBI Solar Quote",caption:"Demostración de la interfaz; sin cotización real"},
  {name:"ORBI TE Studio",category:"Ingeniería eléctrica · Documentación",status:"Concepto",
    description:"Proyecto de apoyo al diseño, verificación y preparación documental de instalaciones eléctricas. La primera línea prevista aborda diseño residencial y cuadros de carga; otras líneas se incorporarán al validar las etapas.",
    features:["Documentación asistida","Datos trazables","Revisión profesional final"],source:repo("orbi-te-studio")+"/tree/feature/te1-foundation"}
];
export const serviceLines = [
  {name:"Sistemas fotovoltaicos",text:"Exploración de alternativas conectadas a red, híbridas y aisladas, según el consumo y condiciones del proyecto.",icon:"solar"},
  {name:"Bombeo solar",text:"Evaluación conceptual del uso de energía solar para necesidades de bombeo, sin prometer rendimiento ni dimensionamiento sin antecedentes.",icon:"water"},
  {name:"Automatización",text:"Exploración de integración de control y monitoreo de sistemas del hogar y entornos técnicos.",icon:"automation"},
] as const;
export const academyEditions: readonly Edition[] = [
  {title:"¿Puede tu PC ejecutar IA local?",series:"ORBI AI LAB 007",text:"Guía para comprobar memoria, descargar un modelo pequeño y observar si se ejecuta en GPU, CPU o ambas. Una prueba práctica antes de comprar hardware.",url:"https://www.instagram.com/p/DhL7xN3lOyD/",platform:"Instagram",date:"20 dic 2026"},
  {title:"4 GB frente a 6 GB de VRAM",series:"ORBI AI LAB 006",text:"Comparamos el mismo modelo en dos equipos. Con tres rondas por equipo y red física desconectada, observamos 77,79 y 102,82 tokens/s de generación; cinco respuestas no reprodujeron el código pedido y el aislamiento total no quedó demostrado.",url:"https://www.facebook.com/reel/1483025489968869/",platform:"Facebook",date:"20 dic 2026"},
  {title:"IA local sin internet: la pregunta",series:"ORBI AI LAB 005",text:"Video que plantea la diferencia entre procesamiento local y servicios en la nube; introduce el experimento de desconectar la red, sin presentarlo como concluido.",url:"https://www.youtube.com/watch?v=Nc4BsxrdoI4",platform:"YouTube",date:"8 dic 2026"},
  {title:"Medir bien la velocidad",series:"ORBI AI LAB",text:"Aprende a distinguir carga del modelo, procesamiento de la solicitud y velocidad de generación. Una métrica aislada no basta para evaluar una IA.",url:"https://www.instagram.com/p/Dgm--tYkVJO/",platform:"Instagram",date:"6 dic 2026"},
  {title:"Modelos para equipos modestos",series:"ORBI AI LAB",text:"Pruebas comparativas de dos modelos locales en una GPU de 6 GB. El rendimiento depende del modelo, la configuración y la tarea.",url:"https://www.instagram.com/p/DglR83AIzsY/",platform:"Instagram",date:"5 dic 2026"}
];
export const creativeEditions: readonly Edition[] = [
  {title:"El valor de una decisión",series:"ORBI Cultura Anime · Cap. 01",text:"Exploración del guion, la composición y el esfuerzo de un personaje a través de una idea original: un corredor vuelve para ayudar a quien quedó atrás.",url:"https://www.facebook.com/reel/2354029372056485/",platform:"Facebook",date:"22 dic 2026"},
  {title:"Un mundo con reglas propias",series:"ORBI Cultura Anime · Cap. 02",text:"Desarrollo de escenarios y vínculos entre personajes. La idea original parte de tres viajeros y una carta náutica cuya ruta desaparece al amanecer.",url:"https://www.facebook.com/reel/1706616850953822/",platform:"Facebook",date:"23 dic 2026"},
  {title:"Luz, color y emoción",series:"ORBI Cultura Anime · Cap. 03",text:"Ejercicio de composición con tres luces y continuidad visual. Una bailarina cruza un festival bajo la lluvia mientras los faroles se apagan.",url:"https://www.facebook.com/reel/1889848502199091/",platform:"Facebook",date:"24 dic 2026"}
];
export const socialGuide: Edition = {title:"Trece flujos de creación de contenido",series:"Automatización editorial",text:"En ORBI trabajamos una herramienta para organizar creación, planificación y análisis de contenido con trece flujos especializados. La publicación explica el experimento; no es una oferta de publicación autónoma.",url:"https://www.instagram.com/p/DglPltbI9Ad/",platform:"Instagram",date:"5 dic 2026"};
export const sleepTracks = [
  {id:"005", title:"ORBI Sleep Frequencies 005",duration:"6:53",audio:"/assets/divisions/audio/sleep-005.mp3",image:"/assets/orbitron/sleep.webp",alt:"Ilustración conceptual de un paisaje nocturno ORBI"},
  {id:"006", title:"Inner Vision Drift · 852 Hz",duration:"1:14:55",audio:"/assets/divisions/audio/sleep-006.mp3",image:"/assets/divisions/projects/sleep-006.webp",alt:"Portada original ORBI Sleep Frequencies 006 — 852 Hz Inner Vision Drift"},
  {id:"009", title:"ORBI Sleep Frequencies 009",duration:"5:05",audio:"/assets/divisions/audio/sleep-009.mp3",image:"/assets/orbitron/core.webp",alt:"Ilustración conceptual del núcleo ORBI"}
] as const;
