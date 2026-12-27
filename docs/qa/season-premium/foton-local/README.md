# Phase 13 — FOTON animated avatar / local intelligence experiment

Preview only. Preserves the Season 1 premium integration branch, existing public project statuses, contact paths, six divisions, FOTON Prime endpoint and child/competition isolation.

## Avatar
- Source: user-supplied `foton-evo 3-avatar-animado.zip`, including its usage Markdown, original FOTON avatar module and 19 named animation clips. Three 0.163.0 matches the existing model-viewer peer dependency.
- Companion / lab / Prime: 526,936-byte Meshopt GLB, deferred loading. Orbital story uses the 1,741,540-byte universal GLB of the same new avatar (previous orbital GLB: 2,463,504 bytes). Poster comes from the actual asset render.
- Chat state drives greeting, listening, thinking, idea/speaking, confusion, sadness, gratitude and idle; no synthesized speech or lip sync. Game-specific action clips remain available for future uses. Reduced motion uses resting pose; fallback poster remains available; scene disposed on close.
- Scoped CSP permits WebAssembly compilation only where the new avatar or lab needs it. No arbitrary JavaScript eval.

## Local lab
- Noindex route /foton-lab. Default local retrieval from 49 public fact records, with actual source links, unknown-answer fallback and no model or external API calls.
- Optional experimental Qwen3.5-0.8B ONNX, pinned to model revision 1c0849d8d3084bc7d6f8d00789d3f3cec0a6fda6; Transformers.js 4.3.2, local runtime assets and isolated WebGPU worker. Estimated download ~0.9–1 GB (model weights ~853 MB), consent before download. Runtime and weights not preloaded on public pages. Status ready requires actual warm-up generation; separate generated text from verified facts. No remote inference, no tools or WhatsApp. Cancel, release, cache clear and local fact fallback.
- Actual runtime decompression and WebAssembly compile passed, actual worker boot and pinned model fetch after consent passed with deliberately blocked download; error fallback tested. Successful load/generation/cancel/cache UI exercised with simulated message protocol, **not** actual Qwen inference. Full weight download, model generation quality, browser hardware compatibility, and latency require real device validation.

## Local QA
TypeScript, production build, static checks (21 prerendered public-access routes; homepage compressed JS 123,746 bytes, below 125,000 budget); browser, divisions, scenes, cinema, immersion, showroom, FOTON suite passed. Chromium responsive widths 320/390/768/1024/1366, accessibility axe WCAG 2.0/2.1 A/AA lab at 390 and 1366, real Meshopt animation and disposal, reduced motion, no unsolicited model/media, and child/competition isolation. Screenshot files are compressed from actual Chromium renders.
