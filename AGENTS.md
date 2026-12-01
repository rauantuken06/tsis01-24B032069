# Agent instructions

## Scope

- Project: Rauan Tuken — Interactive Developer Portfolio (Software Engineering TSIS #01).
- The website is a static single page in `src/` (semantic HTML5, CSS3, vanilla JavaScript ES modules). It is hosted on InfinityFree over HTTPS.
- Sources of truth — read before changing anything:
  - `docs/01_requirements.md` and `docs/requirements.csv`: requirements baseline v0.2 (10 FR, 8 NFR, 10 US, 23 AC).
  - `docs/02_content_privacy.md`: the only allowed website text (kk, ru, en) and the privacy rules.
  - `docs/03_design.md` and `docs/diagrams/`: architecture and design decisions.
  - `LICENSES.md`: asset inventory and licence policy.
- Out of scope: backend, database, authentication, contact forms, analytics, tracking, cookies, paid services, frameworks (React, Next.js, Three.js, etc.) and build tools.

## Commands

```bash
# Local preview (ES modules need HTTP, not file://)
python -m http.server 8765 --bind 127.0.0.1 --directory src
# open http://127.0.0.1:8765/

# Syntax check of the JavaScript modules (Node 22+)
for f in src/js/*.js; do node --check "$f"; done
```

There is no build step and no package manager. Deploy by uploading the contents of `src/` to InfinityFree `htdocs`.

## Conventions

- **Content:** every visible string must exist in `docs/02_content_privacy.md`. Add new text there first (kk, ru, en), then to `src/js/translations.js`. Never invent personal facts, dates, skills, levels or results.
- **Translations:** one dictionary in `src/js/translations.js` with identical keys for `en`, `kk` and `ru`. The English text in `src/index.html` must match the `en` entries exactly. Translatable elements use `data-i18n="key"`; attributes use `data-i18n-attr="attr:key"`. Only leaf elements get `data-i18n`.
- **Grading markers (never rename or remove):** `data-testid="lang-kk"`, `data-testid="lang-ru"`, `data-testid="lang-en"`; exactly one element for each `data-section` value: `intro`, `education`, `subjects`, `experience`, `activities`, `projects`, `plans`, `contact`, `privacy`.
- **Progressive enhancement:** all essential content is in the HTML (English). `html.no-js` must show the complete page. Each JS module starts inside its own `try/catch` in `main.js`.
- **Motion:** use the levels `motion-full`, `motion-lite`, `motion-static` on `<html>`. Animate only `transform` and `opacity` (decorative elements only). No animation may hide essential content. Respect `prefers-reduced-motion`.
- **Storage:** only `localStorage` key `portfolio.lang`, always through `src/js/storage.js`.
- **Accessibility:** real `<button>`/`<a>` elements, visible focus (`3px` cyan outline), touch targets ≥ 44 px, contrast ≥ 4.5:1 (use `#A78BFA` for violet text and dark text on violet fills), meaningful `alt` text in three languages.
- **Paths and URLs:** local paths are relative (`css/`, `js/`, `assets/`); external links use `https://`, `target="_blank"` and `rel="noopener noreferrer"`.
- **Assets:** register every new asset in `LICENSES.md` before using it. No third-party images, logos, fonts or scripts.
- **Evidence:** `docs/evidence/initial-prompt.md` and `docs/evidence/first-output.zip` are the preserved T4 evidence. Never overwrite them.
- **Process:** do not create Git commits, deploy, or claim supervisor approval or test results unless the user asks and the evidence exists. Report conflicts with the requirements baseline before changing it.

## Acceptance criteria

The full list is in `docs/01_requirements.md` (AC-01 … AC-23). Every change must keep these checks true:

- Language buttons switch all text, `<html lang>`, title and meta description without reload, and the choice survives a reload (AC-01 … AC-04).
- No horizontal scrolling at 375 px in all three languages; the mobile menu works (AC-05, AC-06, NFR-03).
- Intro name, role, career goal and GitHub link are visible at 1280 × 800 without scrolling (AC-07, AC-08).
- Experience, education, subjects, activities, plans and projects match the content inventory (AC-09 … AC-12, AC-17 … AC-20).
- Nine `data-section` elements, each with a heading and content (AC-13, AC-14).
- No email, phone or student ID; GitHub is the only contact; no cookies or third-party requests (AC-15, AC-16, NFR-06).
- Skill keyboard works with mouse, touch and keyboard; without JavaScript all 11 descriptions and 8 courses are visible (AC-21, AC-22).
- With `prefers-reduced-motion: reduce`, nothing animates and all content is visible (AC-23).
- Performance budget: total page weight ≤ 1 MB (design target ≤ 160 KB), Lighthouse mobile ≥ 90 (NFR-01).


- Public repository: no secrets or private data.
- All hosting platforms, URLs and assets use HTTPS.
