export type GameStatus = "Disponible" | "Beta" | "Prueba cerrada" | "En desarrollo";
export type Game = {
  slug: string; name: string; genre: string; status?: GameStatus;
  tagline: string; description: string[]; features: string[];
  image: string; imageAlt: string; platforms: string[];
  playUrl?: string; audience: string; adsAllowed: boolean;
};

// Datos del encargo del propietario. No se afirman estados ni enlaces por confirmar.
export const games: readonly Game[] = [
  {
    slug: "orbi-dash", name: "ORBI DASH", genre: "Runner infinito 3D", status: "Prueba cerrada",
    tagline: "Corre · Esquiva · Sobrevive.",
    description: ["FOTON corre por un multiverso donde la pista se dobla, se invierte y cambia de reglas. Cada mundo propone una forma distinta de superar obstáculos y avanzar.", "El progreso conecta la exploración con las evoluciones del personaje: jugar bien abre nuevas posibilidades dentro de la aventura."],
    features: ["20 mundos con reglas propias", "Ocho evoluciones", "Guardianes ORBI FOTON BABY y ORBI FOTON JUNIOR", "Jefes multiversales", "Sin conexión en Android"],
    image: "/assets/games/orbi-dash.webp", imageAlt: "Imagen oficial de ORBI DASH", platforms: ["Android"], audience: "Jugadores de acción y aventura", adsAllowed: true
  },
  {
    slug: "orbi-energy-swarm", name: "ORBI Energy Swarm", genre: "Enjambre táctico", status: "Beta",
    tagline: "Reúne energía. Domina el enjambre.",
    description: ["Guía a Orbi Foton y su enjambre de recolectores para reunir energía cristalizada. Resiste a parásitos y drones en biomas cambiantes.", "El juego propone adaptar las formaciones al entorno y proteger la energía mientras desarrollas tu estrategia."],
    features: ["Seis formaciones", "Seis biomas", "Modo de puntaje", "Teclado, mouse o pantalla táctil", "Español e inglés"],
    image: "/assets/games/orbi-energy-swarm.webp", imageAlt: "Imagen oficial de ORBI Energy Swarm", platforms: ["Web"], audience: "Jugadores de acción y estrategia", adsAllowed: true
  },
  {
    slug: "orbi-nexus-serpent", name: "ORBI Nexus Serpent", genre: "Arcade de energía",
    tagline: "Despierta en la Red Vital.",
    description: ["Una chispa solar despierta en la Red Vital y crece absorbiendo orbes hasta convertirse en un Guardián de Luz.", "Los guardianes representan distintas energías del universo ORBI. Cada modo invita a explorar una forma distinta de jugar con ellas."],
    features: ["Red Vital", "Supervivencia Nexus", "Nexus Assault", "Vital Flow", "Guardianes solar, hídrico, eólico, térmico, magnético y atómico"],
    image: "/assets/games/orbi-nexus-serpent.webp", imageAlt: "Guardián 3D de la portada de ORBI Nexus Serpent", platforms: ["Web"], audience: "Jugadores de arcade", adsAllowed: true
  },
  {
    slug: "orbi-blocks-kids", name: "ORBI Blocks Kids", genre: "Construcción libre",
    tagline: "Imagina. Construye. Juega.",
    description: ["Bloques digitales para crear sin apuro, sin vidas ni temporizadores. Las construcciones se guardan en el mismo dispositivo.", "Una experiencia dirigida a niños de 3 a 8 años, pensada para explorar la imaginación y las piezas de construcción con acompañamiento de madres, padres y cuidadores."],
    features: ["Sin registro", "Sin publicidad", "Zona para adultos"],
    image: "/assets/games/orbi-blocks-kids.webp", imageAlt: "Captura del constructor 3D de ORBI Blocks Kids", platforms: [], audience: "Niños de 3 a 8 años, con acompañamiento adulto", adsAllowed: false
  },
  {
    slug: "orbi-nexus-chess", name: "ORBI Nexus Chess", genre: "Ajedrez del multiverso ORBI", status: "En desarrollo",
    tagline: "Aprende. Piensa. Juega.",
    description: ["Una experiencia de ajedrez dentro del multiverso ORBI. Combina el juego clásico con una academia de siete misiones.", "El proyecto contempla partidas locales y enfrentamientos contra dos niveles de inteligencia artificial."],
    features: ["Academia de siete misiones", "Partida local", "Dos niveles de IA"],
    image: "/assets/games/orbi-nexus-chess.webp", imageAlt: "Imagen de ORBI Nexus Chess", platforms: [], audience: "Jugadores de ajedrez y aprendizaje", adsAllowed: false
  }
];
export const gamePath = (game: Game) => "/juegos/" + game.slug;
export const labConcepts = ["Grid Defense", "Survival Protocol", "Life", "Blocks", "Legends"] as const;
