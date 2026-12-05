# T5 — Multilingual and accessible experience: audit evidence

**Date:** 2026-12-06
**Method:** Automated browser checks (Puppeteer + headless Chrome) against the production build served by `vite preview` on `http://127.0.0.1:4173/`, plus manual source inspection of `src/js/translations.js`, `src/index.html` and `src/css/styles.css`.

- `results.json` — machine-readable PASS/FAIL log for each acceptance criterion checked, with the actual measured value for each (language/title/lang-attribute state, scroll widths, link attributes, section counts, cookie/request counts, keyboard-navigation state, reduced-motion state, transferred byte counts).
- `screenshots/desktop-1280-intro.png` — AC-07/AC-08, intro fully visible at 1280×800 (English).
- `screenshots/mobile-375-en-top.png` — AC-05, 375 px width, English, no horizontal scrolling.
- `screenshots/mobile-menu-open.png` — AC-06, mobile menu open (`aria-expanded="true"`) in Russian.
- `screenshots/keyboard-selected.png` — AC-21, HTML skill key selected by keyboard (arrow key + Enter), description panel updated, shown in Russian.
- `screenshots/no-webgl-subjects.png` — AC-24, WebGL2 forced unavailable: the 3D stage is removed, the HTML keyboard (11 keys) is shown with no empty canvas area.
- `screenshots/no-js-subjects.png` — AC-22, JavaScript disabled: page still renders with `html.no-js`.
- `screenshots/kk-education-glyphs.png` — Kazakh-specific Cyrillic glyphs (Ғ, Ү, Қ, ң, і) rendering correctly in the self-hosted Geologica subset, no missing-glyph boxes.

An earlier run of the AC-26 (page-weight) check gave an invalid near-zero byte count because later page loads in the same headless-Chrome instance were served from the HTTP cache; this is recorded in `results.json` together with the corrected, cache-disabled measurement (≈250–257 KB transferred per full load, including the lazily loaded 3D chunk, 0 foreign hosts), which is the one actually relied on in the report.
