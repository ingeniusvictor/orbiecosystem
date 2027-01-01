export type GameStatus = "Disponible" | "Beta" | "Prueba cerrada" | "En desarrollo";
export type GameImage = { src: string; alt: string; caption: string };
export type Game = {
  slug: string; name: string; genre: string; status?: GameStatus;
  tagline: string; summary: string; description: readonly string[]; features: readonly string[];
  image: string; imageAlt: string; socialImage: string; platforms: readonly string[];
  accent: string; gallery: readonly GameImage[]; mediaNote?: string; howTo: readonly { title: string; text: string }[];
  faq: readonly { question: string; answer: string }[];
  playUrl?: string; audience: string; adsAllowed: boolean;
};

// Registro editorial único. Los estados y enlaces de lanzamiento requieren confirmación del propietario.
export const games: readonly Game[] = [
  {
    slug: "orbi-dash", name: "ORBI DASH", genre: "Runner infinito 3D", status: "Prueba cerrada",
    tagline: "Corre · Esquiva · Sobrevive.",
    summary: "FOTON corre por un multiverso donde la pista se dobla, se invierte y cambia de reglas. Esquiva anomalías y descubre ocho evoluciones de energía.",
    description: [
      "ORBI DASH es una aventura de carrera infinita en tres dimensiones protagonizada por FOTON. En el multiverso ORBI, la energía y la antienergía se enfrentan en pistas que cambian de forma, dirección y reglas. El reto consiste en leer el entorno, anticipar los obstáculos y mantener el movimiento mientras el recorrido lleva al jugador hacia escenarios nuevos. Cada mundo propone una manera distinta de superar la pista.",
      "La propuesta completa contempla veinte mundos y ocho evoluciones del personaje. El progreso se relaciona con la habilidad para avanzar, de modo que cada intento es una oportunidad para aprender cómo responde el juego y familiarizarse con sus desafíos. Las evoluciones de FOTON son parte de la identidad de ORBI DASH: representan su transformación a lo largo del recorrido. Los guardianes ORBI FOTON BABY y ORBI FOTON JUNIOR forman parte de ese universo.",
      "No se trata únicamente de recorrer una pista. Los encuentros con anomalías y jefes multiversales invitan a cambiar la forma de reaccionar según lo que ocurre frente al jugador. Un recorrido puede exigir paciencia y otro, reflejos rápidos. Aprender a observar antes de actuar es tan importante como avanzar. Los mundos conectan la acción con una historia energética propia de ORBI.",
      "El juego está pensado para quienes disfrutan de sesiones de acción y desafío personal. Puedes ir descubriendo sus reglas por etapas, en vez de intentar dominar todo desde el primer recorrido. La versión de Android funciona sin conexión, una característica pensada para entretenerse también cuando no hay acceso a internet. Actualmente ORBI DASH se encuentra en prueba cerrada en Google Play; la ficha presenta el proyecto, no una fecha de lanzamiento ni una oferta de descarga pública."
    ],
    features: ["Diseño de 20 mundos con reglas propias", "Ocho evoluciones de FOTON", "ORBI FOTON BABY y ORBI FOTON JUNIOR", "Jefes multiversales", "Sin conexión en Android"],
    image: "/assets/games/orbi-dash.webp", imageAlt: "Imagen oficial de ORBI DASH", socialImage: "/assets/games/social/orbi-dash.jpg",
    accent: "amber", platforms: ["Android"], audience: "Jugadores de acción y aventura", adsAllowed: true,
    gallery: [
  {
    "src": "/assets/games/gallery/dash-hangar.webp",
    "alt": "Selección de FOTON EVO 3 y EVO 5 en el hangar",
    "caption": "Hangar · demo V25"
  },
  {
    "src": "/assets/games/gallery/dash-play1.webp",
    "alt": "Introducción de ORBI DASH con FOTON sobre una pista espacial",
    "caption": "Introducción del multiverso · demo V25"
  },
  {
    "src": "/assets/games/gallery/dash-play3.webp",
    "alt": "FOTON recorriendo la pista solar durante una partida",
    "caption": "Partida de la demo V25"
  }
],
    mediaNote: "Capturas de la compilación local demo V25 (13 mundos), no de la versión de prueba cerrada de Android." ,
    howTo: [{ title: "Lee la pista", text: "Observa la forma del recorrido y los obstáculos que se acercan." }, { title: "Esquiva las anomalías", text: "Reacciona a los cambios de reglas de cada mundo y evita las amenazas del trayecto." }, { title: "Mejora con cada intento", text: "Avanza, aprende los desafíos y explora las evoluciones de FOTON." }],
    faq: [{ question: "¿En qué estado está ORBI DASH?", answer: "Actualmente está en prueba cerrada en Google Play. Todavía no se publica aquí un enlace de descarga." }, { question: "¿Necesita internet?", answer: "La versión de Android funciona sin conexión." }, { question: "¿Cuántos mundos y evoluciones tiene?", answer: "El diseño contempla 20 mundos y ocho evoluciones de FOTON. La demo V25 mostrada en la galería contiene 13 mundos; no corresponde a la versión de Android." }]
  },
  {
    slug: "orbi-energy-swarm", name: "ORBI Energy Swarm", genre: "Enjambre táctico", status: "Beta",
    tagline: "Reúne energía. Domina el enjambre.",
    summary: "Guía a Orbi Foton y su enjambre de recolectores, reúne energía cristalizada y resiste a parásitos y drones en biomas cambiantes.",
    description: [
      "En ORBI Energy Swarm, el jugador dirige a Orbi Foton, líder de un enjambre de recolectores de energía. En vez de avanzar solo por el entorno, guía una formación que se desplaza con él y que convierte el posicionamiento en una decisión táctica. La misión consiste en reunir fragmentos de energía cristalizada y resistir a las amenazas que aparecen en los biomas cibernéticos del universo ORBI.",
      "Las seis formaciones ofrecen distintas formas de organizar el enjambre. Puedes modificar la disposición de los recolectores según el espacio disponible y la amenaza que tienes enfrente. La recolección y la defensa compiten por tu atención: perseguir energía sin observar el entorno puede dejarte expuesto, mientras concentrarte únicamente en resistir dificulta avanzar. Encontrar un equilibrio es parte del aprendizaje que propone el juego.",
      "Los biomas cambian la manera de orientarse. El mismo movimiento que resulta cómodo en un espacio amplio puede no ser adecuado cuando aparecen varios adversarios. Los parásitos y drones son amenazas que obligan a adaptar la estrategia y seguir de cerca el comportamiento de la formación. Los desafíos se apoyan en las decisiones que tomas durante el movimiento, no solamente en la rapidez con que presionas un botón.",
      "La experiencia reúne seis biomas y un modo de puntaje, con interfaz en español e inglés. El control permite elegir teclado, mouse o pantalla táctil, y las teclas del uno al seis permiten seleccionar las formaciones en computador. Es una propuesta para quienes disfrutan de combinar movimiento, planificación y supervivencia en un entorno energético. Se encuentra en beta: la versión continúa evolucionando, y no se presenta como un lanzamiento definitivo. Puedes conocer las mecánicas y las imágenes de la experiencia mientras se completan las validaciones pendientes."
    ],
    features: ["Seis formaciones tácticas", "Seis biomas", "Modo de puntaje", "Teclado, mouse o pantalla táctil", "Español e inglés"],
    image: "/assets/games/orbi-energy-swarm.webp", imageAlt: "Imagen oficial de ORBI Energy Swarm", socialImage: "/assets/games/social/orbi-energy-swarm.jpg",
    accent: "cyan", playUrl: "https://orbi-energy-swarm-three.vercel.app/", platforms: ["Web"], audience: "Jugadores de acción y estrategia", adsAllowed: true,
    gallery: [
  {
    "src": "/assets/games/gallery/swarm-menu.webp",
    "alt": "El Nexus, centro de navegación de Energy Swarm",
    "caption": "El Nexus"
  },
  {
    "src": "/assets/games/gallery/swarm-worlds.webp",
    "alt": "Selección de modos de juego de Energy Swarm",
    "caption": "Campaña, expedición, desafíos, mundos e infinito"
  }
],
    mediaNote: "Capturas reales del Nexus y la selección de modos de juego. Puedes explorar la partida en su versión beta.",
    howTo: [{ title: "Guía a Foton", text: "Muévete con mouse, toque o WASD y flechas en computador." }, { title: "Sincroniza tu enjambre", text: "Alterna las seis formaciones según tu entorno con los controles del juego; en teclado, usa 1 a 6." }, { title: "Recolecta y protege", text: "Busca energía cristalizada sin perder de vista los parásitos y drones." }],
    faq: [{ question: "¿Qué lo diferencia de un juego de acción tradicional?", answer: "La formación del enjambre es parte de tu estrategia: diriges a Foton y adaptas la disposición de los recolectores." }, { question: "¿Puedo usar teclado o pantalla táctil?", answer: "Sí, dispone de controles de teclado, mouse y pantalla táctil." }, { question: "¿Está terminado?", answer: "Está en beta. La experiencia y sus validaciones continúan evolucionando." }]
  },
  {
    slug: "orbi-nexus-serpent", name: "ORBI Nexus Serpent", genre: "Arcade de energía", status: "Beta",
    tagline: "Despierta en la Red Vital.",
    summary: "Una chispa solar despierta en la Red Vital y crece absorbiendo orbes hasta convertirse en un Guardián de Luz.",
    description: [
      "ORBI Nexus Serpent convierte la idea de recorrer un espacio y absorber energía en una aventura de guardianes del multiverso ORBI. La historia comienza con una chispa solar que despierta en la Red Vital. A medida que reúne orbes, esa presencia energética crece y se transforma en un Guardián de Luz. En esta experiencia, la serpiente de energía es el centro de la acción y la evolución visual acompaña el sentido de progreso.",
      "El universo de Nexus Serpent combina guardianes inspirados en distintos tipos de energía. La energía solar, hídrica, eólica, térmica, magnética y atómica representa distintas identidades de este mundo. Cada una forma parte de la temática general de ORBI, que conecta el diseño de personajes con la idea de energía en movimiento. La propuesta invita a descubrirlos sin perder de vista el objetivo de cada partida.",
      "El juego reúne cuatro modos: Red Vital, Supervivencia Nexus, Nexus Assault y Vital Flow. En Red Vital enciendes y defiendes nueve nodos; en Supervivencia buscas que los rivales choquen contra ti. Nexus Assault propone combatir sala a sala y Vital Flow cruza portales entre nueve mundos con reglas propias. La mejor manera de aprender es empezar por conocer el objetivo y las indicaciones que presenta el juego en el modo seleccionado, observar el espacio y adaptar la forma de jugar.",
      "La idea de crecer mientras avanzas hace que la observación y el control del movimiento sean importantes. Reunir orbes es parte de la experiencia, pero también lo es elegir por dónde continuar y cómo responder a las situaciones que aparecen. Nexus Serpent está dirigido a quienes disfrutan del arcade y la estética energética. Nexus Serpent se encuentra en beta, por lo que las mecánicas y el diseño pueden seguir evolucionando. La experiencia web permite conocer los modos y guardianes actuales."
    ],
    features: ["Red Vital", "Supervivencia Nexus", "Nexus Assault", "Vital Flow", "Guardianes solar, hídrico, eólico, térmico, magnético y atómico"],
    image: "/assets/games/orbi-nexus-serpent.webp", imageAlt: "Guardián 3D de la portada de ORBI Nexus Serpent", socialImage: "/assets/games/social/orbi-nexus-serpent.jpg",
    accent: "green", playUrl: "https://orbi-nexus-serpent.vercel.app/", platforms: ["Web"], audience: "Jugadores de arcade", adsAllowed: true,
    gallery: [
  {
    "src": "/assets/games/gallery/serpent-modes.webp",
    "alt": "Las cuatro opciones de modo de Nexus Serpent",
    "caption": "Selección de los cuatro modos"
  },
  {
    "src": "/assets/games/gallery/serpent-gameplay.webp",
    "alt": "Guardián solar en la primera sala de Nexus Assault",
    "caption": "Nexus Assault · primera sala"
  },
  {
    "src": "/assets/games/gallery/serpent-gameplay2.webp",
    "alt": "Vista de la sala de Nexus Assault durante la partida",
    "caption": "Nexus Assault · partida"
  }
],
    howTo: [{ title: "Elige tu modo", text: "Selecciona Red Vital, Supervivencia Nexus, Nexus Assault o Vital Flow según lo que quieras explorar." }, { title: "Reúne orbes", text: "Guía la chispa energética por el entorno y absorbe energía cuando el modo lo permita." }, { title: "Explora a los guardianes", text: "Conoce las identidades energéticas y practica el movimiento en cada desafío." }],
    faq: [{ question: "¿Cuántos modos reúne?", answer: "Cuatro: Red Vital, Supervivencia Nexus, Nexus Assault y Vital Flow." }, { question: "¿Qué son los guardianes?", answer: "Son personajes del universo ORBI que representan las energías solar, hídrica, eólica, térmica, magnética y atómica." }, { question: "¿Qué objetivo tiene la chispa solar?", answer: "Crecer absorbiendo orbes hasta convertirse en un Guardián de Luz." }]
  },
  {
    slug: "orbi-blocks-kids", name: "ORBI Blocks Kids", genre: "Construcción libre", status: "Beta",
    tagline: "Imagina. Construye. Juega.",
    summary: "Un espacio 3D de construcción libre para niños de 3 a 8 años, sin registro, anuncios, vidas ni temporizadores.",
    description: [
      "ORBI Blocks Kids es una experiencia de construcción digital para niños de tres a ocho años. Su propuesta es sencilla: elegir piezas, combinarlas y crear algo propio, sin la presión de cumplir niveles en un tiempo determinado. El espacio de juego está pensado para explorar distintas formas y colores, inventar escenas y cambiar una construcción tantas veces como se quiera. No hay vidas ni temporizadores que obliguen a terminar una idea antes de tiempo.",
      "El constructor en tres dimensiones permite mirar la creación desde diferentes perspectivas. Una idea puede comenzar con una pieza básica y convertirse poco a poco en una estructura más grande. Las familias de piezas básicas, tubulares y redondeadas ofrecen diferentes posibilidades para experimentar con las formas. Los colores del universo ORBI ayudan a distinguir elementos y a dar un carácter propio a cada creación. El objetivo no es conseguir una puntuación, sino disfrutar el proceso de construir.",
      "Las construcciones se guardan localmente en el navegador del mismo dispositivo. Esto permite retomar lo que se estaba creando sin tener que registrarse. Es importante recordar que borrar los datos del navegador puede afectar a las construcciones guardadas. El juego incluye una zona para adultos, pensada para que las familias conozcan la experiencia y acompañen el uso por parte de los niños.",
      "ORBI Blocks Kids no tiene anuncios ni requiere una cuenta. Se presenta como un espacio de juego libre, con el que madres, padres y cuidadores pueden compartir momentos de imaginación, conversar sobre las formas o proponer pequeños desafíos creativos. No es necesario que todas las construcciones se parezcan a un modelo: cada niño puede explorar su propia idea a su ritmo. La versión web se encuentra en beta y su constructor continúa evolucionando. La experiencia está centrada en el juego creativo, sin prometer resultados educativos específicos."
    ],
    features: ["Construcción libre en 3D", "Piezas básicas, tubulares y redondeadas", "Sin registro", "Sin publicidad", "Zona para adultos", "Guardado local"],
    image: "/assets/games/orbi-blocks-kids.webp", imageAlt: "Captura del constructor 3D de ORBI Blocks Kids", socialImage: "/assets/games/social/orbi-blocks-kids.jpg",
    accent: "pink", playUrl: "https://orbi-blocks-kids.vercel.app/", platforms: ["Web"], audience: "Niños de 3 a 8 años, con acompañamiento adulto", adsAllowed: false,
    gallery: [
  {
    "src": "/assets/games/gallery/blocks-home.webp",
    "alt": "Pantalla de inicio de Blocks Kids con piezas y FOTON",
    "caption": "Entrada al constructor"
  },
  {
    "src": "/assets/games/gallery/blocks-builder.webp",
    "alt": "Constructor 3D con piezas, colores y una escena de bloques",
    "caption": "Construcción libre"
  },
  {
    "src": "/assets/games/gallery/blocks-multiverse.webp",
    "alt": "Multiverso de Blocks Kids con mundos de colores",
    "caption": "Exploración del multiverso"
  }
],
    howTo: [{ title: "Elige una pieza", text: "Explora las diferentes formas y colores del constructor." }, { title: "Construye tu idea", text: "Coloca y combina piezas, observa tu construcción desde otras perspectivas y prueba nuevas formas." }, { title: "Guarda tu creación", text: "Retoma tus construcciones en el navegador del mismo dispositivo." }],
    faq: [{ question: "¿Para qué edades está pensado?", answer: "Para niños de 3 a 8 años, con acompañamiento de madres, padres o cuidadores." }, { question: "¿Tiene publicidad o requiere registro?", answer: "No. Blocks Kids no tiene anuncios ni solicita crear una cuenta." }, { question: "¿Dónde quedan guardadas las construcciones?", answer: "En el navegador del dispositivo. Borrar los datos del navegador puede eliminar lo guardado." }]
  },
  {
    slug: "orbi-nexus-chess", name: "ORBI Nexus Chess", genre: "Ajedrez táctico · combates 3D", status: "Beta",
    tagline: "Cada captura despierta a un guardián.",
    summary: "Ajedrez del universo ORBI con guardianes 3D, capturas cinematográficas, cinco mundos, diez misiones de Academia y desafíos contra rivales de IA local.",
    description: [
      "ORBI Nexus Chess transforma cada captura de ajedrez en un encuentro entre los guardianes energéticos del universo ORBI. Los combatientes representan las piezas sobre el tablero y cobran vida durante los duelos: atacan, bloquean, esquivan y contraatacan con su propia identidad elemental. La presentación cinematográfica acompaña la jugada sin modificar las reglas clásicas del ajedrez. El jugador conserva el control estratégico y puede elegir entre capturas cinematográficas, rápidas o ajedrez puro.",
      "Explora cinco mundos: GAIA, TERMO, HYDRO, FOTON y QUANTUM. La campaña plantea cinco posiciones independientes con retos de mate, pruebas de guardianes y sellos que se conservan localmente. La Academia ofrece diez ejercicios guiados, desde los primeros movimientos y las capturas hasta el doble ataque, el jaque descubierto y el mate. También puedes jugar en el mismo dispositivo con otra persona o desafiar a oponentes controlados por un motor local, con perfiles de dificultad y sin una puntuación Elo certificada.",
      "La Arena de guardianes permite explorar los enfrentamientos y comparar las técnicas elementales a velocidad normal o reducida. En la Galería 3D puedes observar los personajes y sus diferentes gestos. La versión de referencia 0.40 incorpora secuencias articuladas, reacciones defensivas, impactos de energía y movimientos propios de cada tipo de pieza. Las capturas reales de esta ficha muestran la portada, una secuencia entre KINETRIX y Null QUANTUM y la primera misión de Academia.",
      "El tablero dispone de vista táctica y alternativa 2D cuando WebGL no está disponible; la Arena y las escenas tridimensionales requieren WebGL 2. Las partidas, preferencias y progreso se almacenan en el navegador. Esta beta web permanece en desarrollo activo, por lo que las animaciones, el equilibrio y la compatibilidad continúan evolucionando. No se anuncia un modo multijugador en línea ni una fecha de lanzamiento definitivo."
    ],
    features: ["Capturas cinematográficas con guardianes 3D", "Arena y Galería 3D", "Cinco mundos y campaña", "Diez misiones de Academia", "Duelo local e IA con perfiles de dificultad", "Vista táctica, alternativa 2D y guardado local"],
    image: "/assets/games/orbi-nexus-chess.webp", imageAlt: "KINETRIX y Null QUANTUM en la portada real de Nexus Chess v0.40", socialImage: "/assets/games/social/orbi-nexus-chess.jpg",
    accent: "violet", playUrl: "https://orbi-nexus-chess.vercel.app/", platforms: ["Web"], audience: "Jugadores de ajedrez, estrategia y aprendizaje", adsAllowed: false,
    gallery: [
      { src: "/assets/games/gallery/chess-v040-home.webp", alt: "Portada de Nexus Chess con KINETRIX y Null QUANTUM", caption: "Portada · guardianes 3D" },
      { src: "/assets/games/gallery/chess-v040-duel.webp", alt: "KINETRIX salta para atacar a Null QUANTUM durante una captura cinematográfica", caption: "Captura cinematográfica · Talón meteórico" },
      { src: "/assets/games/gallery/chess-v040-academy.webp", alt: "Tablero del mundo QUANTUM con la primera de diez misiones de Academia", caption: "Academia · misión 1 de 10" }
    ],
    mediaNote: "Capturas reales de la versión web 0.40, obtenidas el 1 de enero de 2027. La beta sigue evolucionando.",
    howTo: [{ title: "Elige tu experiencia", text: "Entra en una partida, la campaña de cinco mundos, la Academia o la Arena de guardianes." }, { title: "Piensa antes de mover", text: "Aplica las reglas clásicas; utiliza la guía, las pistas y la vista táctica si necesitas apoyo." }, { title: "Despierta a los guardianes", text: "Selecciona capturas cinematográficas para disfrutar los duelos o cambia a rápidas o ajedrez puro para concentrarte en la partida." }],
    faq: [{ question: "¿Puedo jugar ahora?", answer: "Sí. La beta web está disponible mediante el enlace oficial de esta ficha y sigue recibiendo mejoras." }, { question: "¿Los combates cambian las reglas?", answer: "No. Las capturas y los duelos representan las jugadas legales; las reglas del ajedrez permanecen intactas." }, { question: "¿Cuántos mundos y ejercicios incluye?", answer: "La versión 0.40 cuenta con cinco mundos de campaña y diez ejercicios guiados de Academia." }, { question: "¿Dónde se guarda mi progreso?", answer: "En el navegador del dispositivo. Borrar los datos del juego puede eliminar las partidas y el progreso locales." }]
  }
];
export const gamePath = (game: Game) => "/juegos/" + game.slug;
export const labConcepts = ["Grid Defense", "Survival Protocol", "Life", "Blocks", "Legends"] as const;
