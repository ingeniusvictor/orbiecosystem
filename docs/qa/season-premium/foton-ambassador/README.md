# Phase 14 — FOTON Ambassador and portrait alignment

Preview only, based on the exact Phase 13 remote tree `13b3c060d083f374ba13de7ea86cb6df4b17542d`.

## Changes
- Guide: the canvas occupies the actual responsive square, including 320px screen widths. The portrait camera centres on the mesh resting bounds and samples the available chat gestures and cursor turns to fit projected mesh corners. The poster uses the same visual frame. No model or animation assets replaced.
- Lab: the orbital ring and avatar share a centred stage; controls remain in normal document flow instead of overlapping the stage. Tablet and mobile arrangements tested.
- Ambassador: explicit opt-in "Explorar por interés" recommends curated records from the existing public showroom, with canonical status and links, including all six divisions. It selects a current division only when the visitor enters the explicit mode, without tracking. No additional dependency, tracking, autoplay, backend, or claims. The UI lazy-loads the recommendations.
- Qwen: describes automatic activation sequence, browser-origin cache reuse and limits, and separate local runtimes (Ollama, LM Studio, GGUF). Detects whether the named browser cache contains any files; this does not certify completeness or compatibility. Cache clearing is explicit. No inference request leaves the lab. Consent still required before model loading. Different preview hostnames do not share model cache.

## QA
- TypeScript and production build successful; static checks pass, initial compressed JS 124,035 bytes (<125,000); 21 public-access routes.
- Dedicated ambassador QA passed at 320, 390, 768, 1024, 1366 CSS px with real Meshopt avatar: ring/canvas shared centre, canvas contained in actual stage, no control overlap, six recommendation sets and canonical source links, keyboard close/focus/disposal, no unsolicited external/model requests. Axe WCAG A/AA at 390 and 1366; reduced motion tested.
- Contextual selection tested on corporate division. Cache notice and clearing tested with a single synthetic cache entry, not real Qwen weights. Real Qwen download, inference and target device performance remain unvalidated.
- Evidence: cropped Chromium screenshots show the actual avatar and panels. The avatar moves by design; the rest portrait is centred, with safe sampled margins for animation. No changes to production, no secrets, no new private data.
- Build warnings: npm unknown env config "http-proxy"; Vite deferred chunks larger than 500 kB (existing build budget warning).
