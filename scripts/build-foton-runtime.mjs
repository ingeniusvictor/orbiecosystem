// Copy a reproducible runtime from the exact lockfile dependency, not from a remote script CDN.
// Compress the WASM payload as a normal asset so each static asset stays below the project's 25 MB limit.
import {readFile,writeFile,mkdir,copyFile,readdir,unlink} from "node:fs/promises";
import {gzipSync} from "node:zlib";
const root="dist/assets/foton-lab/runtime-v1";
const packageRoot="node_modules/onnxruntime-web/dist";
await mkdir(root,{recursive:true});
await copyFile(packageRoot+"/ort-wasm-simd-threaded.asyncify.mjs",root+"/ort-asyncify.mjs");
const raw=await readFile(packageRoot+"/ort-wasm-simd-threaded.asyncify.wasm");
const compressed=gzipSync(raw,{level:9});
if(compressed.length>=25_000_000)throw Error("FOTON runtime exceeds 25 MB static asset budget");
await writeFile(root+"/ort-asyncify.wasm.gz",compressed);
// Vite also emits the upstream default raw WASM. The worker sets wasmBinary explicitly
// before any ONNX session, so the redundant raw asset would only waste the upload budget.
for(const name of await readdir("dist/assets/foton-lab")){
  if(/^ort-wasm-simd-threaded\.asyncify-[^/]+\.wasm$/.test(name)){
    const file="dist/assets/foton-lab/"+name;
    if(!(await readFile(file)).equals(raw))throw Error("Unexpected runtime asset");
    await unlink(file);
  }
}
console.log("FOTON deferred local runtime",compressed.length,"bytes compressed;",raw.length,"bytes WASM.");
