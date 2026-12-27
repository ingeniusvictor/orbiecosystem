# Fase 5 — Contacto, Privacidad, Términos y 404
**Borrador para revisión legal**. Revisión de código y QA local; debe aprobar Victor antes de pasar a Fase 6. No desplegar a producción.

## Cambios
- src/content/contact.ts: único registro de perfiles públicos autorizados y ocho motivos de contacto con texto sugerido.
- src/components/InstitutionalPages.tsx: contacto funcional, canales externos, privacidad específica del sitio/demo/cinco juegos, términos y 404 útil; copia opcional, sin formulario remoto ni datos personales.
- src/components/SitePages.tsx: asignación de rutas. src/components/Footer.tsx y src/App.tsx: canales públicos en pie (excluidos en fichas de juegos); la ruta desconocida usa la ruta canónica 404 para hidratación correcta incluso bajo /juegos/.
- src/content/routes.ts y src/seoMetadata.ts: descripciones y perfiles públicos sameAs de la organización, conservando noindex preexistente para las rutas institucionales; sin modificar SITE_URL.
- src/orbitron-premium.css: estilos ORBITRON responsivos, foco, acentos y lectura. scripts/test-static.ts: regresión estática de contacto, legales y 404. scripts/qa-phase5.py: prueba de navegador reproducible con Python Playwright; CHROMIUM_PATH opcional y AXE_JS opcional.
- docs/qa/fase5: contrato, fuentes, capturas y resultados. Sin cambio específico de fichas de juegos, divisiones o concurso; sin dependencia nueva, anuncios, ads.txt, ventas, rastreadores o datos privados.

## Pruebas y metas
| Prueba | Resultado |
|---|---|
| npm run lint | PASS |
| npm test | PASS: 19 rutas SSR, 301, 404, cinco juegos, portfolios, medios, enlaces legales y públicos |
| 20 rutas × seis pantallas (320, 360, 390, 768, 1366, 1920) | 120/120, sin errores JS/consola, H1 duplicado, ancla inválida, imagen rota o desborde |
| axe-core 4.10.3, WCAG tags 2 A/AA, 2.1 A/AA, 2.2 AA; 4 páginas a 1366 | 0 infracciones detectadas (no certifica conformidad WCAG completa) |
| Contacto | selección por teclado, copia real, fallback manual simulado, sin solicitudes externas ni almacenamiento de mensajes |
| Privacidad | anclas correctas; Blocks Kids sin enlaces sociales directos |
| 404 | respuesta HTTP 404 local real, navegación de recuperación y sin error de hidratación |
| Sin JavaScript | contacto externo y regreso desde 404 disponibles |
| Preferencia de movimiento reducido | PASS |
| JS inicial gzip | 109,21 kB (meta <110); CSS gzip 42,43 kB |
| Rendimiento Lighthouse, CWV, presupuestos de portada, móviles físicos | Fase 6, aún no calificados |
| Publicación | solo vista previa de fase, sin producción |

En la primera ejecución, el test SSR comparó el atributo HTML `readonly` con capitalización incorrecta; se ajustó a la salida de React `readOnly` (no fallo de ejecución del sitio). La primera ejecución del navegador exigió bibliotecas Chromium SwiftShader en el entorno de QA; después una prueba completó los checks pero falló al cerrar el segundo contexto en modo single-process. Se corrigió el runner y se repitió la suite completa con éxito. Aviso de npm preexistente: `npm warn Unknown env config "http-proxy". This will stop working in the next major version of npm.` No errores de la compilación final ni de navegación.

Pruebas realizadas con Chromium 138, Playwright y axe-core. Red local observada: cero solicitudes a otros orígenes en las cuatro páginas institucionales durante carga inicial. Los enlaces de terceros son destinos oficiales verificados por sus identidades conectadas; no se envió ningún mensaje ni se inició sesión en Meta. No se ha verificado la política de cada binario desplegado. Revisión legal y migración a dominio propio pendientes.

Referencias: DESIGN.md y LEGAL_SOURCES.md; evidencia visual e interacciones en evidence.json / qa-results.json. Habilidades ECC frontend-design-direction, frontend-patterns, frontend-a11y y verification-loop consultadas.
