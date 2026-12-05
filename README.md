# TSIS #01 personal website

Interactive, multilingual developer portfolio of **Rauan Tuken** (Information Systems student at KBTU). Static single page built with semantic HTML5, CSS3 and vanilla JavaScript (ES modules), with a WebGL skill keyboard rendered by Three.js. Vite bundles everything into plain static files. No backend, database, authentication, analytics, UI framework or runtime CDN.

**Status:** first usable version (T4, 2026-12-01) and WebGL visual redesign (2026-12-02). Not deployed yet. Automated browser checks were run locally (see `ai/exchange-05.md`); Lighthouse performance on real hardware, native-speaker review and supervisor review are still pending.

## Student

- Rauan Tuken — Kazakh-British Technical University (KBTU), Information Systems.
- Public profile: https://github.com/rauantuken06
- Student ID and group are submission metadata only and are not published in this repository or on the website.

## Links

| Item | URL |
|---|---|
| Live site (InfinityFree, HTTPS) | Not deployed yet |
| GitHub profile | https://github.com/rauantuken06 |
| Telegram profile | https://t.me/lololovich |
| Repository | To be added after publication |

## Scope

One page with nine sections, each marked with `data-section`: `intro`, `education`, `subjects`, `experience`, `activities`, `projects`, `plans`, `contact`, `privacy`.

Implemented features:

- **Three languages** — English (default, written in the HTML), Kazakh and Russian. Buttons `data-testid="lang-en" | "lang-kk" | "lang-ru"` update all text, `<html lang>`, the page title, the meta description, `alt` and `aria-label` texts. The choice is saved in `localStorage` (`portfolio.lang` only) and restored on the next visit; storage errors are handled in memory.
- **Hero** with name, role, short intro, GitHub button and the optimised profile photo.
- **3D skill keyboard** (11 skill keys) — a procedural mechanical keyboard in WebGL (Three.js): sculpted, dished keycaps, a bevelled case, soft shadows, RGB underglow, technology icons on the keycaps (4 verified logos, 7 original symbols), spring keypress, hover, drag-to-rotate and parallax. It loads lazily near the section, pauses off-screen and in hidden tabs, and shows a still frame with reduced motion. The HTML keyboard (real `<button>` keys with `aria-pressed`, roving tab stop, arrows, Home/End, first-letter jump, Enter/Space) stays visible and in sync, and is the complete fallback without WebGL. Without JavaScript the keys are a readable list. The 8 KBTU courses are always visible.
- **Canvas particle background** — at most 80 particles (desktop) or 30 (mobile, ~30 fps), paused when the tab is hidden, off with reduced motion.
- **Motion levels** — `full` (desktop, fine pointer), `lite` (touch or ≤ 768 px), `static` (`prefers-reduced-motion: reduce`). Section transitions only move content slightly; they never hide it.
- **Experience timeline**, **interactive project cards** (pointer glow, tilt ≤ 6° in the full level), interests, plans, contact (GitHub and Telegram) and the privacy statement.
- Optional Easter egg: type `hoop` (or tap "Basketball" three times) for a short ball animation. Nothing is stored.

All text comes from the content inventory in [docs/02_content_privacy.md](docs/02_content_privacy.md).

## How to run

Requires Node.js 22.12 or newer. Dependencies are pinned exactly (`three` 0.187.0, `vite` 8.4.1) in `package-lock.json`.

```bash
# from the repository root
npm ci            # install the locked versions
npm run dev       # development server: http://127.0.0.1:5173/
npm run build     # production build into dist/
npm run preview   # serve dist/: http://127.0.0.1:4173/
```

Opening `src/index.html` with `file://` shows only the no-JavaScript version. To test mobile layout, use the browser's device toolbar at 375 px width. To test reduced motion, emulate `prefers-reduced-motion: reduce` in DevTools (Rendering panel).

**Deployment (planned):** run `npm run build` and upload the *contents* of `dist/` (not the folder itself) to the InfinityFree `htdocs` folder. All paths are relative (`./assets/…`). After the first upload, check that `.js` files are served with a JavaScript MIME type, that there are no 404s, and whether the host adds a cookie or script (pending risk E14).

## Repository map

```text
├── AGENTS.md                 # rules for AI agents working on this repository
├── LICENSES.md               # asset inventory and licence policy
├── README.md
├── submission.json           # submission metadata (filled in at submission time)
├── ai/                       # AI exchange evidence (exchange-01 … 06)
├── docs/
│   ├── 01_requirements.md    # requirements baseline v0.3 (10 FR, 8 NFR, 10 US, 26 AC)
│   ├── requirements.csv      # same baseline in CSV
│   ├── 02_content_privacy.md # content inventory (kk, ru, en), privacy, ethics
│   ├── 03_design.md          # architecture, design decisions, traceability
│   ├── 04_testing.md … 07_reflection.md
│   ├── 08_checkpoints.md     # supervision checkpoints
│   ├── tests.csv             # test log (to be filled during testing)
│   ├── diagrams/             # PlantUML sources (use case, component, sitemap, wireframes)
│   └── evidence/             # initial-prompt.md, first-output.zip (T4), pre-redesign-src.zip,
│                             # redesign-before/ and redesign-after/ screenshots
├── package.json, package-lock.json, .npmrc, vite.config.js   # pinned build setup
├── src/                      # website source (Vite root)
│   ├── index.html
│   ├── css/styles.css
│   ├── js/                   # main, i18n, translations, storage, motion, navigation,
│   │   │                     # skill-keyboard, particles, reveal, project-cards, easter-egg
│   │   └── keyboard3d/       # lazy WebGL chunk: index, geometry, layout, icons
│   ├── assets/               # profile photo, favicon, icons/, fonts/, projects/
│   └── public/licenses/      # licence texts copied to dist/ (Geologica OFL, Three.js MIT)
├── dist/                     # build output (not committed): upload its contents to htdocs
└── submission/
```

> This repository is public. Never commit passwords, tokens, test logins or private data.
> Every hosting platform and public URL used in this project must work over HTTPS.
