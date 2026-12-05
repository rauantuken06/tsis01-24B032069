# Requirements baseline

**Project:** Rauan Tuken — Developer Portfolio
**Assignment:** Software Engineering TSIS #01, stage T1 (Requirements Baseline and Agile Plan)
**Status:** Draft baseline v0.3 (WebGL redesign changes approved by the student on 2026-12-02, see Change log), prepared for supervisor review. Not yet approved by the supervisor.
**Machine-readable copy:** [requirements.csv](requirements.csv) (same IDs, priorities and iterations).

The product is a static, single-page, multilingual (Kazakh, Russian, English) portfolio website for Rauan Tuken, an Information Systems student at Kazakh-British Technical University (KBTU). It is built with semantic HTML5, CSS3 and vanilla JavaScript, uses Three.js (WebGL) for an interactive 3D skill keyboard, is bundled into static files with Vite and is hosted for free on InfinityFree with HTTPS.

## Target audience

| Audience | Why they visit | What they need most |
|---|---|---|
| Recruiters and HR specialists (Kazakhstan and abroad) | Screen a candidate for backend or full-stack internships and junior roles | A short intro, real work experience, projects and a safe way to make contact |
| Technical interviewers and team leads | Check technical background before or after an interview | Project descriptions, stack and links to public GitHub repositories |
| Course instructor and automated grader | Assess TSIS #01 against the course rules | Required sections, `data-section` and `data-testid` attributes, correct metadata, HTTPS |
| University peers and the developer community | Learn about Rauan and the portfolio projects, find common interests | Projects, activities and the GitHub profile |
| Visitors who use mobile phones or assistive technology | Read the site on a small screen or with a screen reader | Responsive layout, correct `lang` attribute, alt text, keyboard access |

## User goals

1. Understand in under 30 seconds who Rauan is, what Rauan studies and which role Rauan is looking for.
2. Read the page in Kazakh, Russian or English and keep the chosen language on the next visit.
3. See real education, subjects and work experience (ItDevGroup, Soup) without exaggeration.
4. Review the three projects (Alyp-Satu, ai-word-helper, Training-Run-Monitor) and open the public code.
5. Learn about personal interests and career plans (backend and full-stack development).
6. Contact Rauan through a public channel (GitHub) without the site exposing private data.
7. Understand what the site does and does not do with visitor data (privacy section).
8. Use the site comfortably on a phone (375 px wide) and on a desktop screen.

## Scope

**In scope (baseline):**

- One static HTML page with nine required sections: `intro`, `education`, `subjects`, `experience`, `activities`, `projects`, `plans`, `contact`, `privacy`.
- Full content in three languages (kk, ru, en) with a client-side language switcher.
- Language-aware `<html lang>`, page title and meta description.
- Responsive dark "developer" design for desktop and mobile.
- Sticky navigation with links to every section and a collapsible menu on small screens.
- Deployment to free InfinityFree hosting with HTTPS.

### Functional requirements (10)

| ID | Requirement | Priority | Iteration |
|---|---|---|---|
| FR-01 | The site is a single HTML page that contains exactly nine content sections. Each section has a `data-section` attribute with one of these values: `intro`, `education`, `subjects`, `experience`, `activities`, `projects`, `plans`, `contact`, `privacy`. | Must | 1 |
| FR-02 | The header contains three language buttons with `data-testid="lang-kk"`, `data-testid="lang-ru"` and `data-testid="lang-en"`. Clicking a button replaces all visible text with the selected language without reloading the page, marks the active button with `aria-pressed="true"` and saves the choice in `localStorage`. On the next visit the saved language is restored. | Must | 1 |
| FR-03 | When the language changes, the script sets `<html lang>` to `kk`, `ru` or `en` and updates `document.title` and `<meta name="description">` to the text for that language. | Must | 1 |
| FR-04 | A sticky header shows navigation links to all nine sections. Below 1200 px (the width needed to fit all nine links in kk, ru and en on one row), the links are hidden behind a menu button that uses `aria-expanded` and closes after a link is selected. | Should | 1 |
| FR-05 | The intro section shows the full name (Rauan Tuken), the current role (Information Systems student at KBTU, Backend Developer Intern at Soup), the career goal (backend and full-stack development) and a link to the GitHub profile `https://github.com/rauantuken06`. | Must | 1 |
| FR-06 | The education section lists Kazakh-British Technical University (major: Information Systems) and School-Gymnasium No. 86 named after Gabit Musurepov. The subjects section lists the eight KBTU courses confirmed by the student as visible text. It also shows the confirmed technologies as an interactive 3D skill keyboard rendered with WebGL, with a technology icon on each skill keycap (or an original symbol where no suitable icon may be used). An HTML version of the keyboard with all 11 keys is always present and stays in sync with the 3D view. Each key shows a localized description of where the technology was studied or used, and no skill levels are shown. | Must | 2 |
| FR-07 | The experience section lists two entries in reverse chronological order: (1) Backend Developer Intern, Soup, Astana (current); (2) Full-Stack and Android Developer, ItDevGroup, Almaty, about three months in 2026. Each entry shows role, company, city and period. | Must | 2 |
| FR-08 | The projects section shows four project cards, in this order: Soup Multi-LoRA (status: completed; a multi-LoRA fine-tuning backend submitted to the Soup Backend Kaggle competition), Alyp-Satu (status: in development), ai-word-helper and Training-Run-Monitor (a tool for monitoring AI/ML model training). Each card shows a title, a short description, a status label and, if the repository is public, an HTTPS link to it. A card may also show an HTTPS link to a live demo (Training-Run-Monitor) or verified technical metrics and a static architecture diagram drawn with inline SVG (Soup Multi-LoRA). | Must | 2 |
| FR-09 | The activities section lists basketball, gym training and video games (Metro Exodus, Red Dead Redemption 2, Cyberpunk 2077). The plans section describes the career goal of becoming a backend and full-stack developer. | Must | 2 |
| FR-10 | The contact section offers the public GitHub profile and the student's public Telegram profile as the only contact methods; no other contact method (email, phone, forms, social network) is shown. The privacy section explains that the site has no forms, cookies, analytics or third-party trackers, no embedded Telegram widget or script, and that `localStorage` stores only the language choice. | Must | 1 |

### Non-functional requirements (8)

| ID | Category | Requirement (measurable) | Priority | Iteration |
|---|---|---|---|---|
| NFR-01 | Performance | Lighthouse Performance score is at least 90 in mobile mode, and the total transferred page weight is at most 1 MB, including the lazily loaded 3D scene, its icons and fonts. The particle background uses at most 80 particles on desktop and 30 on mobile, and its animation pauses when the browser tab is hidden. The 3D keyboard code loads only when the subjects section approaches the viewport. Its renderer uses a device pixel ratio of at most 2 on desktop and 1.5 on mobile, keycap textures of at most 256 × 256 px and at most 60 draw calls per frame, and it renders no frames while the tab is hidden or the scene is outside the viewport. | Should | 2 |
| NFR-02 | Accessibility | Lighthouse Accessibility score is at least 90; text contrast is at least 4.5:1 (WCAG 2.1 AA); all interactive elements work with the keyboard and show a visible focus outline; every `<img>` has a non-empty `alt` attribute. With `prefers-reduced-motion: reduce`, non-essential animation is turned off, and no animation or visual effect hides essential content; the 3D keyboard shows a still frame without camera movement, idle animation or keypress animation, and selection changes are shown instantly. | Must | 2 |
| NFR-03 | Responsiveness | At viewport widths of 375 px, 768 px and 1280 px, in all three languages, `document.documentElement.scrollWidth` is not greater than the viewport width (no horizontal scrolling) and no text overlaps. | Must | 1 |
| NFR-04 | Security and link integrity | The site is served only over HTTPS on InfinityFree. All asset and link URLs are relative or use `https://`. The browser console shows 0 mixed-content warnings, and a link check finds 0 broken links and 0 missing assets (HTTP 404). | Must | 1 |
| NFR-05 | Web standards | The page declares `<meta charset="UTF-8">` and a viewport meta tag, has a meaningful title in each language, and passes the W3C HTML validator with 0 errors. | Must | 1 |
| NFR-06 | Privacy | The published page and repository contain no private email address, phone number, home address or student ID. The site sets no cookies and loads no scripts, fonts, images or trackers from other servers (0 third-party requests in the DevTools Network tab). Open-source code, fonts and icons are allowed only when they are stored in the repository or bundled at build time, served from the site's own origin and listed in `LICENSES.md`. | Must | 1 |
| NFR-07 | Maintainability | The site uses semantic HTML5, CSS3 and vanilla JavaScript ES modules, with no UI frameworks (such as React, Vue or Next.js). It has exactly one runtime dependency, `three` (Three.js), bundled at build time, and one build-only dependency, `vite`. Both versions are pinned exactly in `package.json`, the lockfile is kept in the repository, and no code is loaded from a CDN at runtime. All translations are stored in one dictionary with identical key sets for kk, ru and en (100 % key coverage, checked by a small script or manual comparison). | Must | 1 |
| NFR-08 | Compatibility | The page works without layout or script errors in the current versions of Chrome, Firefox and Edge on desktop and in Chrome on Android or Safari on iOS. With JavaScript disabled, the content is still readable in the default language. | Should | 2 |

### User stories (10)

Each story links to one parent functional requirement.

| ID | Parent | User story | Priority | Iteration |
|---|---|---|---|---|
| US-01 | FR-02 | As a visitor who prefers Kazakh, Russian or English, I want to switch the page language with one click, so that I can read all content in my language. | Must | 1 |
| US-02 | FR-03 | As a screen-reader user or a search engine, I want the page language and metadata to match the visible text, so that the content is pronounced and indexed correctly. | Must | 1 |
| US-03 | FR-04 | As a mobile or motion-sensitive visitor, I want a compact menu, a layout without horizontal scrolling and a calm version of the page without heavy motion, so that I can move between sections easily and comfortably on any device. | Should | 1 |
| US-04 | FR-05 | As a recruiter, I want to see who Rauan is and which role Rauan is looking for at the top of the page, so that I can quickly decide if the profile matches my vacancy. | Must | 1 |
| US-05 | FR-07 | As a recruiter, I want to see real work experience with company, role, city and period, so that I can judge Rauan's practical background. | Must | 2 |
| US-06 | FR-08 | As a technical interviewer, I want to see short project descriptions with their status and links to the code, so that I can review Rauan's technical work. | Must | 2 |
| US-07 | FR-01 | As the course instructor, I want every required section to be present and marked with a `data-section` attribute, so that the automated grader can check the page structure. | Must | 1 |
| US-08 | FR-10 | As a privacy-aware visitor, I want a safe public contact method and a clear privacy note, so that I can contact Rauan and know that the site does not track me. | Must | 1 |
| US-09 | FR-06 | As a recruiter or the course instructor, I want to see Rauan's education and the subjects of the study programme, so that I can understand Rauan's academic background. | Must | 2 |
| US-10 | FR-09 | As a visitor who wants to know the person behind the profile, I want to read about Rauan's activities and future plans, so that I can see Rauan's interests and career direction. | Must | 2 |

### Acceptance criteria (26)

Each acceptance criterion links to one parent user story and uses Given / When / Then.

| ID | Parent | Acceptance criterion |
|---|---|---|
| AC-01 | US-01 | **Given** the page is open in English, **when** the visitor clicks `data-testid="lang-ru"`, **then** within 1 second every element that has a translation key shows Russian text (0 untranslated keys), and the page does not reload. |
| AC-02 | US-01 | **Given** the visitor selected Kazakh, **when** the page is reloaded, **then** the page opens in Kazakh, `lang-kk` has `aria-pressed="true"` and the other two buttons have `aria-pressed="false"`. |
| AC-03 | US-02 | **Given** the page is open in any language, **when** the visitor clicks `lang-kk`, `lang-ru` or `lang-en`, **then** `document.documentElement.lang` equals `kk`, `ru` or `en` respectively. |
| AC-04 | US-02 | **Given** the page is open in any language, **when** the language changes, **then** `document.title` and the `content` of `<meta name="description">` change to the text of the selected language, are not empty, and the title contains "Rauan Tuken". |
| AC-05 | US-03 | **Given** a 375 px wide viewport, **when** the page is loaded in each of the three languages, **then** `document.documentElement.scrollWidth` is at most 375 px. |
| AC-06 | US-03 | **Given** a 375 px wide viewport, **when** the visitor taps the menu button and then a section link, **then** the menu opens with `aria-expanded="true"`, the page scrolls to the selected section, and the menu closes with `aria-expanded="false"`. |
| AC-07 | US-04 | **Given** a 1280 × 800 desktop viewport, **when** the page first loads, **then** the name, current role, career goal and GitHub link of the intro section are visible without scrolling. |
| AC-08 | US-04 | **Given** the intro section, **when** the visitor activates the GitHub link, **then** it opens `https://github.com/rauantuken06` in a new tab, and the link has `rel="noopener noreferrer"`. |
| AC-09 | US-05 | **Given** the experience section, **when** it is displayed, **then** it contains exactly two entries in this order: Soup (Backend Developer Intern, Astana, current) and ItDevGroup (Full-Stack and Android Developer, Almaty, about three months, 2026). |
| AC-10 | US-05 | **Given** the experience section in kk, ru and en, **when** it is compared with the approved content inventory in `docs/02_content_privacy.md`, **then** each entry shows role, company, city and period, and there are 0 claims that are not in the inventory. |
| AC-11 | US-06 | **Given** the projects section, **when** it is displayed in any language, **then** it shows exactly four cards, in this order (Soup Multi-LoRA, Alyp-Satu, ai-word-helper, Training-Run-Monitor), each with a title, a description and a status label, and Alyp-Satu is labelled "in development" in the current language. |
| AC-12 | US-06 | **Given** a project card, **when** a link check is run, **then** every repository link uses `https://` and returns HTTP 200, and a card for a private or unpublished repository has no link (0 broken links). |
| AC-13 | US-07 | **Given** the page is loaded, **when** the grader queries `[data-section="…"]` for each of the nine required values, **then** each query returns exactly one element. |
| AC-14 | US-07 | **Given** the page in each of the three languages, **when** each required section is inspected, **then** it has a visible heading with non-empty text and non-empty body content (0 empty sections). |
| AC-15 | US-08 | **Given** the contact section and the full page source, **when** they are searched for email addresses, phone numbers and student ID patterns, **then** there are 0 matches, and the GitHub profile link and the Telegram profile link are the only contact methods. |
| AC-16 | US-08 | **Given** the privacy section in each language, **when** the visitor reads it and opens the DevTools Network and Application tabs, **then** the text states that there are no forms, cookies, analytics or trackers, the browser shows 0 cookies and 0 third-party requests, and `localStorage` contains only the language key. |
| AC-17 | US-09 | **Given** the education section in each of the three languages, **when** it is displayed, **then** it contains exactly two entries in this order: Kazakh-British Technical University (major: Information Systems) and School-Gymnasium No. 86 named after Gabit Musurepov. |
| AC-18 | US-09 | **Given** the subjects section in each of the three languages, **when** it is compared with the student-confirmed subject list in `docs/02_content_privacy.md`, **then** the number of listed subjects equals the number on the confirmed list, every subject is translated (0 untranslated items), and there are 0 subjects that are not on the list. |
| AC-19 | US-10 | **Given** the activities section in each of the three languages, **when** it is displayed, **then** it lists exactly three activities (basketball, gym training, video games), and the video games item names Metro Exodus, Red Dead Redemption 2 and Cyberpunk 2077. |
| AC-20 | US-10 | **Given** the plans section in each of the three languages, **when** it is compared with the approved content inventory in `docs/02_content_privacy.md`, **then** it names backend development and full-stack development as career goals and contains 0 dates, employers or achievements that are not in the inventory. |
| AC-21 | US-09 | **Given** the subjects section in any of the three languages, **when** the visitor activates each of the 11 skill keys with the mouse, by touch and with the keyboard (Tab and arrow keys to move, Enter or Space to select), **then** all 11 keys are reachable and selectable, the selected key has `aria-pressed="true"`, and the description panel shows that key's description in the current language. When WebGL is available, clicking or tapping a 3D keycap selects the same skill as its HTML key, and the selected skill is highlighted in both views. |
| AC-22 | US-09 | **Given** JavaScript is disabled, **when** the page is loaded, **then** the subjects section shows all 8 KBTU courses and all 11 skill key descriptions as visible English text. |
| AC-23 | US-03 | **Given** `prefers-reduced-motion: reduce` and a 375 px wide viewport, **when** the page is loaded and scrolled from top to bottom, **then** no particle animation runs, no element moves or tilts, and all 9 sections are visible without waiting for any animation. |
| AC-24 | US-09 | **Given** WebGL is unavailable or the 3D keyboard code fails to load, **when** the subjects section is displayed, **then** the HTML keyboard shows all 11 keys, every key can be selected as described in AC-21, and the section shows no empty canvas area. |
| AC-25 | US-03 | **Given** the 3D keyboard is running, **when** the subjects section is scrolled out of the viewport or the browser tab is hidden, **then** the 3D scene renders 0 frames until it is visible again. |
| AC-26 | US-03 | **Given** the production build is served and the page is scrolled to the end at 375 px and at 1280 px with the browser cache disabled, **when** the DevTools Network tab is checked, **then** the total transferred size, including the 3D keyboard code, icons and fonts, is at most 1 MB and every request goes to the site's own origin. |

### Traceability summary

| FR | User story | Acceptance criteria | Related NFR |
|---|---|---|---|
| FR-01 | US-07 | AC-13, AC-14 | NFR-05 |
| FR-02 | US-01 | AC-01, AC-02 | NFR-07 |
| FR-03 | US-02 | AC-03, AC-04 | NFR-05 |
| FR-04 | US-03 | AC-05, AC-06, AC-23, AC-25, AC-26 | NFR-01, NFR-02, NFR-03 |
| FR-05 | US-04 | AC-07, AC-08 | NFR-04 |
| FR-06 | US-09 | AC-17, AC-18, AC-21, AC-22, AC-24 | NFR-01, NFR-02, NFR-06, NFR-07, NFR-08 |
| FR-07 | US-05 | AC-09, AC-10 | NFR-06 |
| FR-08 | US-06 | AC-11, AC-12 | NFR-04 |
| FR-09 | US-10 | AC-19, AC-20 | NFR-06 |
| FR-10 | US-08 | AC-15, AC-16 | NFR-06 |

Every functional requirement has one user story, and every user story has at least two acceptance criteria (US-03 and US-09 have more since the T3 design changes and the WebGL redesign).

## Constraints

- **Technology:** static single page; semantic HTML5, CSS3 and vanilla JavaScript ES modules; no UI frameworks. Exactly one runtime dependency (Three.js, for the 3D keyboard) and one build-only dependency (Vite), both pinned exactly; the build output is plain static files.
- **Architecture:** no backend, no database, no server-side code, no authentication.
- **Hosting:** free InfinityFree plan with HTTPS; no paid services, domains or plugins.
- **Languages:** complete Kazakh, Russian and English content; no mixed-language sections.
- **Automated grading:** `data-testid="lang-kk|lang-ru|lang-en"` on the language buttons; `data-section` on the nine sections; `<html lang>` and metadata update on switch; UTF-8 and viewport meta; meaningful titles; alt text on all images; no horizontal scrolling at 375 px; no broken links, missing assets or insecure HTTP assets.
- **Content honesty:** only facts provided by the student; no fabricated achievements, skills, dates or project details.
- **Privacy:** no private contact information or student ID on the website or in the public repository.
- **Design:** modern dark developer style that works on desktop and mobile.
- **Language of documentation:** English, B1–B2 level.

## Risks

| # | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| R1 | Private data (email, phone, student ID) is accidentally published on the site or in the public repository. | Medium | High | Keep a public/private list in `docs/02_content_privacy.md`; search the source for emails, phone numbers and ID patterns before every commit (AC-15). |
| R2 | Fabricated or exaggerated content (for example, invented skills or project results), sometimes suggested by AI tools. | Medium | High | Use only the approved content inventory; review every AI-generated text against it (AC-10); mark unknown facts as open questions instead of guessing. |
| R3 | Kazakh or Russian translations are inaccurate or incomplete. | Medium | Medium | Single translation dictionary with key coverage check (NFR-07); native-speaker review of kk and ru texts before release. |
| R4 | InfinityFree problems: SSL certificate delay, downtime, account limits or injected content. | Medium | High | Deploy a test page in iteration 1 to confirm HTTPS early; keep the site fully static and small; keep the repository as a backup source for redeployment. |
| R5 | Long Kazakh or Russian words break the mobile layout and cause horizontal scrolling. | High | Medium | Test all three languages at 375 px (AC-05); use flexible layouts, `overflow-wrap: anywhere` for long words and no fixed widths. |
| R6 | Broken or insecure links (HTTP, private repositories, renamed repositories). | Medium | Medium | Only link public HTTPS resources; run a link check before release (NFR-04, AC-12). |
| R7 | Scope creep (contact form, blog, theme switcher, animations) delays the core work. | Medium | Medium | Follow the prioritised backlog; new ideas go to the "later" list and need supervisor approval. |
| R8 | Limited time because of studies and the internship at Soup. | High | Medium | Two short iterations with must-have items first; grading-critical items (structure, language switch, metadata, HTTPS) are done in iteration 1. |
| R9 | The WebGL keyboard is too heavy for low-end phones or is not supported by the browser (download size, GPU load, battery, lost WebGL context). | Medium | Medium | Load the 3D code only near the subjects section; cap pixel ratio, textures and draw calls; pause rendering when hidden (NFR-01, AC-25); keep the HTML keyboard as a complete fallback (AC-24); measure the bundle (AC-26). |

## Exclusions

The following are **not** part of this project:

- Backend, server-side code, database, CMS or admin panel.
- Login, registration or any authentication.
- Contact forms, email sending, comments or guest books.
- Cookies, analytics, tracking pixels, advertising, or scripts loaded from other servers.
- Paid hosting, paid domains, paid templates or paid fonts.
- UI frameworks and libraries (React, Vue, Next.js, Bootstrap, jQuery, etc.). The only exceptions are Three.js (bundled, for the 3D keyboard) and Vite (build only), see NFR-07.
- A downloadable CV or any document with private contact details.
- Private contact information, student ID or home address.
- A light/dark theme switcher, blog, or languages other than kk, ru and en.
- Any skills, certificates, grades or achievements that the student has not confirmed.

## Backlog and iterations

Priorities use MoSCoW: **Must** = required for the baseline and grading, **Should** = important but not blocking, **Could** = only if time remains (not part of this baseline).

### Iteration 1 — Structure, languages and safe foundation

**Goal:** a deployed HTTPS page that already passes the automated grading checks (structure, language switch, metadata, mobile width, privacy), with intro and contact content.

| Order | Item | Priority |
|---|---|---|
| 1 | FR-01 / US-07 — page skeleton with nine `data-section` sections (AC-13, AC-14) | Must |
| 2 | NFR-05 — UTF-8, viewport, valid HTML, meaningful titles | Must |
| 3 | NFR-07 — translation dictionary for kk, ru, en with the same keys | Must |
| 4 | FR-02 / US-01 — language buttons, text switching, saved choice (AC-01, AC-02) | Must |
| 5 | FR-03 / US-02 — `lang` attribute, title and description per language (AC-03, AC-04) | Must |
| 6 | FR-05 / US-04 — intro section and GitHub link (AC-07, AC-08) | Must |
| 7 | FR-10 / US-08 — contact and privacy sections (AC-15, AC-16) | Must |
| 8 | NFR-06 — privacy check: no private data, cookies or third-party requests | Must |
| 9 | NFR-03 — responsive layout without horizontal scrolling at 375 px | Must |
| 10 | NFR-04 — first deployment to InfinityFree, HTTPS and link check | Must |
| 11 | FR-04 / US-03 — sticky navigation and mobile menu (AC-05, AC-06) | Should |

**Exit criteria:** AC-01 to AC-08 and AC-13 to AC-16 are checked and recorded in `docs/tests.csv`; the test page opens over HTTPS.

### Iteration 2 — Content completion and quality

**Goal:** complete and verified content in all three languages, plus accessibility, performance and compatibility checks before release.

| Order | Item | Priority |
|---|---|---|
| 1 | FR-06 / US-09 — education and subjects content (AC-17, AC-18) | Must |
| 2 | FR-07 / US-05 — experience entries (AC-09, AC-10) | Must |
| 3 | FR-08 / US-06 — project cards and repository links (AC-11, AC-12) | Must |
| 4 | FR-09 / US-10 — activities and plans content (AC-19, AC-20) | Must |
| 5 | NFR-02 — accessibility audit (Lighthouse, contrast, keyboard, alt text) | Must |
| 6 | NFR-01 — performance audit (Lighthouse mobile, page weight) | Should |
| 7 | NFR-08 — cross-browser and no-JavaScript check | Should |
| 8 | T3 design changes: skill keyboard (FR-06, AC-21, AC-22), demo link (FR-08), reduced motion and motion levels (NFR-02, AC-23), particle budget (NFR-01) | Must |
| 9 | Regression run of all iteration 1 acceptance criteria and final redeployment | Must |

**Exit criteria:** AC-01 to AC-23 and 8 NFRs are checked and recorded in `docs/tests.csv`; final version is deployed over HTTPS.

### Iteration 3 — WebGL skill keyboard and visual redesign

**Goal:** replace the CSS 3D keyboard with a Three.js (WebGL) keyboard and refine the visual design, without weakening any earlier acceptance criterion. Approved by the student on 2026-12-02.

| Order | Item | Priority |
|---|---|---|
| 1 | Before evidence: screenshots and a source snapshot of the first prototype | Must |
| 2 | NFR-07 — Vite build setup with pinned `three` and `vite` versions and a lockfile | Must |
| 3 | FR-06 / US-09 — WebGL skill keyboard with icons, synced with the HTML keyboard (AC-21, AC-24) | Must |
| 4 | NFR-01 / US-03 — lazy loading, render limits and pausing (AC-25), measured bundle size (AC-26) | Should |
| 5 | NFR-02 — reduced-motion still frame and accessible HTML keyboard (AC-21, AC-23) | Must |
| 6 | Visual redesign of hero, projects, experience and background (all nine sections kept) | Should |
| 7 | Regression run of AC-01 to AC-23 at 375 px and 1280 px in all three languages | Must |

**Exit criteria:** all 26 acceptance criteria and 8 NFRs are checked and recorded in `docs/tests.csv`; before and after screenshots are stored in `docs/evidence/`.

### Later (Could — outside this baseline)

- Simple CSS animations for section headings (only if NFR-01 and NFR-02 still pass).
- Print-friendly stylesheet.
- Optional "hoop" Easter egg from the T3 design (visual only, stores nothing).

## Assumptions and open questions

**Assumptions**

- A1: English is the default language on the first visit (when nothing is saved in `localStorage`). *(Confirmed by the student in T3.)*
- A2: The only public contact methods are the GitHub profile and the Telegram profile (added 2026-12-06, explicit student approval). No email or phone is shown.
- A3: The ItDevGroup period is shown as "about three months, 2026" (corrected by the student on 2026-12-05 from the earlier "about six months") until exact months are confirmed.
- A4: Fonts are system fonts or self-hosted files, so no third-party font requests are made. *(Since v0.3: one self-hosted OFL display font is allowed if it fits the performance budget.)*
- A5: Project repository links are shown only for repositories that are public on GitHub.

**Open questions for the student / supervisor**

- Q1: Which university subjects should be listed in the `subjects` section? *(Answered in T2: eight KBTU courses, see `02_content_privacy.md`.)*
- Q2: What are the exact start and end months at ItDevGroup? *(Still open; the duration was corrected by the student on 2026-12-05 to "about three months, 2026"; exact months remain unconfirmed.)*
- Q3: Which project repositories are public, and what are their exact URLs? What short description should be used for ai-word-helper and Alyp-Satu? *(Answered in T2: all three repositories are public; descriptions and statuses are in `02_content_privacy.md`.)*
- Q4: Should the default language be English, Kazakh or the browser language? *(Answered in T3: English is the confirmed default language.)*
- Q5: Should the site include a profile photo? If yes, it needs alt text and permission for publication. *(Answered in T2: yes, the student's own photo, published with permission.)*
- Q6: Is a professional network profile (for example, LinkedIn) allowed as a second public contact method? *(Answered in T2: no LinkedIn; GitHub was the only contact method. Revisited 2026-12-06: the student explicitly approved adding their Telegram profile; LinkedIn is still not used. GitHub and Telegram are now the only two contact methods.)*

## Change log

| Version | Date | Stage | Change |
|---|---|---|---|
| v0.1 | 2026-12-01 | T1 | Initial baseline: 10 FR, 8 NFR, 8 US, 16 AC. |
| v0.1 | 2026-12-01 | T1 follow-up | Added US-09 (FR-06) and US-10 (FR-09) with AC-17 to AC-20. |
| v0.1 | 2026-12-01 | T2 follow-up | Neutral wording in the audience table, user goals and US-04, US-05, US-06, US-09, US-10; "Cyberpunk 2077" in FR-09 and AC-19; notes on Q1–Q6. |
| v0.2 | 2026-12-01 | T3 (proposals P1–P7, accepted by the student) | P1: FR-06 extended with the skill keyboard. P2: FR-08 allows an HTTPS demo link. P3: NFR-02 covers reduced motion and effects that must not hide content. P4: NFR-01 adds the particle budget. P5: new AC-21 and AC-22 (US-09) and AC-23 (US-03); US-03 reworded to cover motion-sensitive visitors (ID and AC-05, AC-06 unchanged). P6: keyboard text added to `02_content_privacy.md`. P7: English confirmed as the default language (A1, Q4). Backlog iteration 2 updated. |
| v0.3 | 2026-12-02 | WebGL redesign (approved by the student) | FR-06: 3D skill keyboard rendered with WebGL, icons on keycaps, HTML keyboard always present and in sync. NFR-01: 1 MB includes the lazily loaded 3D scene; pixel ratio, texture, draw-call and pause limits. NFR-02: reduced-motion still frame. NFR-06: locally bundled open-source code, fonts and icons allowed; 0 third-party requests unchanged. NFR-07: Three.js (runtime) and Vite (build only) allowed with exact versions and a lockfile; still no UI frameworks. AC-21 extended (3D and HTML keys select the same skill). New AC-24 (US-09), AC-25 and AC-26 (US-03). New risk R9; constraints, exclusions, A4 and backlog iteration 3 updated. All earlier IDs kept; no criterion weakened. |
| v0.3 | 2026-12-05 | Factual correction (requested by the student) | The ItDevGroup employment period was corrected from "about six months" to "about three months" in FR-07, AC-09, A3 and Q2. Job title, company, city and the "2026" year are unchanged; exact start/end months are still not confirmed (Q2 stays open). No requirement, user story or acceptance criterion was added, removed or weakened; only this factual value changed. Applied identically to `requirements.csv`, `02_content_privacy.md`, `diagrams/wireframe-desktop.puml`, `src/js/translations.js` (kk, ru, en) and the already-correct `src/index.html`. |
| v0.3 | 2026-12-06 | New project added (requested by the student) | FR-08 and AC-11 extended from three to four project cards: Soup Multi-LoRA (completed, submitted to the Soup Backend Kaggle competition, repository `rauantuken06/soup-multi-lora`) is added as the first card. Facts (open-seed harness score 1.3268, 692 automated tests passed at the submitted commit, 2× NVIDIA Tesla T4 GPUs, all gates passed across all four harness scenarios) were verified directly against the public repository's README and `docs/progress.md` at tag `submission-v1` before publication; the hidden-seed competition ranking is explicitly stated as unknown. No existing FR, AC or US ID changed meaning; Alyp-Satu, ai-word-helper and Training-Run-Monitor are unchanged. Applied to `requirements.csv`, `02_content_privacy.md`, `03_design.md`, `diagrams/sitemap.puml`, `diagrams/wireframe-desktop.puml`, `diagrams/wireframe-mobile.puml`, `src/index.html`, `src/css/styles.css`, `src/js/translations.js` (kk, ru, en) and `LICENSES.md`. |
| v0.3 | 2026-12-06 | Baseline change: second contact method added (requested by the student, explicit publication approval given) | FR-10 and AC-15 changed from "GitHub is the only contact method" to "GitHub and Telegram (`https://t.me/lololovich`) are the only two contact methods" — this reverses the T2 answer to Q6, which previously rejected any second contact method. A2 and Q6 updated to record the reversal and the date. AC-16 is unchanged and still requires 0 third-party requests, which also rules out any embedded Telegram widget or script. No student ID, email, phone number or other private data is added; the student's own public Telegram handle is not private data once they approve its publication. Applied to `requirements.csv`, `02_content_privacy.md`, `src/index.html`, `src/css/styles.css`, `src/js/translations.js` (kk, ru, en) and `LICENSES.md` (icon note). Baseline is now 10 FR, 8 NFR, 10 US, 26 AC — no ID added, removed or renumbered. |
| v0.3 | 2026-12-06 | Documentation correction (found during the T5 multilingual/accessibility audit) | FR-04's stated mobile-menu breakpoint was corrected from "768 px and below" to "below 1200 px" to match the already-working, already-tested implementation (`styles.css`, `navigation.js`): the menu button is shown, by deliberate design, for any width up to 1199 px so the nine nav links never wrap in the longer Kazakh and Russian labels; only at 1200 px and above do all nine links fit in one row. AC-05 and AC-06 were already passing under the real breakpoint (both are tested at 375 px, which is unaffected either way), so no acceptance criterion changed meaning or strength; only the requirement's descriptive text was wrong and is now corrected to match the verified behavior. No CSS or JavaScript was changed. Applied to `requirements.csv` and `03_design.md` (responsive-design table and traceability table). |
