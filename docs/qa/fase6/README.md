# Fase 6 — Preparación de lanzamiento
27 de diciembre de 2026 · Rama feature/orbi-web-phase6-release-readiness · base Phase 5 99a764cab4ca8a6a57f776ea7c789271e2b5d228.

## Resultados
Lighthouse 12.8.2, Chromium Headless Shell 141, simulación móvil, servidor de pruebas con gzip; comparación contra el dist de fase 5 en el mismo tipo de servidor. Los datos son de laboratorio y no métricas de visitas reales.

| Métrica | Fase 5 | Fase 6 (última corrida completa) | Meta |
|---|---:|---:|---:|
| Rendimiento | 83 | 98 | ≥90 |
| Accesibilidad / buenas prácticas / SEO | 100/100/100 | 100/100/100 | ≥95 |
| LCP | 4,38 s | 2,19 s | <2,5 s |
| CLS | 0,0117 | 0,0000 | <0,1 |
| TBT (laboratorio; no INP) | 0 ms | 0 ms | — |
| Transferencia Lighthouse | 953.905 B | 525.593 B | <900.000 B |
| JS inicial gzip | 109,2 KB | 77.785 B | <110 KB |

Primera medición sin compresión de fase 5: 63, LCP 7,43 s, 1.530.814 B. No se utiliza como comparación directa con gzip. El LCP varió entre 2,19 y 2,74 s; una corrida falló al capturar fotogramas (NO_SCREENSHOTS, sin puntuación de rendimiento) y otra completa previa a la precarga final obtuvo 95. Se requiere monitorización real y repetir medición en el dominio de producción. INP no se certifica con Lighthouse ni con TBT.

QA de navegador: 20 rutas (incluye 404) × 6 resoluciones: 120/120 sin desbordamientos, errores de consola, imágenes fallidas, solicitudes externas automáticas, errores de anclajes ni discrepancias de estado. 40/40 auditorías axe de etiquetas WCAG 2/2.1/2.2 A/AA sin infracciones detectadas, después de corregir contraste en competencia. Auditoría automatizada no equivale a certificación WCAG. Portada 390 × 844: 4.655 px (5,52 pantallas); carga en frío Playwright 363.121 B antes de la precarga final de fuentes (Lighthouse final 525.593 B). Menú, Escape, presentación, muestras Sleep, extracto Academy, contacto con copia, rutas sin JS, 404, 301 y solicitudes de rango verificadas. 40 capturas de pantalla adjuntas (todas las rutas a 390 y 1366 px). Los tres destinos públicos oficiales de Energy Swarm, Nexus Serpent y Blocks Kids devolvieron HTTP 200. Los enlaces internos se comprobaron por existencia de archivos y anclas; las redes externas y repos privados no se vuelven a certificar en esta fase.

## Cambios
- React: shell compartido y entradas independientes de inicio, interiores y competencia; HTML prerenderizado y preloaded por ruta; sin cargar código de las otras entradas al inicio.
- CSS: búsqueda Tailwind limitada a src (CSS inicial reducido de 319 a 160 KB sin comprimir); imagen hero responsive, portales con lazy loading, miniaturas de los cuatro juegos. Imagen social general de 1200×630 derivada del arte existente y metadatos únicos; se mantiene SITE_URL.
- Accesibilidad: menú móvil y presentación disponibles sin JS, contraste de textos de competencia ajustado sin cambiar contenido. Se mantiene el estado noindex preexistente de contacto/privacidad/términos y 404.
- Multimedia: presentación MPEG4 H.264/AAC optimizada (2.265.795 B, poster real), video de Academy <4 MB. Originales intactos en archive/media; cuatro clips históricos no enlazados y el MP4 falso de AccessDenied quedan fuera de dist. Audio Sleep conservado, sin autoplay. No se generaron nuevas afirmaciones ni contenido musical. La presentación conserva su pista de audio; no se ha podido escuchar/transcribir aquí, por lo tanto no se certifican subtítulos ni audiodescripción.
- Seguridad: CSP corporativa, headers básicos, caché inmutable de los bundles con hash, favicon liviano, _headers + _redirects, compatibilidad estática Cloudflare Pages. DOCS se conserva como demo separada y se exceptúa de CSP corporativa para no romper su funcionamiento; requiere auditoría propia. No se crearon servicios, cookies, dominios, ni credenciales.
- Pruebas: dependencias de desarrollo Playwright y axe-core; scripts para servidor de QA estático, test estático y matriz de navegador. Sin nuevas dependencias de producción.

## Reproducir
Node 22+; npm ci; npx playwright install chromium; npm run lint; npm test.
En entornos con Chromium provisto por separado, exportar CHROMIUM_PATH. Para revisar headers localmente: npm run build; node scripts/release-server.mjs. Los archivos QA y capturas son evidencia de laboratorio; Cloudflare todavía no se ha desplegado. No promover a producción sin aprobación; al contratar dominio cambiar SITE_URL y validar canonical/sitemap, headers y medios en el hosting definitivo. Revisión legal y verificación manual WCAG/zoom y subtítulos pendientes.
