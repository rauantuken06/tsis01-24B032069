# Testing, security and quality

**Project:** Rauan Tuken — Developer Portfolio
**Stage:** TSIS #01, T6 (Testing, Security and Quality)
**Status:** Feature freeze. All tests below were executed against the production build (`npm run build` + `npm run preview`, `http://127.0.0.1:4173/`) on 2026-12-06, in this development environment, using headless Chrome (current stable) and the public W3C Nu Html Checker API. Not deployed. Not approved by a supervisor.
**Machine-readable results:** [tests.csv](tests.csv) — 34 rows (26 acceptance criteria + 8 non-functional requirements), schema `test_id,ac_id,category,steps,expected,actual,result,date,evidence,fix`.
**Evidence:** [docs/evidence/t6-testing/](evidence/t6-testing/) (this task) and [docs/evidence/t5-multilingual-accessibility-audit/](evidence/t5-multilingual-accessibility-audit/) (reused where still valid — see "Reused vs. rerun evidence" below).

## Requirements-to-tests traceability matrix

Every row of `tests.csv` links one `ac_id` (an AC-## or NFR-## from `01_requirements.md`) to the test that checked it. Summary:

| AC/NFR | Covered by | Result |
|---|---|---|
| AC-01 | T6-AC01 — language switch, 0 untranslated keys | PASS |
| AC-02 | T6-AC02 — reload persists the saved language | PASS |
| AC-03 | T6-AC03 — `<html lang>` matches the selected language | PASS |
| AC-04 | T6-AC04 — title and meta description change per language | PASS |
| AC-05 | T6-AC05 — 375px, no horizontal scroll, 3 languages | PASS |
| AC-06 | T6-AC06 — mobile menu open/close | PASS |
| AC-07 | T6-AC07 — intro visible above the fold at 1280×800 | PASS |
| AC-08 | T6-AC08 — GitHub link attributes + link check | PASS |
| AC-09 | T6-AC09 — experience entries, order and content | PASS |
| AC-10 | T6-AC10 — experience text vs. content inventory | PASS |
| AC-11 | T6-AC11 — 4 project cards, order and status labels | PASS |
| AC-12 | T6-AC12 — project/demo link check (HTTPS, 200) | PASS |
| AC-13 | T6-AC13 — 9 unique `data-section` elements | PASS |
| AC-14 | T6-AC14 — non-empty heading + body per section | PASS |
| AC-15 | T6-AC15 — no email/phone/ID; GitHub+Telegram only | PASS |
| AC-16 | T6-AC16 — privacy text, cookies, third-party requests, localStorage, tamper test | PASS |
| AC-17 | T6-AC17 — education entries, order and content | PASS |
| AC-18 | T6-AC18 — 8 subjects, 100% translation coverage | PASS |
| AC-19 | T6-AC19 — 3 activities, all 3 game titles present | PASS |
| AC-20 | T6-AC20 — plans text matches inventory exactly | PASS |
| AC-21 | T6-AC21 — keyboard, real-WebGL click, and touch-tap interaction | PASS |
| AC-22 | T6-AC22 — no-JavaScript fallback (11 descriptions + 8 courses) | PASS |
| AC-23 | T6-AC23 — reduced motion, static tier, all sections visible | PASS |
| AC-24 | T6-AC24 — WebGL unavailable *and* 3D chunk blocked, both fall back cleanly | PASS |
| AC-25 | T6-AC25 — 0 new frames off-screen and in a hidden tab | PASS |
| AC-26 | T6-AC26 — transferred weight ≤ 1 MB at 375px and 1280px, 0 foreign hosts | PASS |
| NFR-01 | T6-NFR01 — Lighthouse Performance (mobile ×3, desktop ×2) | PASS (emulated; see note) |
| NFR-02 | T6-NFR02 — Lighthouse Accessibility, focus style, touch targets, alt text | PASS |
| NFR-03 | T6-NFR03 — 375/768/1280px × 3 languages, 9 combinations | PASS |
| NFR-04 | T6-NFR04 — external link security and reachability | PASS |
| NFR-05 | T6-NFR05 — W3C Nu Html Checker, charset/viewport meta | PASS |
| NFR-06 | T6-NFR06 — `npm audit`, dangerous-DOM scan, full git-history secret scan | **FAIL (1 finding; reassessed in T7 — see `T7-NFR06` and the T7 reassessment note under Security review, below)** |
| NFR-07 | T6-NFR07 — dependency pinning, lockfile, translation key parity | PASS |
| NFR-08 | T6-NFR08 — cross-browser (Chrome only available here) | PASS for Chrome; Firefox/Edge/Safari not tested |

**33 of 34 rows PASS; 1 row (NFR-06) FAIL** — a real, verified finding (see Security review), not fixed in this task because the fix (rewriting already-public git history) is destructive and was not requested.

### Reused vs. rerun evidence

Per the instruction to "reuse valid existing evidence where applicable, but rerun checks when previous evidence predates relevant implementation changes": AC-01–AC-08, AC-13–AC-16, AC-22–AC-24 were verified in the T5 audit (2026-12-06, same day, same production build family, no code changes to the relevant modules since) and are reused directly (cited in `tests.csv`'s evidence column). Everything else — AC-09 through AC-12, AC-17 through AC-21's new 3D/touch paths, AC-25, AC-26 (recomputed fresh), and every NFR row — was executed newly in this task, because either T5 had not covered it, the T5 evidence was itself an invalid test-harness artifact (AC-26's first run), or it specifically requires security/validation/Lighthouse tooling outside T5's scope.

## Automated checks

**Tooling:** headless Chrome (current stable) driven by Puppeteer over the DevTools Protocol, against `vite preview` serving the real production build; `curl` for external link checks; `npm audit` for dependency vulnerabilities; `git log --all` for history scanning; the public W3C Nu Html Checker (`validator.w3.org/nu`) for HTML validation; Lighthouse 13.7.0 (headless, simulated throttling) for Performance/Accessibility/Best Practices/SEO.

**Totals:** 34 traceability rows, all individually executed (not estimated); well above the minimum of 12.

### Navigation and language switching
Covered by AC-01–AC-04, AC-06. All language switches apply instantly with 0 untranslated keys; `<html lang>`, title and meta description update correctly; the saved language survives a reload; the mobile menu opens/closes correctly with `aria-expanded`.

### Content completeness
Covered by AC-09–AC-11, AC-17–AC-20. Experience (2 entries), education (2 entries), subjects (8 courses), activities (3 items, all 3 game titles), plans (exact inventory text) and projects (4 cards, correct order and status labels) all match `docs/02_content_privacy.md` exactly, with 0 extra claims.

### Responsive layouts
Covered by AC-05, NFR-03. No horizontal scrolling at 375px, 768px or 1280px, in any of the 3 languages (9 combinations total).

### External links
Covered by AC-08, AC-12, NFR-04. All 7 unique external URLs (GitHub profile, 4 repositories, 1 Vercel demo, 1 Telegram profile) return HTTP 200 over HTTPS. All 8 `<a>` elements that open them carry `target="_blank" rel="noopener noreferrer"`. 0 failed or 4xx/5xx requests were observed during a full page load and scroll.

### Keyboard accessibility
Covered by AC-21 (keyboard path), AC-09's underlying DOM is all real `<button>`/`<a>` elements. Roving-tabindex arrow-key navigation reaches all 11 skill keys; Enter/Space selects; the description panel updates; Tab order starts at the skip link. Focus is always visible (`:focus-visible { outline: 3px solid var(--accent-2) }`).

### WebGL interactions
Covered by AC-21 (3D path), AC-25. With SwiftShader (software WebGL2) enabled, the lazy 3D chunk loaded, rendered a genuinely non-blank canvas (confirmed by a 20 KB `toDataURL()` payload, not just a non-null context), and a real mouse click on the canvas correctly picked a keycap and synchronized the matching HTML key with 0 console errors. The scene renders 0 new frames once scrolled off-screen or once the tab is marked hidden (confirmed by byte-identical canvas snapshots 1 second apart in both cases).

### No-WebGL and no-JavaScript fallbacks
Covered by AC-22, AC-24. Two independent WebGL-unavailable paths were tested — forcing `WebGL2RenderingContext` undefined, and instead letting WebGL work but blocking the lazy chunk's network request — and both fall back to the complete 11-key HTML keyboard with no empty canvas area and 0 uncaught errors. With JavaScript fully disabled, all 11 key descriptions, 8 courses and all 9 sections remain visible as plain text.

### Reduced motion
Covered by AC-23. With `prefers-reduced-motion: reduce` at 375px, the `motion-static` tier is applied, no animation runs, and all 9 sections are visible immediately on scroll.

### Error handling
Two scenarios beyond AC-24: (1) one enhancement module (`motion.js`) was made to throw inside `initMotion()`; the error was caught and logged by `main.js`'s per-module `try/catch`, and every other module (language switching was used as the probe) kept working normally. (2) Blocking the lazy 3D chunk's network request (see AC-24) leaves the rest of the page, including the other 8 sections, fully intact. 0 broken requests were found during a full page load and scroll (see NFR-04).

### Browser compatibility
**Only Google Chrome is installed in this development environment.** All automated checks above ran on Chrome only, with 0 script errors and 0 layout defects observed. Firefox, Edge, Safari (desktop or iOS), and real Android/iOS devices were **not tested** — this is an environment limitation, not a known defect (NFR-08 row is marked PASS for the Chrome portion actually executed, with the rest listed under "Remaining manual/real-device checks" below).

### HTML validation
The built `dist/index.html` (the static English/no-JS document — the one source that matters for NFR-05, since the other two languages are applied to the same DOM by text replacement, not by separate markup) was submitted directly to the W3C Nu Html Checker. Result: **0 errors, 0 warnings** (`docs/evidence/t6-testing/w3c-validation-en.json`).

### Lighthouse Performance and Accessibility (desktop and mobile emulation)

| Run | Form factor | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|---|
| 1 | Mobile (emulated, simulated throttling) | 98 | 100 | 100 | 92 |
| 2 | Mobile (emulated, simulated throttling) | 93 | 100 | 100 | 92 |
| 3 | Mobile (emulated, simulated throttling) | 98 | 100 | 100 | 92 |
| 1 | Desktop (emulated) | 100 | 100 | 100 | 92 |
| 2 | Desktop (emulated) | 100 | 100 | 100 | 92 |

**These are emulated-device, simulated-throttling runs on a development PC, not measurements from a real mid-tier phone on a real mobile network.** They comfortably clear the NFR-01/NFR-02 ≥ 90 target, but per the project's own open item they still need a real-device re-check (ideally after deployment) before the student claims NFR-01 verified on hardware — this was already an open item before this task and remains one. SEO is 92 only because of a missing `robots.txt`, which is not part of this project's baseline and was not added. One pre-existing, already-documented Lighthouse flag (`label-content-name-mismatch`, score 0) is the language buttons' visible text ("ENG"/"ҚАЗ"/"РУС") differing from their translated `aria-label` — this is an intentional content decision (see `docs/02_content_privacy.md`, "Buttons, labels and accessibility text"), not a new defect, so it was left as is.

Full JSON reports: `docs/evidence/t6-testing/lighthouse/` (screenshots stripped to keep file size down); condensed scores: `docs/evidence/t6-testing/lighthouse-summary.json`.

### Actual network transfer and production bundle size
With the browser's HTTP cache disabled (a fresh browser instance per measurement, to avoid the cache artifact described in the T5 evidence), loading the full page (including the lazily-loaded 3D chunk, triggered by scrolling to the subjects section) transferred:

- **375px:** 257,178 bytes (251.2 KB), 0 requests to any host other than the site's own origin.
- **1280px:** 256,360 bytes (250.4 KB), 0 foreign hosts.

Both are well under the 1 MB (1,048,576-byte) budget (AC-26, NFR-01). The uncompressed `dist/` output totals 818,664 bytes across all assets (favicon, font, CSS, both JS chunks, both responsive photo sizes, the project preview image and `index.html`); only one of the two responsive photo files is ever requested by a real browser via `srcset`, so the real worst-case transfer is lower than this raw sum, consistent with the measured ~250 KB.

## Security review

### XSS and unsafe DOM operations
`grep -rn "innerHTML|outerHTML|document.write|eval(|new Function(|insertAdjacentHTML" src/` — **0 matches.** All text is set with `textContent` (`i18n.js`'s `applyTexts()`) or static markup; there is no code path that parses a string as HTML.

### Exposed credentials, secrets and private information, including Git history
- `grep` across the working tree and `git log --all -p` for password/secret/API-key/token/private-key/FTP patterns: **0 real matches** (only documentation lines that *discuss* the "no secrets" policy matched the keyword search).
- Working-tree scan for email/phone/student-ID patterns: **0 matches** outside the now-approved public GitHub and Telegram links.
- **Finding (recorded as `T6-NFR06`, FAIL):** every commit's Git author and committer identity carries the student's real **university email address**, not a GitHub-provided "noreply" address. This repository's own remote (`origin`) is confirmed public via the GitHub API, and its pushed `main` branch HEAD matches the local HEAD commit exactly — so this is not a latent risk, it is **already exposed** on the public internet. This directly contradicts the project's own documented mitigation for this exact risk (`docs/02_content_privacy.md`, risk E4: "Use the GitHub 'noreply' commit email and turn on 'Block command line pushes that expose my email'").
  - **Why this was not fixed automatically:** removing an email from git history requires rewriting every affected commit (e.g. `git filter-repo` or an interactive rebase) and then **force-pushing** over the already-public history — a destructive, hard-to-reverse operation on a shared/public remote, explicitly called out as something to only do when asked. It was reported here instead of acted on.
  - **Options for the student to choose from** (none applied): (a) configure a GitHub "noreply" email and `git config user.email` for all *future* commits, which stops the leak from growing but leaves the already-pushed history unchanged; (b) rewrite and force-push the entire history to scrub the email from existing commits too, which is disruptive (invalidates every existing commit SHA, requires re-cloning by anyone who has the repo, and needs GitHub's own cached views/forks to be considered); (c) accept the exposure as-is, since it is a university email rather than a personal one and may not be considered sensitive by the student. This is the student's call, not a technical one for the agent to make unasked.
- No evidence of exposed InfinityFree or FTP credentials, API keys, or private-key material anywhere in the history.

#### T7 reassessment (2026-12-06) — preventive measure confirmed, original result preserved

The student reported enabling GitHub's "Keep my email addresses private" setting and configuring the local repository's `user.email` to the resulting `@users.noreply.github.com` address. This was independently verified, not just taken on report:

- `git config user.email` in the working copy now returns the GitHub-issued noreply address.
- The current `HEAD` commit's author **and** committer identity both use that noreply address (verified with `git log -1 --format=...`).
- The public GitHub remote's `main` branch HEAD (checked via the GitHub REST API) matches the local `HEAD` exactly, so this noreply commit is already the live, public state of the repository — the mitigation is real and in effect, not just a local setting.
- `git log --all --format="%H %ae %ce"` was re-run across every commit. **Every commit before the newest one** — all of the commits that existed at the time of the original `T6-NFR06` finding — **still carries the real university email**, unchanged, as both author and committer. The exposure has not grown since T6 (no new commit repeats it), but it has not shrunk either.

**Why the original `T6-NFR06` FAIL is preserved, not flipped to PASS:** NFR-06's exact wording is "the published page **and repository** contain no private email address...". The historical commits are still part of the repository (any history, e.g. `git log --all` or GitHub's own commit list for the public repo, exposes them), so the repository still literally contains a private email address in those commits' metadata, regardless of the new commit's correct identity. Per the instruction not to weaken a requirement to make a failing test pass, and to preserve the original result, `T6-NFR06` in `tests.csv` is left exactly as written. A new, separate row (`T7-NFR06`) records this reassessment and the now-bounded residual risk.

**Distinguishing this from an application vulnerability:** this is Git author/committer metadata — information about who made a commit and when, generated by the `git`/GitHub tooling itself — not a secret, API key, password or token, and not a flaw in the website's own code, markup, or runtime behaviour (which is covered separately above, under XSS/unsafe DOM, dependency vulnerabilities and third-party requests, all clean). It is a version-control privacy/process matter, scoped to exactly the 8 commits that existed before this mitigation (`78207b3`, `68af58b`, `c5e3c11`, `e75dada`, and the four commits before the WebGL redesign). It does not affect `AC-15` (page-content email/phone/student-ID check), which was never about Git metadata and remains correctly PASS.

**Residual risk, going forward:** bounded and non-growing. Every future commit, made under the current `user.email` configuration, will use the noreply address. The only way to remove the real address from the 8 already-public historical commits would be a history rewrite followed by a force-push — destructive, invalidates every existing commit SHA, and explicitly not requested or authorized here; it was not performed.

### Dependency vulnerabilities
`npm audit` (against the exact pinned versions in `package-lock.json`): **0 vulnerabilities.** Exactly one runtime dependency (`three@0.187.0`) and one build-only dependency (`vite@8.4.1`), both pinned to an exact version (no `^`/`~`), matching NFR-07.

### Third-party requests and tracking
Reused and re-confirmed from AC-16/NFR-06 testing: **0 cookies**, **0 requests to any host other than the page's own origin** during a full page load, language switches, and a full scroll (which triggers the lazy 3D chunk). No analytics, trackers, embedded widgets or CDN-loaded scripts exist anywhere in the source.

### External link security
All 8 `<a target="_blank">` elements carry `rel="noopener noreferrer"` (prevents the opened page from accessing `window.opener` or forging a fake `Referer`-based referral). All 7 linked URLs use HTTPS and returned HTTP 200 at test time.

### LocalStorage usage
`storage.js` wraps every `localStorage` access in `try/catch` (handles private-mode/blocked-storage browsers) and falls back to an in-memory `Map` for that visit only. `i18n.js` validates any stored value against `SUPPORTED_LANGUAGES` before use (`isSupported()`), and `initI18n()` removes an invalid stored value rather than acting on it. A tamper test — writing `<img src=x onerror=alert(1)>` directly into the `portfolio.lang` key and reloading — confirmed the app safely ignored it, cleared the bad value, and fell back to the default English language with no script execution. Only one key (`portfolio.lang`) is ever used, matching NFR-06/AC-16.

### Graceful failure and source backup
`main.js` starts every enhancement module (`i18n`, `motion`, `navigation`, `skill-keyboard`, `particles`, `reveal`, `project-cards`, `easter-egg`) inside its own `try/catch`, so one module's runtime failure cannot break the others — confirmed by forcing `motion.js` to throw and verifying the language switcher still worked afterward. `skill-keyboard.js`'s lazy 3D loader has its own fallback path (`fallBack()`) that removes the 3D host and leaves the always-present HTML keyboard intact on any WebGL error, context-creation failure, or load failure (AC-24). **Source backup:** the Git repository itself (already pushed to a public GitHub remote, confirmed reachable via the GitHub API) is the project's backup/redeploy source, consistent with risk R4/E13 in the existing risk registers; no additional backup mechanism exists or is required by the baseline.

## Defects and corrections

| # | Found during | Description | Severity | Action taken |
|---|---|---|---|---|
| 1 | NFR-06 security review | Git history (already public) carries the student's real university email in every commit's author/committer identity, contradicting the documented "noreply email" mitigation. | High (privacy, already exposed) | **Not fixed** — reported for the student's decision; see Security review above. Recorded as the one FAIL row in `tests.csv`. |
| 2 | AC-21 touch-interaction test | A touch-tap test script falsely reported the wrong key being selected, because it cached the key's screen coordinates ~400ms before tapping, during which the lazily-loaded 3D layout reservation shifted the page. | Test-script bug, not a site defect | Confirmed with `elementFromPoint` returning `null` at the stale coordinates; fixed by using Puppeteer's `page.tap()`, which re-queries the live element position at call time. No site code changed. Retest: PASS. |
| 3 | AC-26 bundle-size test | An earlier page-weight measurement reused one browser instance across multiple loads, so Chrome's HTTP cache served later loads almost entirely from cache (near-zero transferred bytes). | Test-script bug, not a site defect | Corrected by disabling the HTTP cache via `Network.setCacheDisabled`; the corrected measurement (~250–257 KB) is the one used in `tests.csv` and this document. No site code changed. |
| 4 | NFR-06 security review — T7 reassessment | Student applied the GitHub "keep email private" setting and a local noreply `user.email`; confirmed effective for the current `HEAD` commit, but the 8 commits that predate it still carry the real university email in the already-public history. | Medium (mitigated going forward; historical exposure unchanged, not growing) | **Not fixed retroactively** — removing the address from the 8 historical commits needs a destructive history rewrite and force-push, not requested here. `T6-NFR06` is left as the original FAIL (preserved); a new row `T7-NFR06` records the reassessment. See Security review above. |

No code defects were found in this task beyond the three items above (two of which are test-script artifacts, not website bugs). The one real finding (#1) is a process/history issue outside the website's own code.

## Manual testing checklist

A short checklist for a different person to run by hand, on their own device and browser, and report back honestly (PASS/FAIL per line, with any screenshots or notes). Nothing on this list has been run by the agent; it is provided empty for a real tester to fill in.

1. **Open the live/preview site** on your own phone, in your own mobile browser (not a desktop window resized smaller). Does the page look right with no sideways scrolling?
2. **Switch the language** using the ENG/ҚАЗ/РУС buttons at the top. Does all the text change? Does it feel instant?
3. **Close the browser tab and reopen the site.** Does it remember the language you had chosen?
4. **Open the mobile menu** (the ☰ button). Tap a link inside it. Does it take you to that section and close the menu?
5. **Go to the Subjects section** and try the skill keyboard: tap a few keys. Does the description on the side (or below) update to match the key you tapped?
6. **If you can, try it with a real keyboard and no mouse:** press Tab repeatedly, then arrow keys inside the skill keyboard, then Enter. Can you reach and select every key this way?
7. **Click "View GitHub profile" and "Open Telegram profile"** in the Contact section. Do they open the correct profiles in a new tab?
8. **Click a "View repository" link** on any project card. Does it open the correct GitHub repository?
9. **Read the Privacy section.** Does it make sense to you? Does anything on the page feel like it's tracking you, asking you to log in, or collecting information it shouldn't?
10. **If your phone/OS has a "reduce motion" accessibility setting, turn it on** and reload the page. Does everything still work, just with less movement?
11. **Try this on a different browser than usual** (for example Firefox or Edge if you normally use Chrome, or Safari if you have an iPhone). Does anything look broken or behave differently?
12. **General impression:** Is there any text that looks untranslated, cut off, overlapping, or obviously wrong in any of the three languages?

Report format: for each numbered item, write PASS, FAIL, or N/A (if you couldn't test it), plus one sentence of what you saw. Do not guess at an answer you didn't actually check.

## Remaining manual/real-device checks (not executed in this task)

These are genuinely **pending**, not pass/fail results, and are listed separately from `tests.csv` as instructed:

- **Real-device Lighthouse** (a real mid-tier Android phone on a real mobile network) to confirm NFR-01 on hardware, not just emulation.
- **Cross-browser testing** on Firefox, Edge and Safari (desktop), and Safari on a real iPhone / Chrome on a real Android device (NFR-08) — this machine only has Chrome installed.
- **Post-deployment checks on InfinityFree** (risk E14 / unresolved issue 5 in `02_content_privacy.md`): whether the host injects its own cookie or script, correct MIME types for `.js` module files, and that HTTPS actually serves without certificate warnings on the live domain. These cannot be checked before the site is deployed, and this task does not claim they have passed.
- **Native-speaker review** of the Kazakh and Russian text (already an open item from earlier checkpoints; unchanged by this task).
- **The Git-history email exposure** (see Security review) — needs the student's decision on which of the three listed options to take, not a technical test.
- **The manual testing checklist above**, to be run by an actual second person on their own device.
