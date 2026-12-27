# ORBI Season One — Immersive Atlas

Remote base: commit `51b5290fb3971bf24d73a2ceb19ad53aac048508`, source tree `7af1347463a771cdbfc3c41a0085230542953c38`. Scope: corporate site and the six top-level divisions only, never the competition or individual game routes.

## Design contract

- Visitor intent: discover ORBI's six divisions and see their real work; reach each canonical page directly.
- Direction: original cosmic industrial ORBI identity, cyan core with six division-specific colors, existing visuals and typography. The interactive atlas is the primary navigation composition, not a decorative duplicate grid.
- Home hero: scroll-controlled camera-like parallax of the existing illustration, with no pinned scroll or interference with text. The atlas provides a large preview that follows actual scrolling and pointer/keyboard selection on desktop. Every division is directly reachable from six visible links. On narrow screens, the same links form readable visual tiles without a sticky preview.
- FOTON: contextual guidance on the home and all six division landing pages, using the original model only after opening and a stable poster before load or on failure. No new remote integrations, no implied messaging availability. Native links, visible controls, Escape and focus restoration; panel is non-modal and responsive.
- Project inspection: enlarge the existing original screenshots/covers, maintain their provenance labels, open the real product route, restore focus on close. PVMetrics home feature now uses the actual demo with synthetic data, not a conceptual image.
- Division energy treatments reuse accent colors and artwork, never replace the existing GLBs or the four-game collage. Motion is restrained, has reduced-motion support and no continuous animation loop or new dependency.
- Viewport contract: rendered and inspected 390×844 and 1366×900; automated additional checks at 320, 768 and 1024px. No initial requests for models, video or audio, no layout overflow. Preserve compressed initial JS <125000 B. No product or service claims invented.
- ECC references: [frontend-design-direction](https://github.com/affaan-m/ECC/tree/main/skills/frontend-design-direction), [frontend-a11y](https://github.com/affaan-m/ECC/tree/main/skills/frontend-a11y). Local record checked with the ECC evidence checker; rendered inspection remains separate.

## Files

`WorldAtlas`, `HeroSection`, `HomeApp`: scroll narrative and atlas.
`FotonCompanion`, `FotonGuidedChat`, `InteriorApp`: context, responsive guide and model lifecycle.
`CinematicShowcase`, `ProjectImageDialog`, `HomeShowcase`: original-media inspection, provenance, PVMetrics demo.
`DivisionExperience`, `GamePages`, `orbi-cinema.css`: differentiated energy fields and responsive visuals.
`qa-immersion.mjs`, `package.json`: regression tests. Existing model files unchanged.

## Reproducibility

`npm run lint`, `npm run build`, `node --import tsx scripts/test-static.ts`, `npm run test:browser`, `npm run test:divisions`, `npm run test:scenes`, `npm run test:cinema`, `npm run test:immersion` (set CHROMIUM_PATH when using a local standalone Chromium).

Initial compressed JS: 120963 bytes. Existing build warnings: npm `Unknown env config "http-proxy"`; Vite `Some chunks are larger than 500 kB after minification` for model-viewer (lazy-loaded).
A prior CSS width guard hid classes containing "rail"; renamed the atlas selector to avoid that rule and repeated the tests. Native model events and bounded load time ensure a failure leaves the original poster and functional links.
