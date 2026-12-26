# Fase 1 — Fundación estática y rutas
26-12-2026 · Base GitHub: `feature/orbi-games-division` / `09d7b5950fc45d249aa549cdbd3e517a38c11381`.

Se conserva el estilo ORBITRON (azul noche, cian y violeta) y material audiovisual original ya incluido. No es el cierre del refinamiento visual; ese trabajo continúa en fase 2 tras aprobación.

## Verificaciones
- Base: `npm run lint` y `npm run build` pasaban; JS gzip 123,27 kB, CSS gzip 34,12 kB.
- Nueva versión: `npm test` pasa y genera 20 HTML (19 rutas + 404). Cada ruta tiene título, exactamente un H1, párrafos reales, canónica y enlaces internos que existen en la distribución. Test local 301 y 404, robots y sitemap pasan.
- Playwright + Chromium headless local (fuentes remotas desactivadas para reproducibilidad): 100 combinaciones, 20 páginas × 5 viewports (360×800, 390×844, 768×1024, 1366×768, 1920×1080). Cero excepciones JS y cero desbordes horizontales en esas combinaciones. Menú móvil abre y cierra con Escape. No se ejecutó Lighthouse, axe ni medición de Core Web Vitals.
- Portada en 390×844: altura 6520 px / 844 = 7,73 pantallas. JS gzip 87,51 kB; CSS gzip 32,40 kB (medición de Vite).
- Sin dependencias nuevas en el proyecto, sin datos personales, enlaces de juego no autorizados ni promesas de lanzamiento, sin anuncios. No se actualizó main.
- El script tsx CLI falló inicialmente con EPERM por IPC del entorno; se corrigió usando `node --import tsx`. La descarga de Chromium de Playwright respondió HTTP 403; se ejecutó Playwright con un binario Chromium empaquetado temporal fuera del proyecto.
- Páginas legales/contacto: contenido mínimo informativo no indexable, sin formulario ni canal inventado; revisión legal y texto definitivo reservados a fase 5. No se declara conformidad legal ni aprobación AdSense.
- Pruebas de rendimiento, fuentes propias, compresión de videos y seguridad/headers completas quedan para fases 2 y 6. El panel administrativo anterior ya no se incluye en el reproductor público; se retiró de la compilación el servidor de chat.

## Capturas reales de la compilación
![Portada escritorio 1366×768](./ORBI_Fase1_1366.jpg)
![Portada móvil 390×844](./ORBI_Fase1_390.jpg)
![Juegos en móvil](./ORBI_Fase1_Juegos_390.jpg)

No publicar a producción. Vercel Preview únicamente.
