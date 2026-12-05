# Supervision checkpoints

## 01 Requirements

- **Status:** Prepared for supervisor review (draft baseline v0.3; updated after the T3 design review and the WebGL redesign).
- **Approval:** Pending. The supervisor has not reviewed or approved it yet.
- **Date prepared:** 2026-12-01
- **Artefacts:** [01_requirements.md](01_requirements.md), [requirements.csv](requirements.csv), [AI exchange 01](../ai/exchange-01.md)
- **Contents:** 10 functional requirements, 8 non-functional requirements, 10 user stories, 26 acceptance criteria (Given / When / Then), 3 iterations.
- **Design-driven changes (T3, 2026-12-01, accepted by the student):** FR-06 (skill keyboard), FR-08 (demo link), NFR-01 (particle budget), NFR-02 (reduced motion), US-03 reworded (mobile or motion-sensitive visitor), new AC-21, AC-22, AC-23, English confirmed as the default language. Recorded in the Change log of `01_requirements.md` and in iteration 2 of the backlog.
- **Redesign changes (2026-12-02, approved by the student):** FR-06 (3D WebGL keyboard with an HTML keyboard always present), NFR-01 (1 MB includes the lazy 3D scene; render limits), NFR-02 (reduced-motion still frame), NFR-06 (locally bundled code, fonts and icons allowed; 0 third-party requests unchanged), NFR-07 (Three.js and Vite allowed, exact versions and lockfile), AC-21 extended, new AC-24 (US-09), AC-25 and AC-26 (US-03), new risk R9, backlog iteration 3. All earlier IDs kept. This is not supervisor approval.
- **Questions for the supervisor:** see "Assumptions and open questions" in `01_requirements.md` (subjects list, ItDevGroup dates, public repositories, default language, profile photo, second contact method).
- **Supervisor feedback:** _(to be added after review)_
- **Decision / next step:** _(to be added after review)_

## 02 Design

- **Status:** Prepared for supervisor review (design draft v0.3: WebGL redesign added; AD-01 and AD-04 superseded by AD-08 and AD-09; AD-10 logo policy; component diagram updated).
- **Approval:** Pending. The supervisor has not reviewed or approved it yet.
- **Date prepared:** 2026-12-01
- **Artefacts:** [03_design.md](03_design.md); PlantUML sources in [diagrams/](diagrams/): `use-case.puml`, `component.puml`, `sitemap.puml`, `wireframe-desktop.puml`, `wireframe-mobile.puml`.
- **Contents:** progressive-enhancement architecture (HTML content, CSS, vanilla ES modules), component responsibilities, navigation, CSS 3D skill keyboard, canvas particle background with three motion tiers, multilingual architecture (English default), storage and error handling, responsive and accessibility strategies, performance budget, 7 architecture decisions, requirement traceability.
- **Requirement changes from the design review:** proposals P1–P7 were accepted by the student on 2026-12-01 and applied to `01_requirements.md`, `requirements.csv`, `02_content_privacy.md` (keyboard text in kk, ru, en) and `03_design.md`. Final baseline: 10 FR, 8 NFR, 10 US, 23 AC. This is not supervisor approval.
- **AI evidence:** [AI exchange 03](../ai/exchange-03.md)
- **Limitations:** diagrams have not been rendered yet (rendering will be verified separately); no website code exists and no website tests have been run.
- **Questions for the supervisor:** review the applied design-driven requirement changes (P1–P7) and the motion levels (full / lite / static).
- **Supervisor feedback:** _(to be added after review)_
- **Decision / next step:** _(to be added after review)_

## 03 Prototype

- **Status:** Prepared for supervisor review (first usable version T4, 2026-12-01; WebGL visual redesign 2026-12-02). Not deployed.
- **Approval:** Pending. The supervisor has not reviewed or approved it yet.
- **Artefacts:** `src/`, `package.json`, `package-lock.json`, `vite.config.js`; evidence in `docs/evidence/` (`initial-prompt.md`, `first-output.zip`, `pre-redesign-src.zip`, `redesign-before/`, `redesign-after/`); AI records [exchange 04](../ai/exchange-04.md) and [exchange 05](../ai/exchange-05.md).
- **Checks run locally (2026-12-02, production build, headless Chrome 158):** automated browser checks for AC-01 to AC-08, AC-13 to AC-16, AC-21 to AC-26 and NFR-03 at 375 px and 1280 px in en, kk and ru; details and limits in `ai/exchange-05.md`. Not yet recorded in `docs/tests.csv`.
- **Open points:** Lighthouse Performance ≥ 90 not verified (results on this machine vary too much, see `03_design.md`); W3C validation, native-speaker review, InfinityFree checks (E14, compression, MIME types) and the Django logo hyperlink condition are pending.
- **Supervisor feedback:** _(to be added after review)_
- **Decision / next step:** _(to be added after review)_
- **Factual correction (2026-12-06, requested by the student):** the ItDevGroup employment duration was corrected from "about six months" to "about three months". Job title, company, city and the "2026" year are unchanged; exact start/end months are still unconfirmed (Q2 in `01_requirements.md` stays open). Updated in `01_requirements.md`, `requirements.csv`, `02_content_privacy.md`, `diagrams/wireframe-desktop.puml` and `src/js/translations.js` (kk, ru, en); `src/index.html` already showed the correct value. Historical AI exchanges (`ai/exchange-01.md`, `ai/exchange-02.md`) and `docs/evidence/` were left unchanged as a record of what was said at the time.
- **New project added (2026-12-06, requested by the student):** Soup Multi-LoRA (repository `rauantuken06/soup-multi-lora`, tag `submission-v1`) is now the first of four project cards (FR-08, AC-11). Every fact shown — the 1.3268 open-seed harness score, 692 passing automated tests, 2× NVIDIA Tesla T4 GPUs and "all gates passed across all four scenarios" — was read directly from the public repository's README and `docs/progress.md` before publication, not taken as given from the request: the student's supplied "1.3268x baseline" and "695 CPU tests" figures did not match the source and were corrected to the repository's own wording and number (692, tied to the submitted commit). The card's note text and `02_content_privacy.md` both state that the hidden-seed competition ranking is separate and not yet known. Alyp-Satu, ai-word-helper and Training-Run-Monitor are unchanged; no existing FR/AC/US ID changed meaning. Page weight stays well under the 1 MB budget (NFR-01).
- **Second contact method added (2026-12-06, requested by the student, explicit publication approval given):** a Telegram contact button (`https://t.me/lololovich`) was added next to the existing GitHub button in the contact section, using an original inline SVG icon (no new dependency, no widget or script). This directly contradicted the existing baseline, which stated GitHub was the *only* contact method (FR-10, AC-15, Q6). The conflict was raised with the student before changing anything; the student chose to update the baseline rather than keep the old wording. FR-10 and AC-15 in `01_requirements.md` and `requirements.csv` were revised accordingly (no ID renumbered), with a new Change log row; A2 and Q6 were updated; risk E15 in `02_content_privacy.md` is now marked resolved. `translations.js` (en, kk, ru), `index.html`, `README.md`, `AGENTS.md`'s own AC-15 summary line, and the diagrams (`component.puml`, `sitemap.puml`, `use-case.puml`, both wireframe `.puml` files) were updated to match. No phone number or other private detail is shown; historical AI exchanges and evidence were left unchanged.

## 04 Quality

- **T5 — Multilingual and accessible experience audit (2026-12-06, feature freeze, not committed yet).** Automated browser checks (Puppeteer + headless Chrome) against the production build (`vite preview`), plus manual source review of `translations.js`, `index.html` and `styles.css`. Checked: translation key parity (94/94/94, 100% coverage, NFR-07), language switching and persistence (AC-01–AC-04), responsive layout at 375 px in all three languages and the mobile menu (AC-05, AC-06), intro visibility and GitHub link at 1280×800 (AC-07, AC-08), the nine `data-section` elements and their headings (AC-13, AC-14), absence of email/phone/student-ID patterns and the GitHub+Telegram-only contact rule (AC-15), cookies and third-party requests (AC-16), skill-keyboard keyboard navigation (AC-21), the WebGL-unavailable HTML-keyboard fallback (AC-24), the no-JavaScript fallback (AC-22), `prefers-reduced-motion` behaviour (AC-23), and total transferred page weight at 375 px and 1280 px (AC-26). Result: 20/22 checks passed on the first run; the other 2 (AC-26) failed only because of a test-harness artifact (Chrome's HTTP cache serving later page loads in the same browser instance) and passed once cache was disabled (≈250–257 KB transferred, 0 foreign hosts, well under the 1 MB budget) — not a real defect. Evidence: `docs/evidence/t5-multilingual-accessibility-audit/` (`results.json`, `README.md`, 7 screenshots, including a dedicated Kazakh-glyph rendering check).
  - **One real defect found and fixed:** FR-04 and `03_design.md` stated the mobile-menu breakpoint as "768 px and below", but the shipped CSS/JS (`styles.css`, `navigation.js`) deliberately uses 1199 px, so the nine navigation links never wrap in the longer Kazakh/Russian labels; this was a stale-documentation defect, not a code defect — AC-05 and AC-06 were already passing (both test only 375 px). Fixed by correcting the requirement and design-doc text to the verified, working breakpoint; no CSS or JavaScript changed; see the Change log in `01_requirements.md`.
  - **No other code defects found.** No fabricated content, no untranslated strings, no missing alt text, no accessibility-marker regressions.
  - **Translations needing human review (not new; restated from `02_content_privacy.md`'s existing Unresolved issues 2–4):** Kazakh and Russian body text are still AI-assisted drafts, not reviewed by a native speaker; the Kazakh school name is itself a draft translation; and the English school name ("School-Gymnasium No. 86") does not literally match the confirmed Russian name. These are pre-existing, already-tracked open items, not new findings, and were left as open items rather than guessed at.
  - **Not verified in this audit:** W3C HTML validation (NFR-05) and real-device Lighthouse mobile/accessibility scores (NFR-01, NFR-02, AC-26's Lighthouse-90 clause) — both require either network access to external validators or a Lighthouse run on real hardware, neither of which was done in this pass; this remains an open item carried over from earlier checkpoints.
- **Supervisor feedback:** _(to be added after review)_
- **Decision / next step:** _(to be added after review)_

## 05 Launch

