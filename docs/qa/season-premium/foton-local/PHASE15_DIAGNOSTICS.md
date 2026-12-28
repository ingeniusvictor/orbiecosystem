# FOTON Local — Phase 15, startup diagnostics

Triggered by a user screenshot of a generic initialization error after browser cache entries appeared. Their exact underlying failure is not yet known: cache presence is not proof of a complete download.

- Keep the pinned Qwen revision and cache namespace; use Q4 for text embedding, decoder and the required vision session. The previous FP16 vision dtype could fail the Transformers WebGPU shader-f16 feature check. The official model repository contains the Q4 vision files; no claim of real target-device inference yet.
- Run an original 119-byte ONNX MatMul on the pinned same-origin WASM runtime, then probe the worker's actual WebGPU adapter and run the basic calculation with the WebGPU execution provider. Stop before weights if the engine fails; standalone diagnostic never requests model files.
- On explicit activation only, load Qwen, check a first generation for nonempty text, then enable generative assistance. Report stage, sanitized error, last initiated file; local copy only. No automatic cache removal or prompts transmitted.
- Preview deployment hostnames isolate browser caches. Use the stable branch alias for subsequent tests; old preview cache files cannot be migrated automatically.

## Verified locally
- TypeScript lint, production build, static QA (124043 B initial JS, below 125000 B budget).
- Real Chromium worker under deployed CSP: compressed WASM decompression, instantiation, ONNX session and MatMul produced 23. No WebGPU adapter in this CI environment; explicit NO_GPU reported, no Hugging Face requests. No full real Qwen download or GPU inference certified.
- Mobile 320/390, tablet 768/1024, desktop 1366; verified answers, axe checks, animated avatar and reduced motion, worker cancellation/answer/cache lifecycle via simulated transport, CSP isolation.
- Existing Vite large-chunk warning and npm unknown http-proxy config warning remain non-blocking.
