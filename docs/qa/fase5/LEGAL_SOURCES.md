# Fase 5 — Evidencia y revisión de privacidad
**Borrador para revisión legal.** Fecha de revisión: 27-12-2026. No es certificación de cumplimiento. Antes de lanzamiento, verificar el tratamiento real de cada distribución y proveedores y aprobar estos textos. No publicar contactos privados ni datos fiscales. No alterar la privacidad propia de aplicaciones en repositorios externos.

## Decisiones confirmadas por Victor
- Autorizó enlazar Facebook Orbi Ecosystem, Instagram @ingenius.victor y YouTube Ingenius Victor.
- Autorizó solicitudes de demostración y consultas por mensajes directos, y designó los mensajes privados de la página empresarial de Facebook para privacidad y contacto formal. Las tres identidades fueron verificadas en la cuenta de marca conectada de Metricool el 27-12-2026. No se publican IDs internos de cuenta, credenciales, correos personales o LinkedIn personal.
- URL canónica existente de Vercel, no dominio .cl aún sin verificar compra. No agregar correo ficticio. ORBI Ecosystem SpA, Rancagua, Región de O'Higgins, Chile, fundada en 2026, según base aprobada.
- No se creó CRM, formulario de envío, API, integración de agenda ni se enviaron mensajes. El enlace de Messenger usa el ID público de la página asociado a Facebook, se ofrece la página como alternativa; requiere plataforma externa según sesión. YouTube es únicamente canal de contenido.

## Revisión técnica
El sitio institucional React/Vite prerenderizado no tiene formulario, cuenta, anuncio, SDK social ni píxel de seguimiento propio. Enlaces externos, no embeds. Verificación de código y red local en QA. Vercel puede tratar registros técnicos de conexión; consultar sus condiciones. La herramienta de contacto presenta plantillas estáticas, copia solo por acción mediante portapapeles, no almacena ni transmite el texto. Las comunicaciones ocurren fuera del sitio. No se auditó un backend de mensajería o retención de Meta. La demo separada ORBI DOCS IA incluida en public/orbi-docs usa localStorage para documentos, preferencias y configuraciones IA; se advierte no introducir información privada ni claves. No se afirma que todas las versiones desplegadas de productos coincidan exactamente con main.

| Proyecto | Evidencia consultada | SHA de blob |
|---|---|---|
| orbi-dash | [src/privacidad.html](https://github.com/ingeniusvictor/orbi-dash/blob/main/src/privacidad.html) | `8eec08018d8bc81221143730f1badbffce490b91` |
| orbi-energy.swarm | [src/game/storage.ts](https://github.com/ingeniusvictor/orbi-energy.swarm/blob/main/src/game/storage.ts) | `98e7bb38a87f17fc2ca73580dd4ccd36ec519467` |
| orbi-energy.swarm | [src/game/runPersistence.ts](https://github.com/ingeniusvictor/orbi-energy.swarm/blob/main/src/game/runPersistence.ts) | `dbea6528a9aecaa46b224011d4cef3f4620f8ed9` |
| orbi-nexus-serpent | [src/components/NexusSerpentDemo.tsx](https://github.com/ingeniusvictor/orbi-nexus-serpent/blob/main/src/components/NexusSerpentDemo.tsx) | `ec3dfbbcbc6875f2c5e09cad6d6d181d26fb0628` |
| orbi-blocks-kids | [src/shared/persistence/indexedDb.ts](https://github.com/ingeniusvictor/orbi-blocks-kids/blob/main/src/shared/persistence/indexedDb.ts) | `ceac5b421b7b0a8e6ef3591c129b30aef4018051` |
| orbi-blocks-kids | [src/features/adults/AdultsView.tsx](https://github.com/ingeniusvictor/orbi-blocks-kids/blob/main/src/features/adults/AdultsView.tsx) | `23dd877cbd15ee799e9a92fab89b24718a24f09c` |
| orbi-blocks-kids | [src/App.tsx](https://github.com/ingeniusvictor/orbi-blocks-kids/blob/main/src/App.tsx) | `5db1e5a02bb51bb5ec8857ad3e9a693f0b92fbe0` |
| orbi-nexus-chess | [src/game.js](https://github.com/ingeniusvictor/orbi-nexus-chess/blob/main/src/game.js) | `9f5059030ab3e6bc96ae3fc061aefa016923d357` |
| orbi-nexus-chess | [src/nexus.js](https://github.com/ingeniusvictor/orbi-nexus-chess/blob/main/src/nexus.js) | `f373dd5b6d3a0e13ca8e4517df5ceb5ea4e4a2c0` |

- DASH: política específica consultada confirma registros locales y carga de archivo elegida en dispositivo. No se copia su declaración acerca de anuncios de una versión a otra; Android sigue en prueba cerrada.
- Energy Swarm: almacenamiento local documentado de récords/progreso/registros de partidas. Serpent: récords, estadísticas, tutorial. No se afirma ausencia universal de telemetría o datos personales en distribuciones no verificadas.
- Blocks Kids: IndexedDB y fallback temporal en memoria; preferencias adultas localStorage, reset explícito. Zona adultos documenta ausencia de correo, nombre, fotos, perfiles y guardado local; propietario aprobó sin publicidad. Fichas individuales sin redes directas.
- Chess: prototipo con lógica local. Sin enlace autorizado en ficha, no se promete disponibilidad ni un tratamiento de la futura versión.
- Conservados `adsAllowed`, ausencia de espacios de anuncio, ads.txt y código publicitario. Cualquier futura integración publicitaria requiere aprobación de Google y propietario, revisión específica de privacidad y exclusión de Blocks Kids.

## Fuentes legales oficiales (consulta 27-12-2026)
- [Ley 19.628, Biblioteca del Congreso Nacional — artículo 12 en versión 01-12-2026](https://www.bcn.cl/leychile/Navegar?idNorma=141599&idParte=8642686&idVersion=2026-12-01). Información, modificación, eliminación y bloqueo según corresponda.
- [Ley 21.719, texto consolidado](https://www.bcn.cl/leychile/navegar?idNorma=1209272).
- [Ley 21.855 (23-11-2026)](https://www.bcn.cl/leychile/navegar?idNorma=1230520): modifica la disposición transitoria de Ley 21.719, difiriendo la entrada en vigor indicada al 15-10-2027. No afirmar que la reforma ya rige en diciembre de 2026, ni certificar cumplimiento automático. Revalidar antes de lanzamiento.
- [SERNAC — derechos en comercio electrónico](https://www.sernac.cl/portal/604/w3-article-11727.html). El sitio informativo no realiza ventas ni promete contratación; antes de activar comercio, confirmar identificación legal publicable, información precontractual, condiciones y mecanismo de atención.
- Políticas de terceros enlazadas: [Vercel](https://vercel.com/legal/privacy-policy), [Meta](https://www.facebook.com/privacy/policy/), [Google](https://policies.google.com/privacy?hl=es).

## Pendientes antes de activar comercio o dominio definitivo
Confirmación del responsable sobre conservación de mensajes, procedimiento para solicitudes de datos, mecanismos de verificación sin datos sensibles en redes, correo empresarial cuando sea operativo, revisión legal y las políticas específicas de las distribuciones de juegos. No sustituir derechos legales; no agregar seguimiento, ventas, publicidad o herramientas de terceros sin nueva revisión.
