# TSIS #01 personal website

Interactive, multilingual developer portfolio of **Rauan Tuken** (Information Systems student at KBTU). Static single page built with semantic HTML5, CSS3 and vanilla JavaScript (native ES modules). No backend, database, authentication, analytics or external runtime dependencies.

**Status:** first usable version (T4, 2026-12-01). Not deployed yet. Full testing, accessibility audit and supervisor review are still pending.

## Student

- Rauan Tuken — Kazakh-British Technical University (KBTU), Information Systems.
- Public profile: https://github.com/rauantuken06
- Student ID and group are submission metadata only and are not published in this repository or on the website.

## Links

| Item | URL |
|---|---|
| Live site (InfinityFree, HTTPS) | Not deployed yet |
| GitHub profile | https://github.com/rauantuken06 |
| Repository | To be added after publication |

## Scope

One page with nine sections, each marked with `data-section`: `intro`, `education`, `subjects`, `experience`, `activities`, `projects`, `plans`, `contact`, `privacy`.

Implemented features:

- **Three languages** — English (default, written in the HTML), Kazakh and Russian. Buttons `data-testid="lang-en" | "lang-kk" | "lang-ru"` update all text, `<html lang>`, the page title, the meta description, `alt` and `aria-label` texts. The choice is saved in `localStorage` (`portfolio.lang` only) and restored on the next visit; storage errors are handled in memory.
- **Hero** with name, role, short intro, GitHub button and the optimised profile photo.
- **Interactive skill keyboard** (11 keys) — CSS 3D deck (`perspective`, `rotateX`, `translateZ`), real `<button>` keys with `aria-pressed`, mouse, touch and keyboard support (roving tab stop, arrow keys, Home/End, first-letter jump, Enter/Space), localized description panel, flat grid on mobile, readable list without JavaScript. The list of 8 KBTU courses is always visible.
- **Canvas particle background** — at most 80 particles (desktop) or 30 (mobile, ~30 fps), paused when the tab is hidden, off with reduced motion.
- **Motion levels** — `full` (desktop, fine pointer), `lite` (touch or ≤ 768 px), `static` (`prefers-reduced-motion: reduce`). Section transitions only move content slightly; they never hide it.
- **Experience timeline**, **interactive project cards** (pointer glow, tilt ≤ 6° in the full level), interests, plans, contact (GitHub only) and the privacy statement.
- Optional Easter egg: type `hoop` (or tap "Basketball" three times) for a short ball animation. Nothing is stored.

All text comes from the content inventory in [docs/02_content_privacy.md](docs/02_content_privacy.md).

## How to run

ES modules need an HTTP server; opening `src/index.html` with `file://` shows only the no-JavaScript version.

```bash
# from the repository root
python -m http.server 8765 --bind 127.0.0.1 --directory src
# then open http://127.0.0.1:8765/
```

Any static server works. To test mobile layout, use the browser's device toolbar at 375 px width. To test reduced motion, emulate `prefers-reduced-motion: reduce` in DevTools (Rendering panel).

**Deployment (planned):** upload the *contents* of `src/` (not the folder itself) to the InfinityFree `htdocs` folder. All paths are relative (`css/…`, `js/…`, `assets/…`).

## Repository map

```text
├── AGENTS.md                 # rules for AI agents working on this repository
├── LICENSES.md               # asset inventory and licence policy
├── README.md
├── submission.json           # submission metadata (filled in at submission time)
├── ai/                       # AI exchange evidence (exchange-01 … 06)
├── docs/
│   ├── 01_requirements.md    # requirements baseline v0.2 (10 FR, 8 NFR, 10 US, 23 AC)
│   ├── requirements.csv      # same baseline in CSV
│   ├── 02_content_privacy.md # content inventory (kk, ru, en), privacy, ethics
│   ├── 03_design.md          # architecture, design decisions, traceability
│   ├── 04_testing.md … 07_reflection.md
│   ├── 08_checkpoints.md     # supervision checkpoints
│   ├── tests.csv             # test log (to be filled during testing)
│   ├── diagrams/             # PlantUML sources (use case, component, sitemap, wireframes)
│   └── evidence/             # initial-prompt.md, first-output.zip (T4 snapshot)
├── src/                      # the website (upload the contents to htdocs)
│   ├── index.html
│   ├── css/styles.css
│   ├── js/                   # main, i18n, translations, storage, motion, navigation,
│   │                         # skill-keyboard, particles, reveal, project-cards, easter-egg
│   └── assets/               # profile-photo.webp, favicon.svg
└── submission/
```

> This repository is public. Never commit passwords, tokens, test logins or private data.
> Every hosting platform and public URL used in this project must work over HTTPS.
