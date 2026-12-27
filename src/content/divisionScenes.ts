import type {DivisionId} from "./divisions";

export type SceneId = DivisionId | "games";
type Chapter = {
  title:string;
  text:string;
  orbit:string;
  target:string;
  hotspot:string;
  link?: {label:string;href:string};
};
type Scene = {
  title:string;
  subtitle:string;
  alt:string;
  notice:string;
  chapters:readonly Chapter[];
};
const center="0m 1.05m 0m";

export const divisionScenes:Record<SceneId,Scene>={
  development:{
    title:"Anatomía de una idea",
    subtitle:"Observa una arquitectura computacional estilizada, desde las conexiones hasta el núcleo.",
    alt:"Diorama original de un procesador energético violeta sobre tres capas de circuitos suspendidas.",
    notice:"Escultura conceptual de ORBI; no representa el hardware de un producto real.",
    chapters:[
      {title:"Conexiones",text:"Toda interacción comienza con una entrada: voz, texto, imágenes o datos. ORBI Voice explora la interacción por voz en el dispositivo.",orbit:"36deg 63deg 8.4m",target:center,hotspot:"1.35m 0.79m 0.8m",link:{label:"Conocer ORBI Voice",href:"#project-orbi-voice"}},
      {title:"Procesamiento local",text:"El núcleo simboliza el laboratorio de modelos ejecutados localmente y las pruebas que evalúan su viabilidad.",orbit:"-20deg 38deg 5.8m",target:"0m 1.55m 0m",hotspot:"0m 2.24m 0m",link:{label:"Explorar las publicaciones de IA",href:"/divisiones/academy"}},
      {title:"Capas de ingeniería",text:"Las placas separadas representan la integración de agentes, interfaces y verificaciones. No equivalen a un diseño electrónico.",orbit:"110deg 77deg 6.8m",target:"0m 0.9m 0m",hotspot:"-1.45m 0.97m 0m",link:{label:"Agent Engineering Kit",href:"#project-orbi-agent-engineering-kit"}}
    ]
  },
  corporate:{
    title:"Una operación, varias perspectivas",
    subtitle:"Recorre una instalación fotovoltaica en miniatura y relaciona observación, evidencia y revisión humana.",
    alt:"Miniatura isométrica de un campo fotovoltaico, dos columnas de paneles, gabinete técnico y mástil de observación.",
    notice:"Escenario ilustrativo. No es una planta real, un plano eléctrico ni una conexión SCADA.",
    chapters:[
      {title:"Observar el terreno",text:"La observación técnica identifica qué revisar. El flujo conceptual de ORBI GEO busca organizar evidencias de inspección.",orbit:"33deg 47deg 8.4m",target:"-0.48m 0.65m 0m",hotspot:"-1.06m 1.06m 1.04m",link:{label:"Conocer ORBI GEO",href:"#project-orbi-geo"}},
      {title:"Organizar la evidencia",text:"La ruta verde representa registros y antecedentes que sustentan una revisión, no un flujo de telemetría activo.",orbit:"-45deg 60deg 6.3m",target:"0m 0.68m 0.2m",hotspot:"-0.50m 0.59m 0.42m",link:{label:"Ver la demostración sintética",href:"/climate-recovery#synthetic-demo"}},
      {title:"Revisión humana",text:"PVMetrics IA explora el análisis de incidentes. Las conclusiones y acciones quedan a cargo de profesionales responsables.",orbit:"100deg 66deg 5.6m",target:"0.55m 0.88m 0m",hotspot:"1.17m 1.13m -0.48m",link:{label:"Conocer PVMetrics IA",href:"/projects/orbi-pvmetrics"}}
    ]
  },
  academy:{
    title:"El laboratorio del aprendizaje",
    subtitle:"Una mesa de experimentación virtual conecta conceptos, pruebas y conclusiones.",
    alt:"Mesa de laboratorio 3D con pantalla, libro abierto, módulo solar educativo y circuito de experimentación.",
    notice:"Maqueta educativa conceptual; no es un circuito de prueba ni una instrucción de instalación.",
    chapters:[
      {title:"Comprender",text:"La pantalla y el libro representan el primer paso: formular una pregunta y buscar fundamentos.",orbit:"-30deg 63deg 7.4m",target:"-0.70m 1.05m 0m",hotspot:"-0.80m 0.86m 0.75m",link:{label:"Explorar ORBI AI LAB",href:"#portafolio"}},
      {title:"Experimentar",text:"El panel solar y el circuito simbolizan una prueba controlada. Comparar condiciones ayuda a interpretar los resultados.",orbit:"50deg 48deg 5.2m",target:"0.62m 0.9m 0m",hotspot:"0.76m 1.29m -0.55m",link:{label:"Conocer Solar Academy",href:"https://youtube.com/shorts/hIjzC7QPmks"}},
      {title:"Explicar lo aprendido",text:"Compartir procesos, errores y límites convierte una experiencia individual en aprendizaje reproducible.",orbit:"7deg 72deg 8.4m",target:center,hotspot:"-0.80m 1.99m -0.72m",link:{label:"Explorar publicaciones",href:"#portafolio"}}
    ]
  },
  services:{
    title:"Imagina tu sistema energético",
    subtitle:"Un modelo arquitectónico conceptual permite distinguir generación, almacenamiento y uso de energía.",
    alt:"Vivienda 3D con paneles fotovoltaicos en cubierta y una unidad conceptual de almacenamiento e inversor en el exterior.",
    notice:"Modelo ilustrativo, sin dimensionamiento, estimaciones, cableado operativo ni promesa de rendimiento.",
    chapters:[
      {title:"Generación solar",text:"Los paneles de la cubierta representan el punto de partida de una evaluación. La orientación, el entorno y el consumo deben estudiarse en cada caso.",orbit:"-23deg 38deg 7.2m",target:"-0.3m 1.35m -0.2m",hotspot:"-0.38m 1.97m -0.23m",link:{label:"Conocer Solar Quote",href:"#project-orbi-solar-quote"}},
      {title:"Almacenamiento y control",text:"Los gabinetes son elementos conceptuales de almacenamiento y conversión. Su necesidad y configuración dependen del proyecto.",orbit:"75deg 68deg 5.3m",target:"0.95m 0.8m 0m",hotspot:"1.13m 1.33m 0.34m",link:{label:"Explorar áreas de trabajo",href:"#explorar"}},
      {title:"Uso y evaluación",text:"El espacio habitable recuerda que una solución debe responder a necesidades reales. La propuesta final exige validación técnica.",orbit:"20deg 63deg 8.4m",target:center,hotspot:"-0.38m 1.47m 0.65m",link:{label:"Consultar a ORBI",href:"/contacto"}}
    ]
  },
  sleep:{
    title:"Observatorio de calma",
    subtitle:"Una escultura cósmica acompaña el archivo sonoro de ORBI. Tú decides cuándo escuchar.",
    alt:"Planeta violeta en un observatorio escultórico, rodeado por órbitas luminosas y tres cuerpos celestes.",
    notice:"Arte visual abstracto, sin relación física o terapéutica con frecuencias específicas.",
    chapters:[
      {title:"Horizonte",text:"La base de la escultura representa el espacio personal de pausa; no reproduce ni mide señales.",orbit:"28deg 66deg 8.4m",target:"0m 1.25m 0m",hotspot:"0m 0.36m 2.28m"},
      {title:"Órbitas",text:"Las trayectorias de luz ilustran la identidad cósmica de ORBI Sleep Frequencies, sin traducir la música a valores físicos.",orbit:"112deg 43deg 6.6m",target:"0m 1.6m 0m",hotspot:"1.39m 1.72m 0.15m"},
      {title:"Tu momento de escucha",text:"Las muestras de la colección original están disponibles en la sala de escucha, sin reproducción automática.",orbit:"-40deg 72deg 8.4m",target:"0m 1.25m 0m",hotspot:"0m 2.43m 0m",link:{label:"Ir a la sala de escucha",href:"#explorar"}}
    ]
  },
  games:{
    title:"Portal al multiverso ORBI",
    subtitle:"Explora cuatro símbolos tridimensionales inspirados en nuestros juegos originales.",
    alt:"Portal de energía con cuatro miniaturas: pista de carreras ámbar, enjambre cian, serpiente verde y piezas de construcción multicolor.",
    notice:"Escultura conceptual original; no son niveles, personajes ni capturas del juego. La galería anterior muestra imágenes reales.",
    chapters:[
      {title:"DASH",text:"Una pista y un orbe ámbar representan el desafío de recorrer mundos de energía.",orbit:"-38deg 63deg 7.7m",target:"-1.0m 0.8m 0.85m",hotspot:"-1.36m 1.1m 1.16m",link:{label:"Ficha de ORBI DASH",href:"/juegos/orbi-dash"}},
      {title:"Energy Swarm",text:"Los orbes satélite representan la coordinación y la recolección del enjambre.",orbit:"55deg 56deg 5.7m",target:"1.0m 0.85m 0.8m",hotspot:"1.35m 1.25m 1.10m",link:{label:"Ficha de Energy Swarm",href:"/juegos/orbi-energy-swarm"}},
      {title:"Nexus Serpent",text:"Una secuencia de segmentos luminosos ilustra la identidad de los guardianes energéticos.",orbit:"-125deg 49deg 5.7m",target:"-1.0m 0.8m -0.85m",hotspot:"-1.38m 1.04m -1.12m",link:{label:"Ficha de Nexus Serpent",href:"/juegos/orbi-nexus-serpent"}},
      {title:"Blocks Kids",text:"Una pequeña construcción de formas coloridas celebra la creatividad libre.",orbit:"135deg 48deg 5.7m",target:"1.0m 0.8m -0.85m",hotspot:"1.27m 1.40m -1.02m",link:{label:"Ficha de Blocks Kids",href:"/juegos/orbi-blocks-kids"}}
    ]
  }
};
