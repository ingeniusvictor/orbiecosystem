# Fase 4 — Registro de evidencia editorial
Revisión: 26 de diciembre de 2026. Se inventariaron 38 repositorios de la cuenta ORBI y se consultaron 21 README recuperables, además de ramas de desarrollo, contenido del sitio anterior y archivos propios. Los estados de esta fase son conservadores: **En desarrollo** significa que se verificó documentación/una implementación, no que el producto esté disponible comercialmente. **Concepto** significa que la evidencia consultada no permite confirmar una implementación apta para uso público.

## Repositorios
Identificadores de blob README (no son necesariamente commits). Enlaces a documentación pública y a ramas consultadas.

| Repositorio | Evidencia README | SHA del blob |
|---|---|---|
| orbi-omnivoice-android | [README](https://github.com/ingeniusvictor/orbi-omnivoice-android/blob/main/README.md) | `29262f8cf94aefc862cad05152c5e843417ce20d` |
| orbi-voice-studio-ia | [README](https://github.com/ingeniusvictor/orbi-voice-studio-ia/blob/main/README.md) | `7a2bab761b965f93c859ac8b1e6dc1b5d24cdfd7` |
| lumia-motion-lab | [README](https://github.com/ingeniusvictor/lumia-motion-lab/blob/main/README.md) | `a4dd9c892a3fe028d564ebc336a2de0a3c6f54c4` |
| orbi-agent-kit | [README](https://github.com/ingeniusvictor/orbi-agent-kit/blob/main/README.md) | `fbf288bf6e503aed2e435ba99ef2dffd23b4b7b8` |
| orbi-edge-mesh | [README](https://github.com/ingeniusvictor/orbi-edge-mesh/blob/main/README.md) | `76371b72eea0e521458a4df9b6b56fa724f659f9` |
| orbi-3d-motion-studio | [README](https://github.com/ingeniusvictor/orbi-3d-motion-studio/blob/main/README.md) | `01aa4aad165d3f22be51ec16c1a008f9dd247dc6` |
| orbi-creative-studio | [README](https://github.com/ingeniusvictor/orbi-creative-studio/blob/main/README.md) | `c26076348f622122a7d9b32047c789f29a374684` |
| orbi-pvmetrics-build-week | [README](https://github.com/ingeniusvictor/orbi-pvmetrics-build-week/blob/master/README.md) | `e0c23caa5dacb0f7a866a4087eb539c7874e38e0` |
| orbi-comander-ia | [README](https://github.com/ingeniusvictor/orbi-comander-ia/blob/main/README.md) | `78a11759c23f19ebf5f97ba0bcba646e7248f8cc` |
| orbi-chatbox-ia-core | [README](https://github.com/ingeniusvictor/orbi-chatbox-ia-core/blob/main/README.md) | `caf060dfd38556d8bdf940d0f88892e896877612` |
| orbi-sentinel-ia | [README](https://github.com/ingeniusvictor/orbi-sentinel-ia/blob/main/README.md) | `034aefc26e1cbe5b64c863adeb0d8f72708b73c8` |
| orbi-pos-core | [README](https://github.com/ingeniusvictor/orbi-pos-core/blob/main/README.md) | `8ea934df36ed457007185eb0c04e44972e12d788` |
| orbi-condo-pc2 | [README](https://github.com/ingeniusvictor/orbi-condo-pc2/blob/main/README.md) | `ca8a235fc86a4c56cfb42305fff18f36521c7f7b` |
| orbi-solar-quote | [README](https://github.com/ingeniusvictor/orbi-solar-quote/blob/main/README.md) | `ce187844dffd6204a4222001737d8e2b28a02458` |
| orbi-te-studio | [README](https://github.com/ingeniusvictor/orbi-te-studio/blob/main/README.md) | `19b83f2fd44e77578069053a612c2a4b80922faa` |

### Ramas verificadas
- orbi-chatbox-ia-core: [feature/0k-36-commercial-hardening](https://github.com/ingeniusvictor/orbi-chatbox-ia-core/tree/feature/0k-36-commercial-hardening) · README `d9694effa260fab86162eb9ed3db2789c2cc403c`.
- orbi-te-studio: [feature/te1-foundation](https://github.com/ingeniusvictor/orbi-te-studio/tree/feature/te1-foundation) · README `977ad099883b13fcc4cfaf0ad72e482a76f3dfb7`.
- orbi-voice-studio-ia: [feat/ov-02-omnivoice-desktop-integration](https://github.com/ingeniusvictor/orbi-voice-studio-ia/tree/feat/ov-02-omnivoice-desktop-integration) · README `7a2bab761b965f93c859ac8b1e6dc1b5d24cdfd7`.
- orbi-edge-mesh: [feature/ecc-orbi-edge-pilot-certification-p8](https://github.com/ingeniusvictor/orbi-edge-mesh/tree/feature/ecc-orbi-edge-pilot-certification-p8) · README `76371b72eea0e521458a4df9b6b56fa724f659f9`.
- orbi-creative-studio: [feature/certified-desktop-pilot-artifacts-p1c65](https://github.com/ingeniusvictor/orbi-creative-studio/tree/feature/certified-desktop-pilot-artifacts-p1c65) · README `3f84975f3cda3a1bd8ec8a148f36a6b871c33990`.
- lumia-motion-lab: [feat/motion-r9-independent-lab-20261114](https://github.com/ingeniusvictor/lumia-motion-lab/tree/feat/motion-r9-independent-lab-20261114) · README `a4dd9c892a3fe028d564ebc336a2de0a3c6f54c4`.
- orbi-solar-quote: [feat/sq-04d-enertik-voltronic-presets](https://github.com/ingeniusvictor/orbi-solar-quote/tree/feat/sq-04d-enertik-voltronic-presets) · README `6485872cb8083fa97ae30aa7c28bd6983977daa0`. Se ejecutó la rama localmente para capturar su interfaz. El dominio de producción no fue verificado.
- ORBI DOCS IA: demo de interfaz en `public/orbi-docs/` de este repositorio. ORBI GEO: descripción y material de presentación en el sitio anterior, no evidencia de distribución.
- PVMetrics: ejecución local del repositorio público con escenarios sintéticos, sin datos de clientes. Ficha pública del mismo sitio conservada.
- Motion Studio: interfaz de beta pública observada sin cargar modelo. Voice: investigación local, sin licencia comercial acreditada. Creative Studio: no se atribuye a ORBI el trabajo previo del proyecto de código abierto. TE Studio: fundamento/propuesta, sin declaración de cumplimiento normativo.

## Redes sociales
Historial de publicaciones de Metricool para la marca ORBI Ecosystem, 1–26 dic 2026 (32 filas, algunas duplicadas entre plataformas y formatos). Se seleccionaron 11 enlaces; fechas corresponden al calendario del historial. No se copiaron métricas de audiencia ni se hizo inferencia de alcance o ventas. La evidencia EP006 diferencia velocidad de generación, precisión limitada y aislamiento de red no concluido.

| Plataforma | Fecha | Publicación |
|---|---|---|
| YOUTUBE | 2026-12-08 | [Publicación original](https://www.youtube.com/watch?v=Nc4BsxrdoI4) |
| FACEBOOK | 2026-12-24 | [Publicación original](https://www.facebook.com/reel/1889848502199091/) |
| FACEBOOK | 2026-12-23 | [Publicación original](https://www.facebook.com/reel/1706616850953822/) |
| FACEBOOK | 2026-12-22 | [Publicación original](https://www.facebook.com/reel/2354029372056485/) |
| FACEBOOK | 2026-12-20 | [Publicación original](https://www.facebook.com/reel/1483025489968869/) |
| INSTAGRAM | 2026-12-20 | [Publicación original](https://www.instagram.com/p/DhL7xN3lOyD/) |
| INSTAGRAM | 2026-12-20 | [Publicación original](https://www.instagram.com/p/DhLZhsUlNLa/) |
| INSTAGRAM | 2026-12-06 | [Publicación original](https://www.instagram.com/p/Dgm--tYkVJO/) |
| INSTAGRAM | 2026-12-05 | [Publicación original](https://www.instagram.com/p/DglR83AIzsY/) |
| INSTAGRAM | 2026-12-05 | [Publicación original](https://www.instagram.com/p/DglPltbI9Ad/) |
| INSTAGRAM | 2026-12-08 | [Publicación original](https://www.instagram.com/reel/DgtGCKJtYop/) |

## Recursos audiovisuales
- `pvmetrics.webp`: captura de Incident Copilot, ejecución local de PVMetrics, datos sintéticos.
- `docs.webp`: captura de la interfaz de trabajo de la demo DOCS incluida en el sitio; datos de ejemplo.
- `motion.webp`: captura de Motion Studio beta, visor vacío.
- `solar.webp`: captura de la rama de desarrollo de Solar Quote, sin cotización real.
- `academy-ep007.webp` y `academy-ep007.mp4`: fotograma y extracto de 8 s desde 0,5 s de **ORBI_EP007_Video_Final.mp4**, archivo creativo del propietario; video generado mediante IA, sin audio y con controles a demanda. Se enlaza la publicación original.
- `sleep-005.mp3`, `sleep-006.mp3` y `sleep-009.mp3`: fragmentos de 24 s desde 00:25 de ORBI Sleep Frequencies 005 (6:53), 006 (1:14:55) y 009 (5:05), archivos del propietario recuperados de su biblioteca. Fade de 1,5 s al comienzo y 3 s al terminar, MP3 estéreo 64 kbps; sin reproducción automática. `sleep-006.webp`: portada original **Orbe Cósmico de 852 Hz.png**. Las frecuencias se presentan como nomenclatura creativa, no medición ni indicación terapéutica. No se presenta un catálogo publicado completo.
- Otras portadas: arte ORBITRON previamente aprobado. Los proyectos sin captura segura se presentan editorialmente, sin maqueta engañosa.

## Decisiones pendientes de aprobación
Disponibilidad comercial por producto; autorizaciones de demo pública; alcance, cobertura, certificaciones y condiciones de instalación; biografía institucional adicional; datos de contacto/legal de la fase siguiente. La experiencia técnica personal del propietario orienta el discurso institucional, sin nombrar clientes o atribuir contratos de su empleador. No se publican pruebas privadas, registros con datos identificables, proyectos inexistentes ni repositorios vacíos.
