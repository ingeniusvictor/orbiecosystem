# FOTON Local — Phase 16, download connectivity

The user's real PC screenshot now confirms the **WASM, WebGPU adapter, calculation probe and FP16 checks passed**. Processor/tokenizer loading failed with `NETWORK / Failed to fetch`. In Phase 15 the last initiated file was tokenizer_config.json, which is not necessarily the failed file because Transformers loads files concurrently.

## Fix
- The live Phase 15 worker response was verified to lack several documented Hugging Face CDN/storage origins in its connect-src list. See [official download network documentation](https://huggingface.co/docs/hub/main/models-downloading#downloading-behind-a-proxy-or-firewall). Add the explicit current download origins (along with the existing bridge/CDN ones) only to /assets/foton-lab/. Do not change corporate, game, child, competition, or lab document CSPs; no wildcard or third-party script sources.
- Use the existing locked public model ID, revision, Q4 types and browser cache namespace. Model fetch wrapper only permits HTTPS GETs of files under that exact model revision after the existing consent and GPU tests. No cookies/authorization headers, prompts, remote scripts, proxying or additional inference service.
- Retry transient fetch, 429 and server errors up to three attempts total; preserve optional 404 semantics. Attribute failures to the actual request file where available and display a CSP blocked hostname if reported by the worker. Never include signed URLs. No automatic cache deletion.
- Stable preview branch alias unchanged; cache remains origin scoped. The exact original failing host is not known; the updated CDN allowlist addresses a verified gap, not proof of the user's specific network failure.

## Tests
- Real Chromium worker fixture under release CSP: intercepted synthetic Hugging Face responses recover from HTTP 503; newly permitted documented CDN accepts a request; unapproved origin is blocked before request, with a securitypolicyviolation event. Unit test covers retry limit, path/revision and consent guard, credentials omission, optional 404 and error file.
- Fixture responses are simulated; no live remote model download. Initial HTTPS remapping fixture produced ERR_EMPTY_RESPONSE in the sandbox network; replaced with intercepted local test responses. User-device real model download and inference remain to be verified. No production changes.
