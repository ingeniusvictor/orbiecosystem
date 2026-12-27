# Cinematic continuity — Season One premium integration

Base: remote commit 9669d15e18589d86391fb9a95cdd70bd42faf9d8; tree a2afb2ded9b75d9639fab57764205a1c663d78e3. Corporate preview only.

- Header: six visual entries reusing approved division art; active division, standard links, keyboard and mobile navigation.
- Home: six explicitly selectable, source-grounded portfolio previews; use real project stills, no fabricated UI or promises. The selection does not start audio, video, WebGL or third-party requests.
- Every division: a six-stop energy map and adjacent division links. Native same-origin cross-document View Transitions opt in only for corporate routes and only when the visitor has not requested reduced motion. In unsupported browsers, navigation remains a standard document link; no SPA conversion.
- Development and Corporate: presentation strip with original-source video frames; media modal opens only on request and restores keyboard focus on close. Academy extract is silent, 8 seconds. Sleep remains user-controlled; the cover is the original ORBI Sleep 006 artwork. Game screenshot is from local demo V25, not the Android closed test.
- Original videos unchanged. Posters generated from locally archived /assets/videos/ originals: ChatBox at 46s, DOCS at 34s, GEO at 34s, Media Core at 20s, all 720px wide WebP. Each marked as presentation, not verified operating UI.
- No change to original FOTON, GLBs, models, game links, verified project status, contact/privacy routes, competition page content or integration scope. No dependencies added.

QA: npm run lint; npm run build; node --import tsx scripts/test-static.ts; CHROMIUM_PATH=/tmp/chromium npm run test:browser; npm run test:divisions; npm run test:scenes; npm run test:cinema. Cinema covers 320/390/768/1024/1366px, all six selections and real images, native link traversal and pagereveal transition in Chromium 141, keyboard focus and no initial audiovisual requests, reduced motion and WCAG axe checks at 390/1366px. Initial compressed JS 120785 bytes (<125000). Existing npm warning "Unknown env config \"http-proxy\"" and build warning on lazy model-viewer chunk >500 kB remain.
