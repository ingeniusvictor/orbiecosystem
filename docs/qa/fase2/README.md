# ORBITRON Fase 2 — Sistema visual y portada
Base verificada: `093b67616208cfb4abcf01012fef514abf7ae385` (fase 1). El árbol local de partida coincidió con el árbol remoto `f574c9ef2b6f350d4dfaa24b97be9ccecff5734a`.
## Resultado
- Portada corporativa: núcleo energético original, identidad ORBI y CTAs solicitadas; seis portales con un acento por división; DASH destacado y Swarm/Serpent en composición editorial; caso PVMetrics con vínculo al perfil y escenario sintético rotulado; principios, contacto y FAQ.
- Las seis rutas tienen tratamiento visual propio. En Game System, cuatro imágenes originales de los juegos forman un mosaico navegable. Nexus Chess se mantiene en el catálogo después de los cuatro.
- Capturas actualizadas del guardián de `https://orbi-nexus-serpent.vercel.app/` y constructor 3D de `https://orbi-blocks-kids.vercel.app/` (26-12-2026): escenas visibles obtenidas del sitio publicado, recorte de presentación sin controles irrelevantes, convertidas a WebP. Las imágenes DASH, Swarm y Chess siguen siendo las existentes. Sin tocar los repos de juegos ni añadir enlaces de lanzamiento.
- Núcleo y cinco imágenes de división generados para esta web como ilustraciones conceptuales sin texto; no son fotos de instalaciones, clientes o productos reales. El destacado PVMetrics etiqueta su imagen conceptual y conduce a contenido verificable.
- Tipografía local Inter y Orbitron; Space Grotesk y JetBrains Mono locales conservan las fuentes originales de competición. Fuentes OFL, licencias adjuntas. Logo original optimizado de JPEG a WebP.
- Animaciones de interacción de 200–300 ms, sin autoplay, fondos estáticos; reducción de movimiento respetada. Se conserva el reproductor de la presentación por clic.
## Verificación
- `npm run lint`: exit 0 (tsc).
- `npm test`: exit 0; build, 19 rutas prerenderizadas, 404, robots, sitemap y redirección 301. JS 87,98 KB y CSS 36,88 KB gzip según Vite.
- Advertencia preexistente del entorno npm: `Unknown env config "http-proxy". This will stop working in the next major version of npm.` No error de compilación.
- Chromium/Playwright: 20 páginas × 5 viewports (360×800, 390×844, 768×1024, 1366×768, 1920×1080), 100 casos; 0 desbordamientos horizontales, H1 duplicados, excepciones JS o imágenes img rotas detectados. Portada 4520 px / 844 = 5,36 pantallas (meta ≤ 9).
- Interacciones: menú móvil y desktop (Escape, foco, navegación), FAQ, apertura y cierre modal de video, 4 enlaces del mosaico, preferencia de movimiento reducido. Contraste y composición revisados visualmente. No equivale a auditoría completa de Lighthouse/WCAG.
- ECC: `frontend-design-direction`, `frontend-patterns`, `frontend-a11y` y `verification-loop`. Evidencia JSON validada por el comprobador de ECC.
- Revisión de diff: sin rutas de competición modificadas ni datos privados, claves o nuevas dependencias. No se publicaron cambios de producción.
## Archivos
- `src/components/{HeroSection,Header,Footer,SeasonOneEcosystem,FotonPrimeSection,HomeShowcase,DivisionVisual,SitePages}.tsx`: composición, navegación y secciones corporativas.
- `src/App.tsx`, `src/main.tsx`, `src/index.css`, `src/orbitron-premium.css`: integración y estilos aislados de la web corporativa; fuentes directas locales.
- `src/content/games.ts`: textos alternativos actualizados de dos imágenes; estados y URLs permanecen intactos.
- `public/assets/orbitron`, `public/assets/fonts`, `public/assets/games/orbi-{nexus-serpent,blocks-kids}.webp`: imágenes optimizadas y licencias.
- Este directorio: contrato, capturas y resultados.
## Límites de fase 2
Las fichas y páginas de división mejoran visualmente, pero su expansión de contenido, capturas adicionales, enlaces de juego confirmados, audio original de Sleep Frequencies, datos de contacto/legal y auditoría final de rendimiento pertenecen a fases 3–6. No se presenta el perfil de competición como un software comercial listo ni se inventan estados. Sin merge a main ni despliegue de producción.
