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

## Engagement metrics (January 2027, separate release)

Feature branch: `feature/orbi-engagement-metrics`. Only this branch is allowed
as an additional Cloudflare preview; the production branch remains unchanged.
Apply `migrations/0001_engagement.sql` separately to the dedicated free D1
databases `orbi-web-engagement-preview` and `orbi-web-engagement`.
Bind the preview database as `ORBI_ENGAGEMENT` in the Preview environment.
Bind the production database with the same variable name only after preview
validation and explicit approval of the new release. Never connect preview to
the production database. The Vercel preview intentionally returns 503 for
this endpoint; it must never simulate durable engagement statistics.

The endpoint uses predefined event keys and atomic daily increments in UTC.
The only stored values are day, metric and total; no per-visitor IDs, IPs,
cookies, fingerprints, referrers, raw queries or event histories are stored by
ORBI. The browser de-duplicates events per metric within 30 minutes in
sessionStorage, respects DNT/GPC, and does not block official game navigation.
This is an approximate count of site visits, game ficha views and outbound
clicks, **not** unique people, confirmed sessions inside games or direct
traffic to the game hosts. ORBI DASH remains closed. The competition pages
remain isolated. The server rejects cross-origin posts, unknown metrics and
oversized bodies, ignores common crawler agents, and caps increments per
metric per day. Public anonymous counters can still be manipulated by bots;
they are directional indicators rather than certified analytics, and the
hard free-plan limits can suspend metrics without preventing game navigation.

Public interface: footer site counter, per-game ficha counts, and the Game
System comparison table (last 30 UTC calendar days or cumulative total).
If the database is missing or an error occurs, show an unavailable state
rather than invented numbers. Review the privacy section before deployment.
Cloudflare's free D1 account quotas are hard limits (10 databases, 5M rows
read/day, 100k written/day and 5 GB storage as of 2027-01-01).

Private owner review: inspect the database from Cloudflare D1 Console:
```sql
SELECT metric, SUM(total) AS total
FROM daily_engagement
GROUP BY metric ORDER BY total DESC;

SELECT day, metric, total
FROM daily_engagement
WHERE day >= date('now', '-29 days')
ORDER BY day DESC, metric;
```
Do not insert fabricated or test rows into production. All QA uses a fresh
in-memory SQLite database or the separate Cloudflare preview database.
Run `npm run test:engagement` following the production-style build.
