# ORBI web: Cloudflare Pages
The current Season 1 premium integration continues as the development baseline.
Production changes must be reviewed in a PR, validated in preview, and promoted
to `release/orbi-web-production` only after approval. Do not change main.
Keep the existing Vercel preview configuration intact.

Cloudflare Pages, Git integration:
- Repository: `ingeniusvictor/orbiecosystem` (grant access to this repository only).
- Project name: `orbiecosystemweb` if available. Confirm the assigned pages.dev hostname.
- Production branch: `release/orbi-web-production`.
- Build: `npm run build`. Output: `dist`. Root: repository root.
- Set `NODE_VERSION=24`, `VITE_ORBI_PAGES=true`, and
  `VITE_ORBI_SITE_URL=https://<assigned-hostname>` in production and preview.
- No external inference, account secrets, databases, R2 or paid services required.
- Restrict automatic preview builds to the approved development branches.

Required QA (use the confirmed URL instead of the example):
```sh
export VITE_ORBI_SITE_URL=https://orbiecosystemweb.pages.dev
export VITE_ORBI_PAGES=true
npm ci
npm run lint
npm run build
node --import tsx scripts/test-static.ts
# In one terminal:
npx wrangler pages dev dist --compatibility-date 2026-12-31
# In another:
ORBI_PAGES_TEST_URL=http://127.0.0.1:8788 node scripts/test-pages.mjs
```
Run existing browser QA before promotion. Verify the live site with
`ORBI_PAGES_TEST_URL` set to its public origin and the same built artifact.
Test Qwen WebGPU on a supported visitor device and Safari media playback.

Functions handle only the public FOTON chat and nine local audio/video files.
Static file delivery bypasses functions. Media byte ranges are bounded to
4 MB; revisit the allowlist and QA before adding larger media. The local Qwen
download is opt-in and cached per browser origin, so visitors moving from
Vercel to Pages will need to download for the new origin. The worker's CSP
mirrors the existing authorized Hugging Face origins; page CSP does not permit
external model downloads directly. No provider keys or paid add-ons needed.
