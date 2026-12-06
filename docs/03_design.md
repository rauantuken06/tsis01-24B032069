# Design

**Project:** Rauan Tuken — Interactive Developer Portfolio
**Stage:** TSIS #01, T3 (Software Design and UML)
**Status:** Draft v0.3 (WebGL redesign approved by the student on 2026-12-02; see "WebGL skill keyboard and visual redesign (v0.3)"), prepared for supervisor review. Not approved by the supervisor. Sections marked *superseded* describe the T3/T4 design and are kept for traceability.
**Date prepared:** 2026-12-01
**Inputs:** [01_requirements.md](01_requirements.md), [requirements.csv](requirements.csv), [02_content_privacy.md](02_content_privacy.md), [LICENSES.md](../LICENSES.md)

**Design inspiration.** The visual mood (dark space theme, glowing accents, an interactive keyboard of skills) is inspired by the public project `Naresh-Khatri/3d-portfolio` on GitHub. It is used **only** as inspiration. No source code, assets, layout, 3D models, texts or branding are copied. That project uses a WebGL-based 3D stack with libraries (Next.js, React, a 3D runtime and a ready-made keycap model). Since v0.3 this design also uses WebGL, through Three.js, but with original procedural geometry, original layout, colours and symbols, vanilla JavaScript and no UI framework (see AD-08). Its code, model, logos, sounds and page composition were inspected and not copied.

## Sitemap and wireframes

The site is **one page** (`src/index.html`) with anchor navigation. All diagrams are editable PlantUML source files in [diagrams/](diagrams/).

| Diagram | File | Shows |
|---|---|---|
| Sitemap | [diagrams/sitemap.puml](diagrams/sitemap.puml) | Header, language selector, 9 sections in order, footer, external links |
| Desktop wireframe (1280 × 800) | [diagrams/wireframe-desktop.puml](diagrams/wireframe-desktop.puml) | Full header with 9 links and 3 language buttons, hero with photo, skill keyboard, timeline, project cards, all 9 sections |
| Mobile wireframe (375 px) | [diagrams/wireframe-mobile.puml](diagrams/wireframe-mobile.puml) | Compact header with menu button and language buttons, stacked sections, flat keyboard grid |

Section order (same in navigation, HTML and sitemap): `intro` → `education` → `subjects` → `experience` → `activities` → `projects` → `plans` → `contact` → `privacy`.

**How to render.** Use any PlantUML renderer (for example the VS Code PlantUML extension or the PlantUML jar) with UTF-8 encoding (`-charset UTF-8`), because the files contain Kazakh and Russian letters. The use-case and component diagrams set `!pragma layout smetana`, so Graphviz is not needed. SVG exports are not committed yet; they will be added to `docs/diagrams/` after the diagrams are reviewed.

## UML diagrams

| Diagram | File | Purpose |
|---|---|---|
| Use-case diagram | [diagrams/use-case.puml](diagrams/use-case.puml) | Actors (visitor, recruiter, technical interviewer, motion-sensitive / assistive-technology user, instructor / grader) and their goals, linked to US-01 … US-10 |
| Component diagram | [diagrams/component.puml](diagrams/component.puml) | HTML, CSS and JavaScript modules, local storage, hosting and external links, and how they depend on each other |

## Architecture and page structure

### Overview

The portfolio is a **static, progressively enhanced single page**:

1. **Content layer — HTML.** All essential content is written in semantic HTML in English (the default language). The page is complete and readable without JavaScript and without any animation (NFR-08).
2. **Presentation layer — CSS.** One stylesheet with design tokens, a mobile-first layout, the CSS 3D skill keyboard and three motion tiers.
3. **Behaviour layer — JavaScript.** Small ES modules add language switching, the mobile menu, the interactive keyboard, the particle background, section transitions and card effects. Every enhancement is optional: if one module fails, the content and the other modules still work. *(Since v0.3: one runtime library, Three.js, is bundled by Vite into a lazily loaded chunk for the 3D keyboard; see AD-08 and AD-09.)*

There is no backend, database, authentication, analytics, tracking, chat or multiplayer. The only data the page writes is the language choice in `localStorage`.

### File structure (T3 plan, superseded by v0.3 — see "Files and build" below)

```text
src/
├── index.html              # all content (EN default), 9 sections, grading markers
├── css/
│   └── styles.css          # tokens, layout, components, keyboard 3D, motion tiers
├── js/
│   ├── main.js             # entry point: detects capabilities, starts modules safely
│   ├── i18n.js             # LanguageController: apply language, metadata, buttons
│   ├── translations.js     # one dictionary: en / kk / ru with identical keys
│   ├── storage.js          # safe localStorage wrapper (try/catch, validation)
│   ├── motion.js           # motion tier: full / lite / static
│   ├── navigation.js       # mobile menu, active link, close on select
│   ├── skill-keyboard.js   # keyboard interaction and description panel
│   ├── particles.js        # canvas 2D particle background
│   ├── reveal.js           # section transitions and timeline animation
│   ├── project-cards.js    # pointer tilt and focus glow on project cards
│   └── easter-egg.js       # optional, original "hoop" Easter egg
└── assets/
    ├── profile-photo-480.webp  # 480 × 600 px, 30,486 bytes
    └── profile-photo-720.webp  # 720 × 900 px, 48,352 bytes
```

The content of `src/` is uploaded to the InfinityFree `htdocs` folder. ES modules need an HTTP server: during development the page is opened through a local static server (for example `python -m http.server`), not with `file://`.

### HTML skeleton (planned)

```html
<html lang="en" class="no-js">
<head> charset UTF-8, viewport, title, meta description, styles.css,
       <script type="module" src="js/main.js"> </head>
<body>
  <a class="skip-link" href="#main">Skip to main content</a>
  <canvas class="bg-particles" aria-hidden="true"></canvas>
  <header>  brand · <nav aria-label> 9 links · menu button ·
            <div role="group"> lang-en · lang-kk · lang-ru buttons (data-testid) </header>
  <main id="main">
    <section id="intro" data-section="intro" aria-labelledby="intro-title"> … </section>
    … education, subjects, experience, activities, projects, plans, contact …
    <section id="privacy" data-section="privacy" aria-labelledby="privacy-title"> … </section>
  </main>
  <footer> © 2026 Rauan Tuken … </footer>
</body>
</html>
```

Grading markers are fixed and must not be renamed: `data-testid="lang-kk"`, `data-testid="lang-ru"`, `data-testid="lang-en"` on the three language buttons, and `data-section="…"` with the nine required values on the nine `<section>` elements (exactly one each, AC-13).

### Component responsibilities

| Component | Responsibility | Does **not** |
|---|---|---|
| `index.html` | All content in English, semantic landmarks, grading markers, image `alt`, link `rel` attributes | Contain inline scripts or third-party resources |
| `styles.css` | Tokens, layout, responsive rules, keyboard 3D, motion tiers, focus styles, no-JS styles | Hide content when JavaScript or animation is missing |
| `main.js` | Removes `no-js`, reads the motion tier, starts each module inside its own `try/catch` | Contain feature logic |
| `i18n.js` (LanguageController) | Validates the language, replaces `data-i18n` text and attributes, sets `<html lang>`, title, meta description, `aria-pressed`, saves the choice | Fetch files from the network |
| `translations.js` | Holds `en`, `kk` and `ru` strings with identical keys, taken only from `02_content_privacy.md` | Contain logic |
| `storage.js` | `get(key)` / `set(key, value)` with `try/catch`; falls back to memory | Store anything except `portfolio.lang` |
| `motion.js` | Decides the tier: `full`, `lite` or `static` (see Animation) and updates it when settings change | Start animations itself |
| `navigation.js` | Opens and closes the mobile menu (`aria-expanded`), closes it after a link is selected or on `Escape`, marks the active link | Change the URL structure |
| `skill-keyboard.js` | Key selection with mouse, touch and keyboard; updates the description panel; press animation; roving focus | Show skill levels, percentages or ratings |
| `particles.js` | Draws and animates particles on the background canvas; pauses when the tab is hidden | Capture pointer events or cover content |
| `reveal.js` | Adds `is-visible` to sections and timeline items when they enter the viewport | Keep content hidden if it fails |
| `project-cards.js` | Pointer tilt and glow on devices with a fine pointer | Hide links or descriptions behind hover |
| `easter-egg.js` | Optional visual effect (see below) | Store or send key presses |

## Navigation

- **Sticky header** with the brand ("Rauan Tuken"), 9 anchor links and the language selector.
- **Desktop (≥ 769 px):** all 9 links are visible in one row.
- **Below 1200 px (FR-04):** links are behind a menu button (`aria-expanded`, `aria-controls`). The menu opens as a full-width panel below the header. It closes when a link is selected, when `Escape` is pressed or when the button is pressed again. Focus returns to the menu button. (1200 px, not 768 px, is the actual threshold in `styles.css`/`navigation.js`: it is the width needed to fit all nine nav links on one row in Kazakh, Russian and English without wrapping. Corrected 2026-12-06 after a T5 audit found the design text out of date; see the Change log.)
- **Language selector** stays visible on all widths (it is not inside the menu), so the grader and visitors can always reach `lang-kk`, `lang-ru` and `lang-en`.
- **Skip link** "Skip to main content" is the first focusable element.
- **Scrolling:** sections use `scroll-margin-top` equal to the header height. Smooth scrolling is enabled only with `prefers-reduced-motion: no-preference`.
- **Active link:** `navigation.js` marks the link of the section in view with `aria-current="true"` (enhancement only).
- **External links** (GitHub, repositories, Vercel demo) open in a new tab with `rel="noopener noreferrer"` and a visually hidden "(opens in a new tab)" hint.

## Visual design system

| Token | Value | Use |
|---|---|---|
| `--bg` | `#080910` | Page background |
| `--surface` | `#171727` | Cards, keyboard base, panels |
| `--accent` | `#8B5CF6` (violet) | Borders, glows, key caps, filled buttons (with dark text) |
| `--accent-text` | `#A78BFA` (light violet) | Violet text and links |
| `--accent-2` | `#22D3EE` (cyan) | Focus ring, highlights, timeline line, active key |
| `--text` | `#F8FAFC` | Main text |
| `--text-muted` | `#CBD5E1` | Secondary text |

**Contrast check** (WCAG 2.1, calculated 2026-12-01):

| Pair | Ratio | Result |
|---|---|---|
| `#F8FAFC` on `#080910` / on `#171727` | 18.99 / 16.89 | Pass (AA and AAA) |
| `#22D3EE` on `#080910` / on `#171727` | 10.99 / 9.78 | Pass |
| `#A78BFA` on `#080910` / on `#171727` | 7.30 / 6.49 | Pass |
| `#CBD5E1` on `#171727` | 11.90 | Pass |
| `#8B5CF6` text on `#171727` | 4.17 | **Fail** for normal text → use `#A78BFA` for violet text |
| `#F8FAFC` text on `#8B5CF6` fill | 4.05 | **Fail** for normal text → use `#080910` text on violet fills (4.69, pass) |

**Typography:** system font stack only (`system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`; monospace `ui-monospace, "Cascadia Code", Consolas, monospace` for key caps). No web fonts are downloaded. All three scripts (Latin, Cyrillic, Kazakh Cyrillic) are supported by system fonts.

**Long words:** `overflow-wrap: anywhere` on headings, cards and key caps, because long Kazakh and Russian words can cause horizontal scrolling (risk R5).

## Interactive skill keyboard

The keyboard is an **interactive view of the `subjects` section**. It does not add a new section and does not replace the list of eight KBTU courses, which stays visible as text (FR-06, AC-18).

### Keys and content

Keys show only technologies that are confirmed in `02_content_privacy.md`. There are **no skill levels, bars, stars or percentages**, because they are not confirmed and could be fabricated claims (risk E8).

| Key | Group | Description (English draft) | Source in content inventory |
|---|---|---|---|
| C++ | Languages | Used in the Algorithms and Data Structures course at KBTU. | `subjects` 1 |
| Java | Languages | Used in the Object-Oriented Programming course at KBTU. | `subjects` 2 |
| PostgreSQL | Data | Studied in the Database Systems course at KBTU. | `subjects` 5 |
| Angular | Web | Part of the Web Development course at KBTU. | `subjects` 6 |
| React | Web | Part of the Web Development course at KBTU. | `subjects` 6 |
| Django | Web | Part of the Web Development course at KBTU. | `subjects` 6 |
| DRF | Web | Django REST Framework, part of the Web Development course at KBTU. | `subjects` 6 |
| Android | Mobile | Part of my role as a Full-Stack and Android Developer at ItDevGroup (2026). | `experience` entry 2 |
| Wireshark | Security basics | Basic knowledge from the Cybersecurity Fundamentals course at KBTU. | `subjects` 8 |
| Metasploit | Security basics | Basic knowledge from the Cybersecurity Fundamentals course at KBTU. | `subjects` 8 |
| Sguil | Security basics | Basic knowledge from the Cybersecurity Fundamentals course at KBTU. | `subjects` 8 |

The keyboard label, panel hint, screen-reader instructions, group names and all 11 descriptions in Kazakh, Russian and English are in the content inventory: `02_content_privacy.md`, section `subjects`, "Skill keyboard" (P6, applied). Key labels are technology names and are not translated.

### Structure

```text
<div class="keyboard" role="group" aria-label="Skill keyboard">
  <div class="keyboard__deck">               ← CSS 3D plane (perspective + rotateX)
    <button class="key" aria-pressed="false" aria-controls="key-info"
            data-skill="postgresql">PostgreSQL</button>  … 11 keys
  </div>
</div>
<p id="key-info" class="key-info" aria-live="polite"> description of the selected key </p>
<ol class="course-list"> 8 KBTU courses (always visible) </ol>
```

### Interaction

| Input | Result |
|---|---|
| Mouse hover / keyboard focus | Key lifts slightly (`translateZ`) and glows cyan |
| Click, tap, `Enter` or `Space` | Key "presses" (moves down for 120 ms), becomes `aria-pressed="true"`, the description panel shows its text in the current language |
| Arrow keys inside the keyboard | Move focus between keys (roving `tabindex`; only one key is in the Tab order) |
| `Home` / `End` | First / last key |
| Typing a letter while the keyboard has focus | Moves focus to the next key that starts with that letter |
| Language change | The panel text and the keyboard label are updated by `i18n.js` |

The first key is selected when the page loads, so the panel never looks empty.

### 3D technique (CSS 3D — now used only by the HTML fallback keyboard)

- `.keyboard` has `perspective: 1200px`; `.keyboard__deck` has `transform: rotateX(28deg) rotateZ(-8deg)` and `transform-style: preserve-3d` in the **full** tier.
- Each key is a `<button>` with a key cap made from `box-shadow` layers (the visible "side" of the key) and `transform: translateZ(10px)`. Pressing changes it to `translateZ(2px)` and reduces the shadow.
- Only `transform`, `box-shadow` (on key press only) and `opacity` change, so the browser can animate on the compositor.
- The deck is placed inside a wrapper with `overflow: clip` and `max-width: 100%`, so the tilt cannot cause horizontal scrolling (NFR-03, AC-05).

### Fallbacks

| Situation | Keyboard behaviour |
|---|---|
| **lite** tier (touch device or ≤ 768 px) | Flat grid (3 columns at 375 px), no tilt; short press animation only |
| **static** tier (`prefers-reduced-motion: reduce`) | Flat grid, no transitions; selection changes instantly |
| No JavaScript (`html.no-js`) | Keys are shown as a simple list, each with its description written under it, so all information is visible |

## Animation and particle background

### Motion tiers

`motion.js` decides one tier when the page loads and updates it when the media query changes.

| Tier | When | Effects |
|---|---|---|
| **full** | `prefers-reduced-motion: no-preference` **and** `(hover: hover) and (pointer: fine)` **and** width ≥ 769 px | Tilted 3D keyboard, up to 80 particles at up to 60 fps, card tilt, section transitions, timeline drawing animation, smooth scroll |
| **lite** | No reduced-motion preference, but a touch device, width ≤ 768 px, or `navigator.connection.saveData` | Flat keyboard with press animation, up to 30 particles at about 30 fps, no card tilt, short fade-in transitions |
| **static** | `prefers-reduced-motion: reduce`, or `matchMedia` / canvas not available | No particles (static CSS gradient background), no transitions, no tilt, no smooth scroll, Easter egg disabled |

### Particle background (`particles.js`)

- One `<canvas>` fixed behind the content with `aria-hidden="true"`, `pointer-events: none` and `z-index` below `main`. A static CSS radial gradient (violet and cyan glow on `#080910`) is always present behind it, so the page looks finished without the canvas.
- Particle count = viewport area ÷ 18,000 px², capped at **80** (full) or **30** (lite). Small dots in violet and cyan at low opacity; thin lines join particles closer than about 110 px.
- `devicePixelRatio` is capped at 1.5 to limit pixel work on high-density screens.
- The loop uses `requestAnimationFrame`, starts **after** the first paint (`requestIdleCallback` or a short timeout), pauses on `visibilitychange` when the tab is hidden, and redraws once after a debounced `resize`.
- Target cost: under 2 ms per frame on a mid-range laptop, to be measured in DevTools Performance during the prototype (not measured yet).
- Particles never react to the pointer in a way that hides content, and they do not draw over text (they are behind `main`).

### Section transitions and timeline (`reveal.js`)

- When a section enters the viewport (`IntersectionObserver`, threshold 0.15), it gets `is-visible`. It fades in and moves up 16 px (400 ms, `transform` and `opacity` only).
- **Safety rule:** the "hidden before reveal" state is applied only when the class `motion-ok` is on `<html>`. JavaScript adds this class after it has set up the observer. Without JavaScript, without `IntersectionObserver`, in the static tier or after an error, all content is visible at once. A 3-second fallback timer reveals any section that is still hidden.
- **Experience timeline:** a vertical cyan line grows from top to bottom (`scaleY`) and the two entries (Soup, then ItDevGroup, AC-09) fade in one after the other. The text order in HTML is the same as the visual order.

### Project cards (`project-cards.js`)

- Four cards (Soup Multi-LoRA, Alyp-Satu, ai-word-helper, Training-Run-Monitor) show title, description, status badge and links **at all times**. There is no flip or hover-only content. Soup Multi-LoRA and Training-Run-Monitor are full-width feature cards; Soup Multi-LoRA additionally shows four verified metric stats and a static inline-SVG architecture diagram (no new image asset, no animation loop).
- Full tier: the card tilts up to 6° towards the pointer, with a violet glow at the pointer position. It resets on `pointerleave`.
- Keyboard: `:focus-within` gives the same glow. Links are normal `<a>` elements.
- Status badges: "In development" (violet outline) and "Completed" (cyan outline), translated in all three languages.

### Optional Easter egg (`easter-egg.js`, priority Could)

- **Original idea based on a confirmed interest (basketball):** when the visitor types the letters `h`, `o`, `o`, `p` (no modifier keys, focus not in the skill keyboard), or taps the "Basketball" item three times on a touch screen, a small orange ball made of particles arcs across the background once (about 1.5 s).
- It shows no text, so no translations are needed. It is `aria-hidden`, disabled in the static tier, and has no effect on content or layout.
- Privacy: the module keeps only the last 4 key characters in memory, does not store or send them, and listens only to the page.

## Language switching

### Model

- **One dictionary** in `translations.js`: `{ en: {…}, kk: {…}, ru: {…} }`. All three objects have identical key sets (NFR-07). Keys are grouped by section, for example `nav.subjects`, `intro.role1`, `keys.postgresql.desc`, `meta.title`, `meta.description`, `privacy.statement`.
- **English is the confirmed default language** (A1 and Q4 in `01_requirements.md`) and is also written directly in the HTML. That is why the page works without JavaScript and why `<html lang="en">` is correct on first load.
- Elements that change language have `data-i18n="key"`. Attributes use `data-i18n-attr="alt:intro.photoAlt;aria-label:lang.groupLabel"`.
- Names that do not change (Rauan Tuken, project names, technology names, job titles) are not translated (editorial rules in `02_content_privacy.md`).

### `setLanguage(lang)` sequence

1. Check that `lang` is one of `en`, `kk`, `ru`. Otherwise use `en`.
2. Replace the text of every `[data-i18n]` element and every attribute in `[data-i18n-attr]`. If a key is missing in `kk` or `ru`, use the English text and write a warning to the console (development aid; the coverage check in NFR-07 should prevent this).
3. Set `document.documentElement.lang` to `kk`, `ru` or `en` (AC-03).
4. Set `document.title` and `<meta name="description">` (AC-04).
5. Set `aria-pressed="true"` on the active language button and `false` on the other two (AC-02).
6. Update the skill keyboard panel and any other dynamic text.
7. Save the choice with `storage.set("portfolio.lang", lang)` (FR-02).

No page reload and no network request happen (AC-01). The language switch is the first module to start, so it works even if an animation module fails.

### Start-up

`main.js` reads `storage.get("portfolio.lang")`. If the value is valid, it calls `setLanguage()` with it. If not, the page stays in English. To avoid a visible flash of English for returning kk/ru visitors, the language is applied before the reveal animations start.

## Storage

| Key | Value | Where | Why |
|---|---|---|---|
| `portfolio.lang` | `en`, `kk` or `ru` | `localStorage` | Restore the chosen language (FR-02, AC-02) |

Nothing else is stored: no cookies, no session storage, no IndexedDB, no Easter egg state and no analytics identifiers. This matches the privacy statement in `02_content_privacy.md` and AC-16.

### Graceful error handling

| Problem | Handling | Visible result |
|---|---|---|
| `localStorage` blocked or throws (private mode, disabled storage, full quota) | `storage.js` catches the error and keeps the value in memory | Language switch works; the choice is not remembered after reload |
| Stored value is not `en`, `kk` or `ru` | Ignored and removed | Page opens in English |
| Missing translation key | English text is used; console warning | No empty text |
| JavaScript disabled or a module fails to load | `no-js` class stays; CSS shows all content and the keyboard as a list | Complete English page |
| An enhancement throws an error | `main.js` starts each module in its own `try/catch` | Other features keep working |
| `IntersectionObserver` not supported | `reveal.js` does not hide anything | All sections visible |
| Canvas 2D not supported | `particles.js` does nothing | Static gradient background |
| Profile photo fails to load | `alt` text is shown in a framed box with fixed size (no layout shift) | Text alternative |
| External site is down (GitHub, Vercel) | Not controlled by the portfolio; links are checked before release (NFR-04) | Normal browser error in the new tab |

## Responsive design

Mobile-first CSS. The navigation and motion tiers use different breakpoints (corrected 2026-12-06 to match the implementation; see the Change log):

| Width | Layout |
|---|---|
| < 769 px (mobile, tested at 375 px) | Compact header (brand + menu button), language buttons centred in a row below (re-centred 2026-12-06, bug fix T9-MU02 — previously left-aligned; see `docs/04_testing.md` "T9 — post-deployment usability fixes"); one column; hero photo above the text at 240 × 300 px; flat keyboard grid with 3 columns; vertical timeline on the left; project cards stacked; lite or static motion tier |
| 769–1199 px (tablet) | Compact one-row header (brand, languages, menu button); the nine nav links stay behind the menu button at this width too, so the longer kk/ru labels never wrap; two-column hero; keyboard flat with 4 columns; project cards in 2 columns |
| ≥ 1200 px (desktop, checked at 1280 × 800) | One-row navigation with all nine links; two-column hero (text left, photo right, 300 × 375 px); tilted 3D keyboard with the description panel on the right; project cards in 3 columns |

Without JavaScript (`html.no-js`), the nav links are never hidden behind a button at any width: at 769–1199 px they take their own row below the header instead.

**Photo:** the file is 600 × 1065 px. It is shown in a 4 : 5 frame with `object-fit: cover; object-position: top`, with `width` and `height` attributes to prevent layout shift. 600 px wide is about 2× the largest display width (300 px), so no larger file is needed.

**Above the fold (AC-07):** at 1280 × 800 the name, both role lines, the career goal sentence and the GitHub button are in the left column of the hero and fit above the fold. The photo is on the right and does not push the text down.

**No horizontal scrolling (NFR-03, AC-05):** no fixed widths; `max-width: 100%` for images, canvas and keyboard; 3D deck clipped inside its wrapper; `overflow-wrap: anywhere` for long words; checked in all three languages.

## Accessibility, privacy and performance strategies

### Accessibility (NFR-02)

- Semantic landmarks (`header`, `nav`, `main`, `section` with headings, `footer`) and one `h1` (the name).
- All interactive elements are real `<button>` or `<a>` elements and work with keyboard and touch. Touch targets are at least 44 × 44 px.
- Visible focus ring: 3 px cyan (`#22D3EE`) outline with offset, on all focusable elements.
- Skill keyboard: `role="group"` with a label, `aria-pressed` on keys, a polite live region for the description, arrow-key navigation, and a text list of courses that is always visible.
- `prefers-reduced-motion: reduce` turns off particles, tilt, transitions and smooth scroll (static tier).
- The canvas and Easter egg are `aria-hidden`. No information is given only by colour or only by motion.
- Profile photo `alt` text in all three languages (from `02_content_privacy.md`).
- Contrast pairs are listed in the Visual design system table above.

### Privacy (NFR-06)

- No third-party requests: no CDN, web fonts, analytics, embeds, maps or iframes. The inspiration project is not loaded or linked from the site.
- Only one `localStorage` key (`portfolio.lang`). The Easter egg does not store key presses.
- Only confirmed public content from `02_content_privacy.md`. No email, phone, student ID or address in HTML, JavaScript, comments or file names.
- Pending deployment check: InfinityFree may add its own cookie and JavaScript check (risk E14). AC-16, NFR-06 and NFR-08 are **not** changed until this is verified on the real host.

### Performance (NFR-01)

Budget (uncompressed sizes; to be measured during the prototype):

| Resource | Budget |
|---|---|
| `index.html` | ≤ 35 KB |
| `styles.css` | ≤ 35 KB |
| All JavaScript modules together (including the three-language dictionary) | ≤ 60 KB |
| `profile-photo-480.webp` / `profile-photo-720.webp` (responsive `srcset`, only one is downloaded per device) | 29.8 KB / 47.2 KB |
| Fonts, third-party files | 0 KB |
| **Total page weight** | **≤ 160 KB** (requirement: ≤ 1 MB) |
| Requests | ≤ 14 |

- Scripts are ES modules (deferred by default), so they do not block rendering.
- The profile photo is the probable LCP element: `fetchpriority="high"`, no lazy loading, fixed `width` / `height`.
- Particles start after the first paint and are capped by tier; the loop pauses in hidden tabs.
- Animations use only `transform` and `opacity` (plus `box-shadow` on a key press).
- Target: Lighthouse mobile Performance ≥ 90 and Accessibility ≥ 90 (not measured yet).

## WebGL skill keyboard and visual redesign (v0.3)

Approved by the student on 2026-12-02. Requirement changes: baseline v0.3 in `01_requirements.md` (FR-06, NFR-01, NFR-02, NFR-06, NFR-07, AC-21 extended; AC-24, AC-25, AC-26 added).

### Architecture

```text
skill-keyboard.js (always)                     keyboard3d/ (lazy chunk, Three.js)
┌──────────────────────────────┐   import()   ┌──────────────────────────────────────┐
│ 11 HTML <button> keys        │ ───────────▶ │ index.js   renderer, camera, lights,  │
│ aria-pressed, roving tabindex│              │            input, render loop         │
│ description panel (aria-live)│ ◀── onPick ─ │ geometry.js keycaps, case, plate      │
│ select() = single source     │ ─ setSelected│ layout.js  65 %-style layout, 11 slots│
│ of truth                     │ ─ setHover ▶ │ icons.js   SVG → 1024² texture atlas  │
└──────────────────────────────┘              └──────────────────────────────────────┘
```

- **Start-up:** if `WebGL2RenderingContext` exists, data saving is off and `IntersectionObserver` is available, the 3D layout is reserved at once (no layout shift later). No WebGL context is created at start-up.
- **Loading:** when the subjects section is within 800 px of the viewport, a WebGL 2 context is tested and `keyboard3d/index.js` is imported. If anything fails, the stage is removed and the HTML keyboard stays (AC-24).
- **Synchronisation:** clicking or tapping a 3D key calls the same `activate()` as the HTML button; focusing or hovering an HTML key highlights the 3D key. The description panel is HTML outside the canvas, so it is translated and announced (`aria-live`).
- **Accessibility:** the canvas is `aria-hidden` and not focusable. Keyboard, screen-reader and test access use the HTML keys, which stay visible as a compact row next to the panel.

### Scene

| Part | Implementation |
|---|---|
| Layout | 65 %-style board, 5 rows × 13 u; 11 skill keys in a cluster (rows 1–3), all other caps blank; accent Esc (lavender) and Enter (cyan); darker modifiers |
| Keycaps | Procedural sculpted caps: tapered skirt, rounded shoulder (0.085 u), dished top (0.036 u), row-dependent height and tilt (Cherry-like profile) |
| Case and plate | Extruded case with a recessed well and bevelled outer and inner edges; dark switch plate; instanced switch housings |
| Materials | `MeshStandardMaterial`: matte PBT-like caps (roughness 0.5–0.62), anodised case (metalness 0.55, roughness 0.36); room environment map at low intensity |
| Lighting | Hemisphere light, key light with PCF shadows (full tier), violet rim light, ACES tone mapping |
| RGB | Additive gradient underglow between the keys (slow colour drift in the full tier) and a cyan halo under the selected key |
| Legends | One 1024 × 1024 atlas, one 256 × 256 cell per keycap; per-instance atlas offset and highlight added to the standard shader with `onBeforeCompile` |
| Draw calls | Instanced meshes per row profile and width: measured 47 per frame at 1280 px (full tier, with shadow pass) and 23 at 375 px (lite) |

### Interaction and motion

| Input | Result |
|---|---|
| Mouse hover over a 3D key | Pointer cursor, key lifts 0.035 u, soft glow |
| Click or tap on a 3D key | Spring keypress (about 4 mm travel, fast press, slightly bouncy release; fixed 1/240 s sub-steps keep it stable on slow frames), HTML key becomes `aria-pressed="true"`, panel updates |
| Drag (mouse or horizontal touch) | Rotates the camera within limits (yaw ±38°, pitch 24–68°); eases back after 2.6 s; vertical touch scrolling stays native (`touch-action: pan-y`) |
| Mouse position (full tier) | Small parallax (±3.5° yaw, ±2° pitch) and a slow camera "breathing" of ±1.2° |
| HTML keys (Tab, arrows, Home, End, letters, Enter, Space) | Unchanged from T4; the 3D key mirrors focus and selection |

| Tier | 3D behaviour |
|---|---|
| full (desktop, fine pointer) | Shadow map, pixel ratio ≤ 2, parallax, RGB drift, up to 60 fps while visible |
| lite (touch or ≤ 768 px) | No shadow map (contact shadow texture instead), pixel ratio ≤ 1.5, ≤ 30 fps, renders only while something moves |
| static (`prefers-reduced-motion`) | One still frame; selection is drawn instantly; no camera movement or keypress animation |

Rendering stops completely while the stage is outside the viewport (`IntersectionObserver`) or the tab is hidden (`visibilitychange`), and after the scene settles in the lite and static tiers (AC-25). A lost WebGL context switches back to the HTML keyboard.

### Mobile camera framing fix (T9, 2026-12-06)

Below 769px (the same breakpoint `.kb3d__stage` already used in CSS), the camera originally zoomed into just the skill-key cluster rather than the whole board, and only solved its distance for the board's on-screen *width* — never its height. A genuine second-person manual usability report found this cropped parts of the keyboard on a phone and made the small on-screen keys hard to tap accurately (`docs/04_testing.md`, `T9-MU01`). The fix keeps the same resting view angle and camera model, but below 769px now frames the *entire* keyboard case by solving for the camera distance analytically from the case's full 3D bounding box against the container's actual aspect ratio, satisfying both the width and height constraints at once; a touch-only fallback in the pick function additionally selects the nearest skill key within a 26px tap radius when an exact raycast misses. Desktop/tablet framing (≥769px) is unchanged. This is a bug fix to the existing design, not a new design decision — the camera model, motion tiers, and every other row in the two tables above still apply unchanged.

### Visual redesign

- **Typography:** Geologica (SIL OFL 1.1), self-hosted variable subset (weights 300–800, Latin, Russian and Kazakh letters; 33,260 bytes) for display text; system fonts for body text.
- **Hero:** full-viewport composition, two-line editorial name, accent rule beside the roles, arched portrait with rim light, halo and an orbit ring.
- **Sections:** large headings with a hairline rule that draws in; education and courses as editorial lists instead of card grids.
- **Experience:** the current Soup internship is a larger highlighted card with a live node; ItDevGroup is a smaller, indented, muted card with a dashed node.
- **Projects:** a full-width feature card (Soup Multi-LoRA) leads the grid, followed by the asymmetric 12-column showcase (7 + 5, then the Training-Run-Monitor full-width feature). Training-Run-Monitor shows a real preview cropped from the student's own repository screenshot; Soup Multi-LoRA shows verified metric stats and a static inline-SVG architecture diagram; Alyp-Satu and ai-word-helper use a typographic composition with outlined numerals.
- **Background:** layered radial gradients and a faint light band, plus the existing capped particles; no grid lines.
- **Unchanged:** all nine sections, grading markers, texts from the content inventory, language switching, mobile menu, motion tiers and the no-JS page.

### Files and build

```text
package.json, package-lock.json, .npmrc     three 0.187.0 (runtime), vite 8.4.1 (build only), exact versions
vite.config.js                              root app/, relative base ./, output src/ (Task 08, 2026-12-06 — see below)
app/js/keyboard3d/                          index.js, geometry.js, layout.js, icons.js (lazy chunk)
app/assets/icons/                           4 logos + 7 original symbols (SVG, bundled into the chunk)
app/assets/fonts/geologica-var.woff2        display font; licence text in app/public/licenses/
app/assets/projects/training-run-monitor.webp   project preview (10,588 bytes)
```

Development: `npm ci`, then `npm run dev`. Production: `npm run build`, then upload the **contents** of `src/` to InfinityFree `htdocs` (all URLs are relative).

**Task 08 (2026-12-06):** the TSIS Submission Guide requires `src/` in the repository to be the exact website uploaded to `htdocs`, not development source. The editable source (everything described above as `src/js/...`, `src/assets/...` etc. in the T3-era text of this document) was moved to `app/`; `vite.config.js` now has `root: 'app'` and `build.outDir: '../src'`, so `npm run build` writes the production files straight into the tracked `src/` directory. No HTML, CSS or JavaScript behaviour changed — see `docs/06_deployment.md` for the full restructuring record and regression results.

### Measured performance (production build, 2026-12-02)

| Resource (dist) | Uncompressed | gzip |
|---|---|---|
| `index.html` | 25,892 B | 5,759 B |
| CSS | 29,618 B | 7,262 B |
| Main JavaScript (all modules except 3D) | 36,531 B | 12,843 B |
| 3D chunk (Three.js + keyboard modules + icons) | 590,343 B | 149,069 B |
| Font (WOFF2) | 33,260 B | — |
| Profile photo + project preview (WebP) | 29,826 B + 10,588 B | — |
| **Everything a full page view loads** | **756,609 B** | about 247 KB |

- **Initial load without the 3D chunk:** 7 requests in total after scrolling, 252,524 bytes transferred from `vite preview` (which compresses); the first screen transfers about 89 KiB (Lighthouse).
- **Worst case if InfinityFree does not compress:** 756,609 bytes, still below the 1 MB limit (NFR-01, AC-26). Whether InfinityFree compresses is not yet verified.
- **Lighthouse 13.6.0 (headless Chrome on this machine, no GPU):** Accessibility 100 and Best Practices 100 in every run; CLS 0–0.004. Performance varied between runs: mobile 67, 66, 67, 79; desktop 59, 70. A one-line calibration page scored 100 and 72 in two runs on the same machine (a 1.8 s "unattributable" long task without any script), and the pre-redesign prototype scored 53 (mobile). These scores therefore do **not** verify NFR-01 either way; the check must be repeated in a normal browser with a GPU or on the deployed site.

## Design decisions and trade-offs

| ID | Decision | Alternatives considered | Why this option | Trade-offs |
|---|---|---|---|---|
| **AD-01** *(superseded by AD-08 on 2026-12-02; CSS 3D remains only in the HTML fallback keyboard)* | **CSS 3D transforms** (`perspective`, `rotateX`, `translateZ`) for the skill keyboard | (a) WebGL with a library such as Three.js / React Three Fiber and a 3D model; (b) native WebGL written by hand (no library); (c) static image or SVG of a keyboard | Meets "no external runtime dependencies" and NFR-07 (vanilla only), which rules out (a). Compared with (b), it needs far less code (no shaders, buffers or matrix maths). Each key is a real `<button>`, so it is accessible, translatable and testable. Almost no extra download, so the 1 MB / Lighthouse ≥ 90 budget is safe. Works on all target browsers and is easy to turn off for reduced motion. | Less realistic than a real 3D model: no free camera, lighting or physics. The 3D look is limited to a tilted plane with layered shadows. |
| **AD-02** | **Canvas 2D** particle background written by hand | (a) particles.js / tsParticles library; (b) CSS-only animated dots; (c) native WebGL shader (no library) | No library, unlike (a); much simpler than a native WebGL shader (c); smoother and more flexible than many CSS-animated elements (b); about 3–4 KB of code; full control over count, frame rate and pausing; can be switched off completely. | Must be written and tuned by hand; lines between particles are O(n²), so the count must stay capped (80 / 30). |
| **AD-03** | **One page with a client-side translation dictionary**; English in the HTML | (a) three separate HTML pages (`/en/`, `/kk/`, `/ru/`); (b) JSON files loaded with `fetch()` | Matches the grading model (three buttons on one page that change `lang`, title and metadata). No network requests when switching (AC-01). English HTML gives a full no-JS fallback (NFR-08). | Search engines mainly see the English version; kk and ru text is in JavaScript and duplicated across the dictionary. Acceptable for a personal portfolio. |
| **AD-04** *(superseded by AD-09 on 2026-12-02)* | **Native ES modules without a build step** | (a) one large script file; (b) bundler (Vite, webpack); (c) a framework (React, Vue) | Clear responsibilities per file; no tooling or `node_modules` (NFR-07); InfinityFree only needs static files. | Several small requests instead of one; the page cannot be opened via `file://` during development (needs a local static server). |
| **AD-05** | **Progressive enhancement** with three motion tiers (full / lite / static) | (a) same effects for all devices; (b) content rendered by JavaScript | All essential content stays in HTML and is visible without JavaScript or animation. Mobile and reduced-motion users get a lighter page. Effects cannot hide essential content. | Every effect needs a tested fallback, so there are more CSS states to check (no-js, lite, static). |
| **AD-06** | **`localStorage` with a safe wrapper** for the language only | (a) cookie; (b) no persistence; (c) URL parameter `?lang=kk` | No cookie (AC-16); simple; fully disclosed in the privacy statement. The wrapper handles blocked storage. | The choice is per browser and device. Shared links do not carry the language. |
| **AD-07** | **Keyboard shows confirmed technologies with source-based descriptions, no skill levels** | (a) skill bars or percentages; (b) a long list of tools | Avoids fabricated claims (E8); every key can be traced to a KBTU course or the ItDevGroup role. | Less "impressive" than ratings; descriptions are short and similar for keys from the same course. |
| **AD-08** | **WebGL keyboard with Three.js** (`three@0.187.0`), procedural geometry, loaded lazily; the HTML keyboard stays the source of truth | (a) keep CSS 3D (AD-01); (b) hand-written native WebGL; (c) Three.js with a ready-made glTF model; (d) React Three Fiber / Spline | Only real WebGL gives lighting, soft shadows, sculpted keycaps and a free camera at the quality the student asked for. Three.js is far less code than (b) and is tree-shaken by Vite. Procedural geometry (no model file) keeps the asset original and small, unlike (c). (d) would need React, which NFR-07 still excludes. | About 590 KB of JavaScript (about 150 KB gzip) for the 3D chunk; GPU and battery cost while visible; keys are pixels, so a second (HTML) keyboard is required for accessibility, translation and tests; software-rendered or old devices may be slow (mitigated by tiers and fallbacks). |
| **AD-09** | **Vite build** (`vite@8.4.1`, build only) producing plain static files in `src/` (the committed production output since Task 08; originally `dist/`, not committed, before the TSIS Submission Guide's `src/`-is-the-website requirement was addressed) | (a) no build step with a vendored `three.module.min.js` and an import map; (b) webpack or Rollup directly | Exact versions with a lockfile, tree-shaking, hashed file names and one lazily loaded chunk; the output is still static files for InfinityFree. | A build step and `node_modules/` for development; the source (now in `app/`) can no longer be served directly with `python -m http.server` (bare `three` imports need Vite). |
| **AD-10** | **Logos only where the licence or trademark terms were verified** (Angular, Android robot, React, Django); original symbols for the other seven keys | (a) all eleven logos from an icon set; (b) text labels on keycaps | Simple Icons is CC0 as a collection, but individual logos keep their owners' terms. PostgreSQL forbids showing its logo next to other logos; Oracle reserves the Java logo; no terms were found for C++, Wireshark, Metasploit and DRF; Sguil has no logo. | Seven keys use original symbols that are less instantly recognisable than official logos; credits and the exact Android attribution are shown in the footer. |

### Why CSS-based 3D instead of a full WebGL framework (T3 reasoning, superseded by AD-08)

WebGL itself is a browser API. **Native WebGL does not need any external dependency**, so it would not break NFR-07 on its own. The dependency problem appears only with a library such as Three.js. The reasons below compare CSS 3D with both options.

1. **Dependencies and code size:** NFR-07 allows only HTML, CSS and vanilla JavaScript with no dependencies. Three.js would add an external runtime dependency (roughly 150 KB or more minified, before any models or textures), so it is not allowed. Native WebGL is allowed, but a keyboard scene would need hand-written shaders, buffers, a camera and matrix maths. That is much more code to write, test and maintain than a few CSS transforms.
2. **Performance budget:** a WebGL scene (with or without a library) with a keyboard model or geometry, textures and a continuous render loop would use more of the 1 MB budget and more GPU and battery time, which makes Lighthouse mobile ≥ 90 harder on low-end phones. CSS transforms run on the compositor and cost almost nothing to download.
3. **Accessibility and testing:** in a WebGL canvas, keys are pixels. They need a second, hidden DOM for screen readers, keyboard focus, translations and automated tests. With CSS 3D, each key is a normal `<button>` with text that `i18n.js` can translate and graders can query.
4. **Fallbacks:** removing a CSS `transform` gives a working flat grid. A WebGL scene needs a completely separate fallback.
5. **Risk and time:** CSS 3D can be built and debugged with browser DevTools in the available time. A downloaded 3D model would also need its own licence and source record in `LICENSES.md`.

The cost is visual realism (no real lighting, camera or physics). For a portfolio whose main goals are clear content, fast loading and accessibility, this is an acceptable trade-off.

## Reused components

"Reused" here means UI patterns that are written once in CSS and used many times in this project. No third-party components, code or assets are reused.

| Pattern | Used in |
|---|---|
| Section header (eyebrow label + `h2`) | All 9 sections |
| Surface card (`--surface`, border, glow on hover/focus) | Education entries, project cards, privacy note, contact box |
| Badge | Project status ("In development", "Completed"), "Current" in the timeline |
| Chip | Activities (basketball, gym training, video games) |
| Button (filled violet with dark text / outline cyan) | GitHub button, repository and demo links, language buttons, menu button |
| Key | Skill keyboard |
| Timeline item | Experience entries |

## Requirement traceability

| Requirement | Design element | Diagram |
|---|---|---|
| FR-01 / US-07 | 9 `<section data-section>` elements, fixed order, `id` = section name | Sitemap, wireframes, component |
| FR-02 / US-01 | Language selector with `data-testid`, `i18n.js`, `translations.js`, `storage.js` | Use case, component, wireframes |
| FR-03 / US-02 | `setLanguage()` steps 3–4 (lang, title, meta description) | Component |
| FR-04 / US-03 (AC-05, AC-06, AC-23) | Sticky header, mobile menu below 1200 px, `navigation.js`; lite and static motion levels for mobile and motion-sensitive visitors | Wireframes (mobile), sitemap, use case |
| FR-05 / US-04 | Hero (`intro`) with text left, photo right, GitHub button above the fold | Desktop and mobile wireframes |
| FR-06 / US-09 (AC-17, AC-18, AC-21, AC-22, AC-24) | Education list; `subjects` with WebGL skill keyboard (AD-08), synchronised HTML keyboard **and** visible course list; no-WebGL and no-JS fallbacks | Wireframes, sitemap, component |
| FR-07 / US-05 | Animated vertical timeline, Soup first, ItDevGroup second | Wireframes |
| FR-08 / US-06 | Interactive project cards with status badges, repository links and the Training-Run-Monitor demo link | Wireframes, sitemap |
| FR-09 / US-10 | Activities chips, plans text | Wireframes |
| FR-10 / US-08 | Contact box with GitHub and Telegram links; privacy statement section | Wireframes, sitemap |
| NFR-01 (AC-25, AC-26) | Performance budget, motion tiers, particles capped at 80 / 30; lazy 3D chunk, pixel-ratio and draw-call limits, rendering paused off-screen and in hidden tabs; measured bundle sizes | Component |
| NFR-02 | Accessibility strategy, contrast table, keyboard interaction, static tier for `prefers-reduced-motion`, `motion-ok` gating so effects never hide content | Use case (motion-sensitive user) |
| NFR-03 | Mobile-first layout, clipped 3D deck, `overflow-wrap` | Mobile wireframe |
| NFR-04 | Only relative and HTTPS URLs; external links checked before release | Component (hosting, external links) |
| NFR-05 | HTML skeleton (charset, viewport, title, description) | — |
| NFR-06 | No third-party requests, one storage key, Easter egg stores nothing | Component |
| NFR-07 | Vanilla ES modules, no UI framework; Three.js (runtime) and Vite (build) pinned with a lockfile (AD-08, AD-09); one dictionary with identical keys | Component |
| NFR-08 | English HTML, `no-js` styles, error isolation in `main.js` | Component |

## Requirements compatibility review

The interactive design fits the existing baseline. No requirement ID, grading marker or existing acceptance threshold had to change. Some new behaviour was not covered by a requirement or acceptance criterion, so the changes below were proposed. **The student accepted P1–P7 on 2026-12-01, and they are applied** in `01_requirements.md` (baseline v0.2, Change log), `requirements.csv` and `02_content_privacy.md` (v0.3). The final baseline has 10 FR, 8 NFR, 10 US and 23 AC. This is not supervisor approval.

| # | Change (status: applied) | Reason |
|---|---|---|
| P1 | Extend the text of **FR-06**: the subjects section also shows the confirmed technologies as an interactive skill keyboard with a localized description for each key; the course list stays visible. | The keyboard is new behaviour inside an existing section. Extending FR-06 keeps exactly 10 FRs. |
| P2 | Extend the text of **FR-08**: a card may show an HTTPS demo link (Training-Run-Monitor). | The demo link was added in T2 but FR-08 mentions only repository links. AC-12 already checks links. |
| P3 | Extend **NFR-02**: the page respects `prefers-reduced-motion`, and no animation or effect hides essential content. | Reduced motion is in the design brief but not in any requirement. |
| P4 | Extend **NFR-01**: particle count is capped (80 desktop / 30 mobile) and the animation pauses when the tab is hidden. | Makes the animation budget testable. |
| P5 | Add new acceptance criteria (IDs continue from AC-20): **AC-21** (US-09): every keyboard key can be reached and activated with Tab/arrow keys, Enter/Space, mouse and touch, and the panel shows the description in the current language; **AC-22** (US-09): with JavaScript disabled, all 8 courses and all 11 key descriptions are visible as text; **AC-23** (US-03): with `prefers-reduced-motion: reduce` at 375 px, no particle animation runs, no element moves or tilts, and all 9 sections are visible without waiting for any animation. US-03 is reworded to "As a mobile or motion-sensitive visitor …"; its ID and AC-05, AC-06 are unchanged. | Makes the new interactions testable without new FRs. |
| P6 | Add to `02_content_privacy.md`: keyboard label, panel hint and the 11 key descriptions in kk, ru and en; "Skill keyboard" in the buttons table. | New website text must be in the content inventory (AC-10, AC-18 rely on it). |
| P7 | Mark T1 open question **Q4** as answered: English is the default language. | Confirmed in the T3 brief. |

## Design risks

| # | Risk | Mitigation |
|---|---|---|
| D1 | The 3D keyboard or particles reduce Lighthouse mobile performance below 90. | Motion tiers, capped particles, deferred start; measure in the prototype and lower the caps if needed. |
| D2 | The tilted keyboard causes horizontal scrolling at 375 px. | Flat grid in lite/static tiers; clipped wrapper; AC-05 check in all three languages. |
| D3 | Reveal animations leave content hidden if JavaScript fails. | `motion-ok` gating class, 3-second fallback timer, no hidden state in no-JS or static tier. |
| D4 | Too much visual effect makes the site look like a copy of the inspiration project. | Original layout and key design; no 3D models or code from it; inspiration recorded only in this document. |
| D5 | Keyboard descriptions look like skill claims. | Source-based wording only, no levels; descriptions are in the content inventory (P6) and checked against it. |
| D6 | The InfinityFree JavaScript check (E14) interferes with the no-JS fallback or adds a cookie. | Pending check after the first deployment; requirements stay unchanged until then. |
| D7 | The WebGL keyboard is slow or unsupported on some devices (software rendering, old GPUs, lost context). | Lazy loading, tiers, pixel-ratio cap, pausing, stable spring integration, and a complete HTML keyboard fallback (AC-24); Lighthouse must be repeated on real hardware (see "Measured performance"). |
| D8 | Technology logos raise trademark or licence questions. | Logos only where terms were verified, required attribution in the footer, original symbols for the rest (AD-10, LICENSES.md). |
| D7 | The PlantUML diagrams have not been rendered yet. | Rendering will be verified separately with a PlantUML renderer (UTF-8); any syntax problems will be fixed then. |
