# ORBI Web Fase 4 — Validación local
- 16 fichas editoriales: 6 Development, 8 Corporate, 2 Instalaciones; Academy con 8 publicaciones y gráfico de prueba, Development con 2 publicaciones adicionales, enlaces de fuentes y 3 muestras Sleep. Nosotros integra las seis divisiones.
- Capturas comprobables de PVMetrics, DOCS, 3D Motion, Solar Quote; extracto sin audio EP007; tres fragmentos originales de la colección Sleep.
- npm run lint y npm test: correcto. 19 rutas HTTP 200, 301 canónica legada, 404, sitemap, robots, fuentes y activos referenciados. Fichas de juegos y reglas existentes conservadas.
- Chromium: 120 comprobaciones (20 rutas × 6 viewports), 0 errores; audio y video por acción del visitante, teclado y cierre, solo un audio activo, reducción de movimiento.
- Inspección visual: portadas y contenido de seis páginas en 390 y 1366 px; Corporate en 320/360/768/1920; capturas de los reproductores. No certificación WCAG.
- JS principal 102,81 kB gzip, CSS 40,98 kB gzip; sin dependencias nuevas. Los medios audiovisuales no se descargan inicialmente.
- Competición y juegos: sin cambios de código/contenido específico. Sin promoción a producción. Fase 5 de contacto/legales y Fase 6 de lanzamiento siguen pendientes.
- DESIGN.md, PRODUCT_SOURCES.md, evidence.json y qa-results.json documentan la revisión. Habilidades ECC frontend-design-direction, frontend-patterns, frontend-a11y y verification-loop consultadas (26 dic 2026).
