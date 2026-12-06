# T8 — Post-deployment verification: evidence

**Date:** 2026-12-06. **Target:** the live, deployed site at `https://rauan-tuken.freedev.app/` (InfinityFree). **Method:** headless Chrome (Puppeteer/DevTools Protocol, real Chrome, not simulated), `curl`, `openssl s_client`, and Lighthouse 13.7.0, all run directly against the public URL — not the local build. Full narrative and interpretation in [../../06_deployment.md](../../06_deployment.md); machine-readable rows in [../../tests.csv](../../tests.csv).

## Contents

- `puppeteer-results.json` — 19 automated checks against the live URL: HTTPS/certificate, 9 sections, language switching (en/kk/ru), console errors, failed requests, mobile layout and menu, the WebGL skill keyboard and a real click interaction, the HTML-keyboard WebGL-failure fallback, reduced motion, and a cookie listing after a normal visit. **19/19 report `pass: true` in this raw file — but one of the 19, `no-js-real-browser`, is the invalid cookie-reuse test described in the Honesty note below; its corrected replacement is `fresh-nojs-source.html`/`screenshots/fresh-nojs-live.png`, and that corrected result is a FAIL (`T8-AC22` in `docs/tests.csv`), not the PASS this file alone would suggest.**
- `all-requests.json` — every network request Chrome made loading the live homepage (desktop viewport), with status codes.
- `fresh-nojs-source.html` — the exact raw HTML served to a **genuinely fresh** browser context (no cookies, no prior visit) with JavaScript disabled: InfinityFree's own `aes.js`/`__test`-cookie challenge page, not this site's own no-JS fallback. See `screenshots/fresh-nojs-live.png` for the rendered result and `../../06_deployment.md`'s "Hosting security system" section for the full analysis.
- `screenshots/`:
  - `desktop-1280-live.png`, `lang-kk-live.png`, `mobile-375-live.png` — the live site rendering correctly (English hero, Kazakh subjects area, mobile layout).
  - `webgl-live.png` — the live WebGL 3D skill keyboard, mid-interaction (C++ key selected, description panel updated).
  - `fresh-nojs-live.png` — what a **genuinely fresh**, no-JavaScript visitor actually sees on this host: InfinityFree's own interstitial ("This site requires Javascript to work"), never this project's own code.
  - `return-visit-nojs-live.png` — for contrast: a **second** visit with JavaScript off, in a browser that already holds the `__test` cookie from an earlier JS-enabled visit in the same session — the real no-JS fallback page loads normally. This is not evidence that fresh no-JS visits work; see the distinction drawn in `06_deployment.md`.
- `lighthouse/` — 5 raw Lighthouse JSON reports against the live URL (3 mobile, 2 desktop; screenshot payloads stripped to reduce file size). `lighthouse-summary.json` is the condensed scores/metrics table, also reproduced in `06_deployment.md`.

## Commands used

```bash
# HTTPS / certificate
echo | openssl s_client -connect rauan-tuken.freedev.app:443 -servername rauan-tuken.freedev.app | openssl x509 -noout -dates -issuer

# External links (unchanged from T5/T6, re-confirmed against the live page's actual hrefs)
curl -s -o /dev/null -w "%{http_code}" -L <each external URL>

# Lighthouse against the live URL
npx lighthouse https://rauan-tuken.freedev.app/ --form-factor=mobile|--preset=desktop --throttling-method=simulate --chrome-flags="--headless=new --no-sandbox --disable-gpu"

# Puppeteer (real Chrome, DevTools Protocol) against the live URL:
# - a fresh incognito browser context, JavaScript explicitly disabled before the first request, 0 pre-existing cookies
# - a cache-disabled CDP session for byte-accurate transfer measurement
# - evaluateOnNewDocument() forcing getContext('webgl'/'webgl2') to return null, to test the WebGL-unavailable fallback on the live deployment
```

## Honesty note on the "fresh no-JS" test

An first attempt at this check reused one already-open browser instance across every test in this task, which meant by the time the "no-JS" page object ran, that browser's cookie jar already held the `__test` cookie from an earlier, JavaScript-enabled visit in the same run — so the check passed trivially and did **not** actually prove anything about a first-time visitor. This was caught before being reported, and a second, corrected test used a brand-new incognito browser context with zero cookies and JavaScript disabled from the very first request. That corrected test is the one described above and in `06_deployment.md`; both the invalid first attempt's screenshot (`return-visit-nojs-live.png`) and the corrected one (`fresh-nojs-live.png`) are kept here, transparently labelled, rather than discarding the mistake.
