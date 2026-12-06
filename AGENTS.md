# Agent instructions

## Scope

- Project: Rauan Tuken — Interactive Developer Portfolio (Software Engineering TSIS #01).
- The website is a static single page, written as semantic HTML5, CSS3 and vanilla JavaScript ES modules in `app/` (the editable source; Vite's project root). Since the Task 08 deployment-prep restructuring (2026-12-06), Vite builds `app/` into `src/`, which is now the tracked, committed production output — the exact static website uploaded to InfinityFree `htdocs`, per the TSIS Submission Guide. The skill keyboard is rendered with Three.js in a lazily loaded chunk. The site is hosted on InfinityFree over HTTPS.
- Sources of truth — read before changing anything:
  - `docs/01_requirements.md` and `docs/requirements.csv`: requirements baseline v0.3 (10 FR, 8 NFR, 10 US, 26 AC).
  - `docs/02_content_privacy.md`: the only allowed website text (kk, ru, en) and the privacy rules.
  - `docs/03_design.md` and `docs/diagrams/`: architecture and design decisions.
  - `LICENSES.md`: asset inventory and licence policy.
- Out of scope: backend, database, authentication, contact forms, analytics, tracking, cookies, paid services, UI frameworks (React, Vue, Next.js, etc.) and any dependency other than `three` (runtime) and `vite` (build only). New dependencies need the student's approval and a baseline change (NFR-07).

## Commands

```bash
# Install the exact versions from package-lock.json (Node >= 22.12)
npm ci

# Development server with hot reload: http://127.0.0.1:5173/
npm run dev

# Production build into src/ (tracked, committed), then preview it: http://127.0.0.1:4173/
npm run build
npm run preview

# Syntax check of the JavaScript modules
for f in app/js/*.js app/js/keyboard3d/*.js; do node --check "$f"; done
```

`app/` can no longer be served directly with `python -m http.server`, because the 3D chunk imports `three` by package name. Deploy by uploading the **contents** of `src/` (the production build; not `app/`, the editable source) to InfinityFree `htdocs`. `node_modules/` is not committed; `src/` **is** committed on purpose, since the TSIS Submission Guide requires it to be the exact uploaded website.

## Conventions

- **Content:** every visible string must exist in `docs/02_content_privacy.md`. Add new text there first (kk, ru, en), then to `app/js/translations.js`. Never invent personal facts, dates, skills, levels or results.
- **Translations:** one dictionary in `app/js/translations.js` with identical keys for `en`, `kk` and `ru`. The English text in `app/index.html` must match the `en` entries exactly. Translatable elements use `data-i18n="key"`; attributes use `data-i18n-attr="attr:key"`. Only leaf elements get `data-i18n`.
- **Grading markers (never rename or remove):** `data-testid="lang-kk"`, `data-testid="lang-ru"`, `data-testid="lang-en"`; exactly one element for each `data-section` value: `intro`, `education`, `subjects`, `experience`, `activities`, `projects`, `plans`, `contact`, `privacy`.
- **Progressive enhancement:** all essential content is in the HTML (English). `html.no-js` must show the complete page. Each JS module starts inside its own `try/catch` in `main.js`.
- **Motion:** use the levels `motion-full`, `motion-lite`, `motion-static` on `<html>`. Animate only `transform` and `opacity` (decorative elements only). No animation may hide essential content. Respect `prefers-reduced-motion`.
- **3D keyboard:** the HTML keys in `skill-keyboard.js` are the source of truth; `app/js/keyboard3d/` only draws and reports picks. Keep the canvas `aria-hidden`, keep all keyboard and screen-reader access on the HTML keys, keep the limits (pixel ratio ≤ 2 / 1.5, 256 px per keycap texture cell, ≤ 60 draw calls) and the pausing off-screen and in hidden tabs. Any failure must remove the stage and leave the HTML keyboard (AC-24).
- **Storage:** only `localStorage` key `portfolio.lang`, always through `app/js/storage.js`.
- **Accessibility:** real `<button>`/`<a>` elements, visible focus (`3px` cyan outline), touch targets ≥ 44 px, contrast ≥ 4.5:1 (use `#A78BFA` for violet text and dark text on violet fills), meaningful `alt` text in three languages.
- **Paths and URLs:** local paths are relative (`css/`, `js/`, `assets/`); external links use `https://`, `target="_blank"` and `rel="noopener noreferrer"`.
- **Assets:** register every new asset in `LICENSES.md` before using it. Third-party code, fonts and icons only with a verified licence, stored locally or bundled (never from a CDN at runtime). Logos only after their trademark terms are checked; screenshots only of the student's own projects.
- **Evidence:** never overwrite `docs/evidence/initial-prompt.md`, `docs/evidence/first-output.zip` (T4), `docs/evidence/pre-redesign-src.zip`, `docs/evidence/redesign-before/`, `docs/evidence/redesign-after/` or the existing `ai/exchange-*.md` records.
- **Process:** do not create Git commits, deploy, or claim supervisor approval or test results unless the user asks and the evidence exists. Report conflicts with the requirements baseline before changing it.

## Acceptance criteria

The full list is in `docs/01_requirements.md` (AC-01 … AC-26). Every change must keep these checks true:

- Language buttons switch all text, `<html lang>`, title and meta description without reload, and the choice survives a reload (AC-01 … AC-04).
- No horizontal scrolling at 375 px in all three languages; the mobile menu works (AC-05, AC-06, NFR-03).
- Intro name, role, career goal and GitHub link are visible at 1280 × 800 without scrolling (AC-07, AC-08).
- Experience, education, subjects, activities, plans and projects match the content inventory (AC-09 … AC-12, AC-17 … AC-20).
- Nine `data-section` elements, each with a heading and content (AC-13, AC-14).
- No email, phone or student ID; GitHub and Telegram are the only contact methods (added 2026-12-06, explicit student approval); no cookies or third-party requests (AC-15, AC-16, NFR-06).
- Skill keyboard works with mouse, touch and keyboard, and a 3D key selects the same skill as its HTML key; without JavaScript all 11 descriptions and 8 courses are visible (AC-21, AC-22).
- Without WebGL, or if the 3D chunk fails, the HTML keyboard works and no empty canvas area remains (AC-24).
- The 3D scene renders no frames while off-screen or in a hidden tab (AC-25).
- With `prefers-reduced-motion: reduce`, nothing animates, the 3D keyboard is a still frame, and all content is visible (AC-23).
- Performance budget: total transferred weight ≤ 1 MB including the lazy 3D chunk, icons and font (measured 756,609 bytes uncompressed on 2026-12-02), Lighthouse mobile ≥ 90 (NFR-01, AC-26; not yet verified on real hardware).


- Public repository: no secrets or private data.
- All hosting platforms, URLs and assets use HTTPS.
