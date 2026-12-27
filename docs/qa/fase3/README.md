# ORBITRON Fase 3 — Game System
Base aprobada `ee08acc29c801c3d9e3084d8abc6b92f3e3353e5` (fase 2). Árbol base comprobado `630ff7183dbbdcf2b68d438583aa2e700437c5ee`.

## Alcance
- Se mantiene la portada de cuatro juegos aprobada; el catálogo incluye cuatro fichas principales y ORBI Nexus Chess separado como proyecto en desarrollo.
- Cinco fichas con identidad cromática, descripción original de 250–400 palabras, características, plataforma, estado, guía, galería de capturas reales, preguntas frecuentes, privacidad y navegación relacionada.
- El propietario confirmó las URLs públicas de Energy Swarm, Nexus Serpent y Blocks Kids y el estado beta de Serpent y Blocks Kids. Energy Swarm conserva beta, DASH prueba cerrada y Chess en desarrollo. Solo los tres juegos autorizados ofrecen botón de jugar.
- Las imágenes de galería de Swarm, Serpent y Blocks Kids proceden de las aplicaciones web oficiales, consultadas el 26-12-2026. Chess: prototipo público, sin enlace de lanzamiento en la web corporativa. DASH: demostración V25 (0.25-demo, 13 mundos) ejecutada a partir del repositorio privado del propietario; imágenes del hangar, introducción y partida. No se copió código, claves ni binarios del juego a este repo. Las fichas distinguen el diseño de 20 mundos descrito en el encargo de la demo que ilustran las capturas. Se excluyó una captura duplicada de Swarm; su ficha contiene dos capturas verificadas del Nexus y los modos (no se consiguió una captura de partida suficientemente estable para el artículo). No se generaron escenas sustitutivas con IA. WebP para galerías; JPEG 1200×630 de material existente para Open Graph y Twitter.
- Blocks Kids: sin publicidad, cuentas ni vínculos a redes sociales; nota para cuidadores y enlace de privacidad. El texto describe el compromiso del proyecto, no certificación externa de su aplicación.
- Se conservan las seis divisiones, navegación, estética de fase 2, rutas de competición y contenido existente fuera de juegos. No se cambiaron los repositorios de juegos ni se añadieron nuevas dependencias.

## QA
- `npm run lint`: exit 0, TypeScript. Primera ejecución detectó importación faltante de ArrowRight en SitePages (corregida y repetida).
- `npm test`: exit 0; build de Vite (JS 93,78 KB y CSS 38,77 KB gzip), 19 páginas prerenderizadas, 404 HTTP, redirección 301, sitemap, robots, H1, canonical, links de rutas y archivos, longitud editorial, galería, estados, enlaces autorizados, política infantil y metadatos de juego. Advertencia de npm preexistente: `Unknown env config "http-proxy". This will stop working in the next major version of npm.`.
- Chromium/Playwright: 20 páginas × 6 tamaños (320×720, 360×800, 390×844, 768×1024, 1366×768, 1920×1080), 120 casos. Se verifican H1 único, carga de imágenes incluso las diferidas, anclas internas, errores JS, ancho y estado HTTP del servidor local. La página 404 se sirve como archivo durante la prueba visual; la prueba HTTP del proyecto valida 404 real. Interacciones de cinco fichas: FAQ ratón y teclado, enlace a galería, CTA correcto, movimiento reducido. Se comprobó visualmente la jerarquía, legibilidad y portadas; no es una certificación WCAG/Lighthouse.
- Tres destinos públicos de juego respondieron HTTP 200; no certifica su estabilidad completa ni reemplaza QA individual de los juegos.
- ECC: frontend-design-direction, frontend-patterns, frontend-a11y, verification-loop.
- Sin nuevos anuncios, rastreadores, audio ni clips en esta fase. Los clips de gameplay no se integraron porque no se obtuvo una grabación verificada suficientemente estable.
- El PR es de revisión; no debe fusionarse ni publicarse en producción sin aprobación.

## Archivos
- `src/content/games.ts`: registro editorial y medios; fuente de verdad.
- `src/content/routes.ts`: descripciones SEO de fichas.
- `src/components/GamePages.tsx`: catálogo, ficha y tarjetas relacionadas.
- `src/components/SitePages.tsx`: delegación de las rutas de juego.
- `src/orbitron-premium.css`: estilos adaptables y movimiento reducido, aislados de competición.
- `src/seoMetadata.ts`: imágenes sociales y breadcrumbs del catálogo/fichas.
- `scripts/test-static.ts`: pruebas de regresión y contrato editorial.
- `public/assets/games/{gallery,social}`: medios optimizados.
- `docs/qa/fase3`: contrato, evidencias visuales y resultados.
