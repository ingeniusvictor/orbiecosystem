# Encargo para Codex · Web de ORBI Ecosystem SpA a nivel profesional

Preparado el 26-12-2026 a partir de una revisión del código de `main` (commit `622e5da`), con la página compilada y medida en computador (1366×768) y teléfono (390×844).
Dueño del proyecto: Victor Marcel León Pacheco. Háblale siempre en español simple; no es programador.

**Meta:** que la página se vea y funcione como la de un estudio de tecnología serio, que presente bien las seis divisiones y los videojuegos, y que quede lista para comprar el dominio y pasar la revisión de anuncios de Google (AdSense).

---

## 1. Reglas de trabajo

1. Lee `AGENTS.md`. Este encargo está autorizado por Victor y prevalece solo en dos puntos: la rama de trabajo y los textos de la portada, que sí puedes cambiar. Todo lo demás de `AGENTS.md` sigue vigente.
2. Trabaja por fases, una rama y un Pull Request por fase, en el orden de la sección 9. Rama base: `feature/orbi-games-division` (ahí están este documento y las imágenes de los juegos).
3. **Nunca** hagas push a `main`, fuerces un push ni publiques en producción. Al terminar cada fase, detente, muestra el Vercel Preview y espera el visto bueno de Victor.
4. No inventes nada: ni clientes, cifras, premios, alianzas, testimonios, estados ni enlaces. Si falta un dato, ponlo en la lista «Preguntas para Victor» del PR y deja fuera esa parte de la página. No dejes textos de relleno visibles.
5. No publiques RUT, teléfono, dirección particular, claves ni correos personales.
6. No toques las páginas del concurso (`/climate-recovery`, `/climate-recovery/en` y la ficha de PVMetrics), salvo el error de la sección 3.1.
7. No agregues personajes, logos, música ni marcas de terceros.
8. No agregues dependencias si se resuelve con lo que ya hay. Si agregas una, justifícala en el PR.

---

## 2. Lo que se encontró

| Problema | Evidencia | Prioridad |
|---|---|---|
| La portada es larguísima | 38 pantallas de alto en teléfono y 18 en computador | Alta |
| Letra demasiado chica | 309 elementos de texto con menos de 11 px | Alta |
| El HTML llega vacío | Un lector sin JavaScript no ve ningún texto. Perjudica a buscadores, vistas previas y la revisión de AdSense | Alta |
| El video de fondo muestra textos deformados | En los paneles generados por IA se leen palabras mal escritas («DCVELOPMENT SYSTEM») detrás del título | Alta |
| Faltan los juegos actuales | Aparecen Grid Defense, Survival Protocol, Life, Blocks y Legends; no está ninguno de los cinco reales | Alta |
| Sin política de privacidad, términos ni contacto | No existen en `src/` | Alta |
| La dirección oficial de PVMetrics abre la portada | Ver 3.1 | Alta |
| Datos técnicos de adorno | «LATENCY: OPTIMAL», «MISSION: WOW», «BUILD: FAST», «QUALITY: PREMIUM», «SYSTEM: ACTIVE» | Media |
| Textos internos a la vista | «Video Slot / Ready», «Video-ready / Producto-ready», «launch-ready», «LAUNCH READY» | Media |
| Menú en inglés y con destinos equivocados | Explore, Solutions, News… en una web en español; «News» lleva a proyectos y «Explore» y «Academy» van al mismo lugar | Media |
| Íconos de YouTube y LinkedIn que no hacen nada | `Footer.tsx`: son `<span>` sin enlace | Media |
| Dos relatos distintos | Una sección habla de seis divisiones y otras de tres (`data.ts`, `DivisionCards`, `OrbitalUniverse`) | Media |
| Estados que nadie puede comprobar | Productos marcados «Estable» sin enlace, demo ni captura | Media |
| Chat de Foton Prime | Llama a `/api/foton-prime/chat`, que vive en `server.ts`. No hay carpeta `api/`, así que en un sitio estático esa ruta no existe | Media |
| Panel de administración en el sitio público | `VideoModal.tsx` (1.993 líneas) mezcla el reproductor con una consola de administrador | Media |
| Peso | JS 123 KB y CSS 34 KB comprimidos; videos locales de hasta 20 MB | Media |

`tsc` y la compilación pasan sin errores: no rompas eso.

---

## 3. Correcciones inmediatas

### 3.1 Error de dirección
`App.tsx` compara la ruta con `/projects/orbi-pvmetrics`, pero el sitemap y la dirección canónica usan `/projects/orbi-PVMetrics`. Al abrir la oficial aparece la portada. Usa la versión en minúsculas en todos lados y redirige la otra con código 301.

### 3.2 Limpieza
- Quita los datos técnicos de adorno y los textos internos de la tabla anterior.
- Quita el panel de administración del paquete público. Deja solo un reproductor simple.
- Elimina todo botón o ícono que no lleve a ninguna parte.
- Crea una página 404 propia, con enlace a inicio y a juegos.

---

## 4. Estructura del sitio

Direcciones reales, en minúsculas y en español. Cada una es una página completa, no un ancla.

```
/                              Portada
/divisiones/desarrollo         Development System
/divisiones/empresas           Corporate System
/divisiones/academy            Academy
/divisiones/instalaciones      Instalaciones y Servicios
/divisiones/sleep              Sleep Frequencies
/juegos                        Game System (división de videojuegos)
/juegos/orbi-dash
/juegos/orbi-energy-swarm
/juegos/orbi-nexus-serpent
/juegos/orbi-blocks-kids
/juegos/orbi-nexus-chess
/nosotros                      Quiénes somos
/contacto
/privacidad
/terminos
/climate-recovery (+ /en)      Sin cambios
/projects/orbi-pvmetrics       Sin cambios, salvo 3.1
```

**Menú:** Inicio · Divisiones (desplegable con las seis) · Juegos · Nosotros · Contacto. Botón destacado: «Ver juegos».
**ORBI News** no se muestra hasta que tenga al menos tres artículos reales.

---

## 5. Portada nueva (máximo 9 pantallas en teléfono)

1. **Inicio.** Fondo propio, liviano y nítido: imagen fija de los juegos o del núcleo ORBI en CSS, SVG o WebP. Sin video con texto generado.
   - Título: **«Creamos tecnología útil y mundos para jugar.»**
   - Bajada: «ORBI Ecosystem SpA es una empresa chilena que desarrolla software, inteligencia artificial, energía solar y videojuegos desde Rancagua.»
   - Botones: «Ver juegos» y «Conocer las divisiones».
2. **Las seis divisiones.** Cuadrícula de seis tarjetas iguales: ícono, nombre, una frase, enlace.
3. **Juegos destacados.** ORBI DASH grande; Energy Swarm y Nexus Serpent al lado, con imagen real y estado.
4. **Un producto de trabajo real.** Solo uno con pantalla o demo comprobable (candidatos: ORBI PVMetrics IA, ORBI GEO, ORBI Docs IA). Pregunta a Victor cuál.
5. **Cómo trabajamos.** Tres ideas breves: nace de problemas reales de terreno · la IA recomienda y la persona decide · diseño propio.
6. **Quién está detrás.** Dos o tres líneas sobre Victor como fundador, solo con el texto que él apruebe.
7. **Contacto.** Un llamado claro y pie de página completo.

Las tres secciones que hoy repiten lo mismo (`AtAGlance`, `Differentiators`, `OrbitalUniverse`) se funden o se retiran. La hoja de ruta pasa a `/nosotros`, solo con fases que Victor confirme.

---

## 6. División de videojuegos

Crea `src/content/games.ts` como única fuente de datos. Las tarjetas, las fichas, el sitemap y los datos estructurados salen de ahí.

```ts
type GameStatus = "Disponible" | "Beta" | "Prueba cerrada" | "En desarrollo";
type Game = {
  slug: string; name: string; genre: string; status: GameStatus;
  tagline: string; description: string[]; features: string[];
  image: string; imageAlt: string; platforms: string[];
  playUrl?: string;       // sin enlace confirmado no hay botón «Jugar»
  audience: string; adsAllowed: boolean;
};
```

### Textos aprobables (salen de los propios juegos)

**ORBI DASH** · Runner infinito 3D · **Prueba cerrada** en Google Play
- Frase: «Corre · Esquiva · Sobrevive.»
- Descripción: FOTON corre por un multiverso donde la pista se dobla, se invierte y cambia de reglas. 20 mundos, jefes gigantes y ocho evoluciones que se ganan jugando bien.
- Características: 20 mundos con reglas propias · dos guardianes, ORBI FOTON BABY y ORBI FOTON JUNIOR · jefes multiversales · funciona sin internet en Android.
- Sin `playUrl` hasta que Victor lo autorice. No escribas fecha de lanzamiento. En textos visibles no menciones el tipo de archivo de los personajes.
- Imagen: `/assets/games/orbi-dash.webp`. `adsAllowed: true`.

**ORBI Energy Swarm** · Enjambre táctico · **Beta**
- Descripción: guía a Orbi Foton y a su enjambre de recolectores, reúne energía cristalizada y resiste a parásitos y drones en seis biomas cambiantes.
- Características: seis formaciones · seis biomas · modo de puntaje · teclado, mouse o pantalla táctil · español e inglés.
- `playUrl`: en su repositorio aparece `https://orbi-energy-swarm-three.vercel.app/`. Confirma con Victor que sea el correcto y que abra.
- Imagen: `/assets/games/orbi-energy-swarm.webp`. `adsAllowed: true`.

**ORBI Nexus Serpent** · Arcade de energía · **Beta** (confirmar estado)
- Descripción: una chispa solar despierta en la Red Vital y crece absorbiendo orbes hasta convertirse en un Guardián de Luz.
- Características: cuatro modos (Red Vital, Supervivencia Nexus, Nexus Assault y Vital Flow) · guardianes con energía solar, hídrica, eólica, térmica, magnética y atómica.
- Imagen provisoria: `/assets/games/orbi-nexus-serpent.webp`. `adsAllowed: true`.

**ORBI Blocks Kids** · Construcción libre para niños de 3 a 8 años · estado por confirmar
- Frase: «Imagina. Construye. Juega.»
- Descripción: bloques digitales para crear sin apuro, sin vidas ni temporizadores. Lo construido se guarda en el mismo dispositivo.
- Características: sin registro · sin publicidad · zona para adultos.
- **`adsAllowed: false` siempre.** Su ficha no lleva anuncios, medición publicitaria ni enlaces a redes. Pon un aviso para madres, padres y cuidadores.
- Imagen: `/assets/games/orbi-blocks-kids.webp`.

**ORBI Nexus Chess** · Ajedrez del multiverso ORBI · **En desarrollo**
- Descripción: ajedrez con una academia de siete misiones y partida local o contra dos niveles de IA.
- Le falta bastante. Va al final, sin botón de jugar y sin fecha.
- Imagen: `/assets/games/orbi-nexus-chess.webp`.

### Cada ficha
Imagen grande, frase, estado visible, descripción original de 250 a 400 palabras, características, cómo se juega, plataformas, dos o tres capturas reales, preguntas frecuentes, enlace a privacidad y «Otros juegos de ORBI». Sin puntajes ni reseñas inventadas.

### Proyectos antiguos
Grid Defense, Survival Protocol, Life, Blocks y Legends pasan a un bloque breve al final de `/juegos`, titulado «Ideas en el laboratorio», con el rótulo «Concepto». No los borres de los datos.

---

## 7. Diseño

**Se conserva:** fondo azul noche, luces cian y violeta, un color por división, tono espacial. Lee `docs/ORBITRON_VISUAL_FOUNDATION.md`.

**Se corrige:**
- **Letra:** Inter para leer y Orbitron solo en el logo y títulos cortos. Cuerpo de 16 a 18 px; etiquetas de 13 px como mínimo. Nada bajo 12 px. Aloja las fuentes en el sitio, solo con los pesos usados.
- **Mayúsculas espaciadas:** solo en etiquetas de una a tres palabras.
- **Aire:** una idea por sección, ancho de lectura de 65 a 75 caracteres, separación vertical pareja.
- **Brillos:** uno por sección como máximo. El brillo destaca lo importante; no es el fondo de todo.
- **Tarjetas:** no todo va en caja. Alterna secciones con imagen, texto y listas.
- **Imágenes:** reales y nítidas. Ninguna con letras generadas por IA.
- **Movimiento:** suave y breve (150 a 300 ms). Respeta `prefers-reduced-motion`. Elimina la pantalla de carga: el contenido debe verse de inmediato.
- **Botones:** un solo botón principal por sección, de 44 px de alto como mínimo.
- **Teléfono primero:** diseña en 360 y 390 px y luego amplía. El menú móvil se cierra con Escape y al elegir una opción.

**Textos:** español de Chile, frases cortas, sin tecnicismos ni frases vacías como «potenciamos sinergias». Estados permitidos en todo el sitio: Disponible, Beta, Prueba cerrada, En desarrollo y Concepto. Un producto sin enlace, demo ni captura es «Concepto».

---

## 8. Requisitos técnicos

### 8.1 Páginas con contenido real en el HTML
Mantén React y Vite. Genera el HTML de cada ruta al compilar con `react-dom/server` en un script propio y actívalo en el navegador (`hydrateRoot`). Prueba de aceptación: `curl` a cada dirección debe devolver su título, su H1 y todos sus párrafos sin ejecutar JavaScript.

### 8.2 Preparado para Cloudflare Pages
- El sitio debe quedar 100 % estático en `dist/`, sin depender de `server.ts`.
- Agrega `_redirects` y `_headers` (caché larga para archivos con huella, cabeceras de seguridad y CSP que permita solo lo que se usa). Mantén `vercel.json` funcionando mientras tanto.
- Ningún archivo puede superar 25 MB. Comprime los videos a menos de 4 MB, con imagen de portada, y cárgalos solo al tocar «Reproducir».
- La dirección del sitio vive en **una sola constante** (`SITE_URL`). Canónicas, sitemap, `robots.txt` y datos estructurados salen de ella. Hoy es `https://orbiecosystem.vercel.app`; cuando Victor compre el dominio se cambia en un solo lugar. No escribas un dominio que todavía no exista.

### 8.3 Foton Prime
Reemplaza el chat por una guía de preguntas frecuentes con respuestas escritas, y dilo tal cual: «Guía de ORBI». No simules una inteligencia artificial. Un chat real se verá después, con límite de uso y costos aprobados por Victor.

### 8.4 Buscadores y redes
Título y descripción únicos por página, canónica, sitemap generado desde las rutas, una imagen social de 1200×630 por juego y una general. Datos estructurados: `Organization`, `WebSite`, `BreadcrumbList` y `VideoGame` solo con datos reales, sin valoraciones.

### 8.5 Accesibilidad
WCAG 2.2 nivel AA: contraste, foco visible, orden de títulos, textos alternativos, «Saltar al contenido», uso completo con teclado y zoom al 200 % sin cortes.

### 8.6 Metas medibles

| Medida | Meta |
|---|---|
| Lighthouse en teléfono: rendimiento | 90 o más |
| Lighthouse: accesibilidad, buenas prácticas y SEO | 95 o más |
| LCP / CLS / INP | < 2,5 s / < 0,1 / < 200 ms |
| JavaScript inicial comprimido | < 110 KB |
| Descarga inicial de la portada | < 900 KB |
| Alto de la portada en 390 px | 9 pantallas o menos |
| Desborde horizontal entre 320 y 1920 px | Ninguno |
| Errores en consola y enlaces rotos | 0 |

### 8.7 Pruebas automáticas
Playwright en 360×800, 390×844, 768×1024, 1366×768 y 1920×1080: cada ruta abre, tiene un solo H1, no se desborda, no da errores y todos sus enlaces responden. Revisión con axe. Deja `npm test` como comando único y capturas de cada página en el PR.

---

## 9. Fases

| Fase | Contenido | Termina cuando |
|---|---|---|
| 1 | Sección 3, `SITE_URL`, rutas y HTML generado al compilar | `curl` muestra el contenido de cada página |
| 2 | Sistema visual, menú, pie de página y portada nueva | La portada cumple las metas en teléfono |
| 3 | `/juegos` y las cinco fichas | Los datos salen de `games.ts` y no hay botones sin destino |
| 4 | Las otras cinco divisiones y `/nosotros` | Un solo relato de seis divisiones en todo el sitio |
| 5 | Contacto, privacidad, términos y 404 | Victor aprueba los textos legales |
| 6 | Rendimiento, accesibilidad, pruebas y archivos para Cloudflare | Todas las metas de 8.6 en verde |

---

## 10. Legal y anuncios

- **Privacidad:** redacta un borrador que diga exactamente lo que el sitio hace hoy. Separa el sitio, cada juego y Blocks Kids. Revisa la ley chilena de datos personales (19.628 y la reforma 21.719) en la fuente oficial. Márcalo «Borrador para revisión legal» en el PR, no en la página.
- **Términos:** uso del sitio y de los juegos, propiedad de ORBI Ecosystem SpA y contacto.
- **Contacto:** no hagas un formulario falso. Usa un correo de la empresa cuando Victor lo entregue; hasta entonces, el dato queda pendiente.
- **Cookies:** si no hay medición ni anuncios, no pongas aviso de cookies.
- **AdSense:** no agregues código, espacios vacíos de publicidad ni `ads.txt` con datos inventados. Solo deja un componente apagado que respete `adsAllowed`. Se enciende cuando Google apruebe el sitio y Victor entregue su código.
- La página no debe decir que los juegos tienen o no tienen anuncios, salvo Blocks Kids, que no los lleva.

---

## 11. Preguntas para Victor (agrúpalas en el primer PR)

1. ¿Qué correo de contacto se publica?
2. ¿Cuáles son los enlaces reales de YouTube y LinkedIn, si existen?
3. ¿Qué enlace para jugar tiene cada juego, y cuáles se pueden abrir al público ya?
4. ¿Qué estado tienen Nexus Serpent y Blocks Kids?
5. ¿Qué productos de Corporate y Development funcionan de verdad y se pueden mostrar?
6. ¿Qué servicios de Instalaciones se ofrecen hoy, y en qué zonas?
7. ¿Qué dos o tres líneas quieres que cuenten quién eres?
8. ¿El logo tiene una versión con fondo transparente?

---

## 12. Lista final antes de comprar el dominio

- [ ] Las seis fases aprobadas y todas las metas en verde
- [ ] Ningún texto de relleno, botón sin destino ni dato inventado
- [ ] Privacidad, términos y contacto publicados
- [ ] Los juegos abren y se juegan desde su ficha en un teléfono real
- [ ] El sitio se ve completo sin JavaScript
- [ ] El sitio compila y funciona como carpeta estática
- [ ] Cambiar `SITE_URL` actualiza todo el sitio
- [ ] Victor revisó la vista previa en su teléfono y en su computador

Al terminar cada fase entrega: enlace de vista previa, capturas en teléfono y computador, tabla de metas medidas, archivos cambiados, problemas que ya existían y problemas nuevos.
