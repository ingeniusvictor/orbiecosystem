# ORBI Season One · Premium Integration
Base remote: feature/orbi-season1-experience-upgrade, commit 45086a2007f29ce264259e9d0eee0e7f2f493185; exact source tree fc63ea92fbfd73b3694177878d230a3c6301aef1.
- Preserves original GLB byte-for-byte; poster rendered from the original geometry and textures. Self-hosted Model Viewer (Three.js internally) only loads when the visitor activates the scene/opens FOTON.
- 6 official division pages, 5 game fichas, 8 legacy dossiers, official contact/socials, FOTON local guided and curated public API. Notion/Exa/WhatsApp not enabled.
- 8 originals and all 5 original clips archived; optimized public WebP and MP4 versions. Corrupt access-denied XML archived as XML.
- 19 prerendered routes + 404, no initial autoplay; YouTube consent-by-click. Public FOTON endpoint only returns curated responses, not private connectors.
- Verification: npm run lint, npm run build, node --import tsx scripts/test-static.ts, CHROMIUM_PATH=/tmp/chromium npm run test:browser (local API, textured GLB and companion, desktop/mobile division pages, static routing). Preview only; never promote staging to production without review.
