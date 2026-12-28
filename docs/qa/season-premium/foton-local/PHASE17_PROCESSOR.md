# FOTON Local — Phase 17, tokenizer metadata and prompt compatibility

## Reproduced failure
The user passed WASM/WebGPU/MatMul/FP16 but received MODEL_REQUEST_BLOCKED in processor stage. With the installed Transformers.js 4.3.2 and the Qwen3VLProcessor config shape, the actual AutoProcessor calls get_tokenizer_files(), which calls get_file_metadata(modelId, "tokenizer_config.json", {}). The omitted revision defaults to main and the request is a GET with Range: bytes=0-0. Phase 16's pinned-only filter rejected it. This was reproduced with the real installed processor before changing it.

## Fix
- Allow only the registry's known small config metadata probes (tokenizer_config.json and preprocessor_config.json) on the same exact model ID with Range: bytes=0-0. Rewrite them to the immutable commit **before** network fetch, preserving the one-byte Range and no-store. No mutable main weights or full files, no extra origins, no cookies/auth or query.
- Reuse existing pinned CacheStorage metadata when available. Exact failed file and reason are reported for blocked requests. Stable preview hostname, model revision, ONNX dtypes and cache namespace preserved.
- The pinned tokenizer_config.json omits the chat template; a separate Jinja file exists in the published repository, but Qwen3VLProcessor in 4.3.2 does not read it. Use an original deterministic text-only formatter for FOTON with Qwen's conversation delimiters, closed thinking block and sanitized user text. This excludes vision, tools, and reasoning presentation (not required by this lab). Test actual processor tokenization before downloading ONNX weights. Do not claim reasoning or real model performance.
- Reference: [pinned model tokenizer config](https://huggingface.co/onnx-community/Qwen3.5-0.8B-ONNX/blob/1c0849d8d3084bc7d6f8d00789d3f3cec0a6fda6/tokenizer_config.json) and [chat format](https://huggingface.co/onnx-community/Qwen3.5-0.8B-ONNX/blob/1c0849d8d3084bc7d6f8d00789d3f3cec0a6fda6/chat_template.jinja).

## Evidence
- Real Chromium browser worker imports the actual locked AutoProcessor. Intercepted synthetic tiny tokenizer/config responses reproduce the upstream main metadata request, prove the actual network uses only the pinned revision, produce 88 real tokenizer input tokens in the fixture, check assistant/closed thinking delimiters and control-token stripping, and reload the processor from CacheStorage with zero network calls.
- Unit guards reject full main requests, unrelated weight metadata on main, arbitrary range and invalid URL, preserve the allowed range and omit authorization. Prior retry/CSP tests pass. No real pretrained vocab/weights or production GPU inference certified in this sandbox. Preview only; no production changes.
