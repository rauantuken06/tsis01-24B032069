# Testing, security and quality

**Project:** Rauan Tuken — Developer Portfolio
**Stage:** TSIS #01, T6 (Testing, Security and Quality)
**Status:** Feature freeze. Most tests below (T5/T6/T7) were executed against the local production build (`npm run build` + `npm run preview`, `http://127.0.0.1:4173/`) on 2026-12-06, in this development environment. The site was deployed to InfinityFree on 2026-12-06 (see [06_deployment.md](06_deployment.md)); a further T8 round, added below, re-ran the relevant checks directly against the live public URL, `https://rauan-tuken.freedev.app/`. All rounds used headless Chrome (current stable) and the public W3C Nu Html Checker API. Not approved by a supervisor.
**Machine-readable results:** [tests.csv](tests.csv) — 45 rows (34 from T6 + 1 from the T7 reassessment + 6 from T8 post-deployment verification + 4 from T9, a post-deployment round addressing two genuine second-person manual usability findings — see "T9 — post-deployment usability fixes" below), schema `test_id,ac_id,category,steps,expected,actual,result,date,evidence,fix`.
**Evidence:** [docs/evidence/t6-testing/](evidence/t6-testing/) (T6), [docs/evidence/t5-multilingual-accessibility-audit/](evidence/t5-multilingual-accessibility-audit/) (reused where still valid — see "Reused vs. rerun evidence" below), and [docs/evidence/t8-deployment/](evidence/t8-deployment/) (T8, against the live URL).

## Final result classification

`tests.csv`'s `result` column is never edited after the fact — every row keeps the literal PASS/FAIL value from when that check actually ran, because that is what the CSV schema records and what T7's reassessment already established as the project's rule (preserve the original result; add a new row for a reassessment, never flip or delete the old one). The classification below is a **presentation layer on top of that unchanged data**, not a replacement for it: it groups the 6 FAIL rows by *where the problem actually lives*, so a reader does not have to infer from prose whether a FAIL means a bug in this project's own HTML/CSS/JavaScript or something outside it.

| | Count |
|---|---|
| **Total test records** | **45** |
| **Successful test records** (`result` starts with `PASS`) | **39** |
| **Application-level defects** among the 6 failed records (a bug in this project's own HTML, CSS or JavaScript) | **2**, both found via genuine manual usability testing after deployment and already fixed before submission: records `T9-MU01`, `T9-MU02` |
| **Hosting-related limitations** (InfinityFree's mandatory security check; outside this project's code, not fixable in it) | **2** records: `T8-AC22`, `T8-NFR06` |
| **Historical repository privacy observations** (the student's real university email in Git commits predating the GitHub-noreply mitigation) | **2** records: `T6-NFR06`, `T7-NFR06` |
| **Requirements coverage** (every AC-## and NFR-## from `01_requirements.md` has at least one test row) | **100%** (34 of 34 unique requirement IDs) |

Reading this table correctly means **not** collapsing it into "the site passed everything" or "the site has 6 bugs" — neither is true:

- **Not "0 FAIL rows."** 6 of 45 rows are still, correctly, FAIL in `tests.csv`, and this document does not claim otherwise. Two of those six (`T9-MU01`, `T9-MU02`) record the original, as-reported manual findings before their fix landed — they are kept as FAIL rather than edited, with the fix verified in a separate PASS row (`T9-MU01-FIX`, `T9-MU02-FIX`), the same preserve-don't-edit convention T7 established.
- **Not "every requirement passed."** `100%` above is **coverage** — every requirement has a test — not a pass rate. The pass rate is 39/45 (87%); see the traceability matrix below for exactly which rows are FAIL.
- **Not "the privacy risk is resolved."** The GitHub-noreply mitigation (`T7-NFR06`) is real and confirmed in effect for every commit made since it was applied — but it only stops the exposure from growing. It does **not** remove the real email already present in the 8 commits that predate it, which remain public. `T6-NFR06` is correctly still FAIL for that reason, and this document does not claim that risk is eliminated.
- **The 2 hosting-related rows are not application bugs.** `T8-AC22`'s and `T8-NFR06`'s root cause is InfinityFree's own, non-removable free-tier "Browser Security System," confirmed by checking this project's own source (0 cookie-setting code; the no-JS fallback markup is unchanged and verified correct once the host's own check has already been passed). They are recorded as real FAILs against the literal requirement wording on this specific host, not reclassified as PASS, and not described anywhere in this document as a defect in this project's own code.
- **The 2 `T9-MU0*` rows are genuine application-level defects, unlike every other FAIL above** — real bugs in this project's own code (the mobile 3D-keyboard camera framing, and the mobile header's language-row layout), found through real second-person manual testing, not by this project's own automated checks. Both were fixed the same day; see "T9 — post-deployment usability fixes" below.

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
| AC-22 | T6-AC22 — no-JavaScript fallback (11 descriptions + 8 courses) | PASS (application code; **but see `T8-AC22` — FAIL, classified as a hosting-related limitation, not an application defect — on the live InfinityFree deployment, Security review below**) |
| AC-23 | T6-AC23 — reduced motion, static tier, all sections visible | PASS |
| AC-24 | T6-AC24 — WebGL unavailable *and* 3D chunk blocked, both fall back cleanly | PASS |
| AC-25 | T6-AC25 — 0 new frames off-screen and in a hidden tab | PASS |
| AC-26 | T6-AC26 — transferred weight ≤ 1 MB at 375px and 1280px, 0 foreign hosts | PASS (local build; reconfirmed live in `T8-AC26`) |
| NFR-01 | T6-NFR01 — Lighthouse Performance (mobile ×3, desktop ×2) | PASS (emulated; see note; reconfirmed against the live URL in `T8-NFR01`) |
| NFR-02 | T6-NFR02 — Lighthouse Accessibility, focus style, touch targets, alt text | PASS |
| NFR-03 | T6-NFR03 — 375/768/1280px × 3 languages, 9 combinations | PASS |
| NFR-04 | T6-NFR04 — external link security and reachability | PASS (reconfirmed live, incl. TLS certificate, in `T8-NFR04`) |
| NFR-05 | T6-NFR05 — W3C Nu Html Checker, charset/viewport meta | PASS |
| NFR-06 | T6-NFR06 — `npm audit`, dangerous-DOM scan, full git-history secret scan | **FAIL (1 finding, classified as a historical repository privacy observation — reassessed in T7 — see `T7-NFR06`, same classification; a second, independent finding added in T8 — see `T8-NFR06`, classified as a hosting-related limitation, not an application defect — and the respective notes under Security review, below)** |
| NFR-07 | T6-NFR07 — dependency pinning, lockfile, translation key parity | PASS |
| NFR-08 | T6-NFR08 — cross-browser (Chrome only available here) | PASS for Chrome; Firefox/Edge/Safari not tested |

**33 of 34 T6 rows PASS; 1 row (NFR-06) FAIL** — a real, verified finding (see Security review), not fixed in this task because the fix (rewriting already-public git history) is destructive and was not requested. The T7 reassessment (`T7-NFR06`) and the T8 post-deployment round (`T8-NFR04`, `T8-NFR01`, `T8-AC26`, `T8-AC22`, `T8-NFR06`, `T8-LIVE-REGRESSION`) are additional rows layered on top of this baseline, not replacements for it — see "T8 — post-deployment verification (live URL)" below for the T8 round specifically.

### Reused vs. rerun evidence

Per the instruction to "reuse valid existing evidence where applicable, but rerun checks when previous evidence predates relevant implementation changes": AC-01–AC-08, AC-13–AC-16, AC-22–AC-24 were verified in the T5 audit (2026-12-06, same day, same production build family, no code changes to the relevant modules since) and are reused directly (cited in `tests.csv`'s evidence column). Everything else — AC-09 through AC-12, AC-17 through AC-21's new 3D/touch paths, AC-25, AC-26 (recomputed fresh), and every NFR row — was executed newly in this task, because either T5 had not covered it, the T5 evidence was itself an invalid test-harness artifact (AC-26's first run), or it specifically requires security/validation/Lighthouse tooling outside T5's scope.

## T8 — post-deployment verification (live URL)

After the site was deployed to InfinityFree (2026-12-06, full narrative in [06_deployment.md](06_deployment.md)), 6 further rows (`T8-NFR04`, `T8-NFR01`, `T8-AC26`, `T8-AC22`, `T8-NFR06`, `T8-LIVE-REGRESSION`) were run with headless Chrome directly against `https://rauan-tuken.freedev.app/` — not the local build. **4 of 6 PASS, 2 FAIL** (counted directly from `tests.csv`: `T8-AC22` and `T8-NFR06` are the 2 FAILs, both hosting-scoped, detailed below — not test-script errors and not application-code defects). The purpose was to confirm the local-build results (T5/T6) still hold on the actual live deployment target, and to test specifically for hosting-introduced behaviour that cannot exist on `localhost`.

- **Reconfirmed on the live host, matching the local-build result exactly:** TLS/certificate validity and external-link reachability (`T8-NFR04`), Lighthouse Performance (`T8-NFR01`: mobile 98/99/99, desktop 100/100 — the first Lighthouse run in this project against the real public URL rather than a local preview server), actual network transfer (`T8-AC26`: 245,255–245,273 bytes, 0 third-party hosts), and the full functional regression — 9 sections, 3 languages, both viewport widths, mobile menu, a real WebGL click interaction, the WebGL-unavailable HTML-keyboard fallback, reduced motion, and the required `data-testid`/`data-section` grading markers (`T8-LIVE-REGRESSION`).
- **A real, hosting-scoped finding, distinct from the application's own code (`T8-AC22`, FAIL):** InfinityFree's free-tier "Browser Security System" (documented at `https://forum.infinityfree.com/t/browser-security-system-features-and-limitations/49353`) requires every visitor's browser to run a small JavaScript challenge and accept a cookie before it will serve *any* page on the site, including the one this project built specifically to work without JavaScript. A genuinely fresh, JavaScript-disabled visitor — tested correctly with a brand-new incognito browser context holding zero prior cookies, with JavaScript turned off before the very first request — receives only InfinityFree's own interstitial page, never this project's real no-JS content. Full analysis, including the methodology correction that caught an earlier, invalid version of this same test, is in `06_deployment.md`'s "Hosting security system" section and `docs/evidence/t8-deployment/README.md`'s "Honesty note."
- **A second, independent hosting-scoped finding layered onto the same NFR as the existing git-history finding (`T8-NFR06`, FAIL):** that same security check sets one cookie, `__test`, on every fresh visit — including ordinary JavaScript-enabled ones — which the application's own code does not set and cannot prevent on this hosting tier (confirmed: 0 `document.cookie`/`Set-Cookie` references anywhere in this project's own source).

Both `T8-AC22` and `T8-NFR06` are recorded as **new rows layered onto, not replacing,** the existing `T6-AC22` (PASS) and `T6-NFR06`/`T7-NFR06` (FAIL) rows, for the same reason established in the T7 reassessment: the application's own code is unchanged and still correct, verified independently of the hosting layer; the gap is specific to this hosting provider's mandatory, non-disableable security feature, not a defect in this project's own HTML, CSS or JavaScript. No fix exists inside the website's own code for either finding — InfinityFree's own documentation states the check cannot be excluded for any path, file type, user agent or IP address on a free account. The only real remedies (different hosting, or accepting the limitation) are decisions for the student, not something to act on unasked.

## Automated checks

**Tooling:** headless Chrome (current stable) driven by Puppeteer over the DevTools Protocol, against `vite preview` serving the real production build (T5/T6/T7) and directly against the live URL (T8); `curl` for external link checks; `npm audit` for dependency vulnerabilities; `git log --all` for history scanning; the public W3C Nu Html Checker (`validator.w3.org/nu`) for HTML validation; Lighthouse 13.7.0 (headless, simulated throttling) for Performance/Accessibility/Best Practices/SEO.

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

#### T7 reassessment (2026-12-06) — preventive measure confirmed, original result preserved — classified as a historical repository privacy observation

The student reported enabling GitHub's "Keep my email addresses private" setting and configuring the local repository's `user.email` to the resulting `@users.noreply.github.com` address. This was independently verified, not just taken on report:

- `git config user.email` in the working copy now returns the GitHub-issued noreply address.
- The current `HEAD` commit's author **and** committer identity both use that noreply address (verified with `git log -1 --format=...`).
- The public GitHub remote's `main` branch HEAD (checked via the GitHub REST API) matches the local `HEAD` exactly, so this noreply commit is already the live, public state of the repository — the mitigation is real and in effect, not just a local setting.
- `git log --all --format="%H %ae %ce"` was re-run across every commit. **Every commit before the newest one** — all of the commits that existed at the time of the original `T6-NFR06` finding — **still carries the real university email**, unchanged, as both author and committer. The exposure has not grown since T6 (no new commit repeats it), but it has not shrunk either.

**Why the original `T6-NFR06` FAIL is preserved, not flipped to PASS:** NFR-06's exact wording is "the published page **and repository** contain no private email address...". The historical commits are still part of the repository (any history, e.g. `git log --all` or GitHub's own commit list for the public repo, exposes them), so the repository still literally contains a private email address in those commits' metadata, regardless of the new commit's correct identity. Per the instruction not to weaken a requirement to make a failing test pass, and to preserve the original result, `T6-NFR06` in `tests.csv` is left exactly as written. A new, separate row (`T7-NFR06`) records this reassessment and the now-bounded residual risk.

**Distinguishing this from an application vulnerability:** this is Git author/committer metadata — information about who made a commit and when, generated by the `git`/GitHub tooling itself — not a secret, API key, password or token, and not a flaw in the website's own code, markup, or runtime behaviour (which is covered separately above, under XSS/unsafe DOM, dependency vulnerabilities and third-party requests, all clean). It is a version-control privacy/process matter, scoped to exactly the 8 commits that existed before this mitigation (`78207b3`, `68af58b`, `c5e3c11`, `e75dada`, and the four commits before the WebGL redesign). It does not affect `AC-15` (page-content email/phone/student-ID check), which was never about Git metadata and remains correctly PASS.

**Residual risk, going forward:** bounded and non-growing. Every future commit, made under the current `user.email` configuration, will use the noreply address. The only way to remove the real address from the 8 already-public historical commits would be a history rewrite followed by a force-push — destructive, invalidates every existing commit SHA, and explicitly not requested or authorized here; it was not performed.

#### T8 hosting-security finding (2026-12-06) — new, independent findings on the live deployment — classified as hosting-related limitations, not application defects

Once the site was live on InfinityFree, two further checks were run directly against `https://rauan-tuken.freedev.app/` (not the local build), specifically to test for behaviour that only exists once the site is actually hosted:

- **`T8-AC22` (FAIL, hosting-scoped):** a genuinely fresh, JavaScript-disabled visit (new incognito context, 0 pre-existing cookies, JavaScript disabled before the first request) does not reach this project's own no-JS fallback content at all. InfinityFree's mandatory "Browser Security System" intercepts every first visit that cannot run its own JavaScript challenge and serves its own interstitial page instead (raw HTML saved as `docs/evidence/t8-deployment/fresh-nojs-source.html`; its official description is at `https://forum.infinityfree.com/t/browser-security-system-features-and-limitations/49353`). A second no-JS visit, once that check has already been passed once in the same browser, does correctly reach this project's real no-JS content — confirming the application's own fallback code (the thing `T6-AC22` verified) is unaffected and still correct; the gap is specifically about a visitor's first encounter with this host.
- **`T8-NFR06` (FAIL, hosting-scoped):** the same security check sets one cookie, `__test`, on every fresh visit, including ordinary JavaScript-enabled ones. A direct search of this project's own source (`grep -rn "document.cookie\|Set-Cookie" app/`) found 0 matches — the application itself still sets no cookies of its own, exactly as `T6-NFR06`'s AC-16/third-party-request sub-check already confirmed on the local build.

**Why these are recorded as new rows, not changes to `T6-AC22`'s PASS or `T6-NFR06`'s existing FAIL:** following the same reasoning already established for the T7 git-email reassessment, the application's own code was independently verified and is unaffected — these two findings are about InfinityFree's own, non-removable hosting feature, not a defect in this project's HTML, CSS or JavaScript. `T6-AC22` is left exactly as it was (a correct result for the application code, tested without any hosting layer involved). `T6-NFR06` already recorded a different, unrelated FAIL (the git-history email) and is also left unchanged; `T8-NFR06` documents a second, independent reason the same requirement does not fully hold on this specific free host.

**No fix exists in the website's own code for either finding.** InfinityFree's documentation states this check "can't be turned off for one path, file type, user agent or IP address" on a free account. The only real remedies are different hosting (a paid tier or another provider without a mandatory JS/cookie gate), or accepting this as an inherent, disclosed limitation of free InfinityFree hosting — both are decisions for the student, not something to act on unasked. Full narrative, including the test-methodology correction that caught an invalid first attempt at the no-JS check, is in `06_deployment.md`'s "Hosting security system" section and `docs/evidence/t8-deployment/README.md`.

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
| 1 | NFR-06 security review | Git history (already public) carries the student's real university email in every commit's author/committer identity, contradicting the documented "noreply email" mitigation. **Classified as a historical repository privacy observation, not an application-level defect** (no bug in this project's HTML, CSS or JavaScript is involved). | High (privacy, already exposed) | **Not fixed** — reported for the student's decision; see Security review above. Recorded as the one FAIL row in `tests.csv`. |
| 2 | AC-21 touch-interaction test | A touch-tap test script falsely reported the wrong key being selected, because it cached the key's screen coordinates ~400ms before tapping, during which the lazily-loaded 3D layout reservation shifted the page. | Test-script bug, not a site defect | Confirmed with `elementFromPoint` returning `null` at the stale coordinates; fixed by using Puppeteer's `page.tap()`, which re-queries the live element position at call time. No site code changed. Retest: PASS. |
| 3 | AC-26 bundle-size test | An earlier page-weight measurement reused one browser instance across multiple loads, so Chrome's HTTP cache served later loads almost entirely from cache (near-zero transferred bytes). | Test-script bug, not a site defect | Corrected by disabling the HTTP cache via `Network.setCacheDisabled`; the corrected measurement (~250–257 KB) is the one used in `tests.csv` and this document. No site code changed. |
| 4 | NFR-06 security review — T7 reassessment | Student applied the GitHub "keep email private" setting and a local noreply `user.email`; confirmed effective for the current `HEAD` commit, but the 8 commits that predate it still carry the real university email in the already-public history. **Classified as a historical repository privacy observation, not an application-level defect**; the mitigation reduces further growth of the exposure but does not eliminate the existing risk. | Medium (mitigated going forward; historical exposure unchanged, not growing) | **Not fixed retroactively** — removing the address from the 8 historical commits needs a destructive history rewrite and force-push, not requested here. `T6-NFR06` is left as the original FAIL (preserved); a new row `T7-NFR06` records the reassessment. See Security review above. |
| 5 | AC-22/NFR-06 — T8 post-deployment verification, live InfinityFree host | InfinityFree's mandatory "Browser Security System" blocks a genuinely fresh, JavaScript-disabled visitor from reaching this project's own no-JS fallback content (it serves its own interstitial instead), and sets one cookie (`__test`) on every fresh visit, including JavaScript-enabled ones. Confirmed independent of the application's own code (0 cookie-setting code found in the source; the fallback works correctly once the host's own check has already been passed). **Classified as a hosting-related limitation, not an application-level defect.** | Medium (hosting-imposed; not present in the local build; not fixable in site code) | **Not fixed** — InfinityFree states this check cannot be disabled for any path on a free account. Recorded as two new rows, `T8-AC22` and `T8-NFR06`, layered on top of the existing `T6-AC22` (PASS, unchanged) and `T6-NFR06`/`T7-NFR06` (FAIL, unchanged) rows. See Security review above and `06_deployment.md`'s "Hosting security system" section. |
| 6 | AC-21/NFR-03 — T9, reported by a second-person manual tester after deployment | Two real application-level defects: the mobile 3D keyboard cropped parts of the board and made small touch targets hard to hit; the mobile header's language row was left-aligned and looked unbalanced. **These are genuine bugs in this project's own code**, unlike every other row in this table. | Medium (usability; the site worked, but was uncomfortable to use on a phone) | **Fixed** — see "T9 — post-deployment usability fixes" below for the code change and its verification. Recorded as `T9-MU01`/`T9-MU02` (the as-reported findings, FAIL) and `T9-MU01-FIX`/`T9-MU02-FIX` (the verified fix, PASS). |

No code defects were found in T6–T8 beyond items #1–5 above (two of which are test-script artifacts, not website bugs). T9 (#6) is the first round in this project to find and fix genuine application-level defects through real second-person manual testing.

## T9 — post-deployment usability fixes

**Stage:** TSIS #01, T9 (post-deployment usability fixes). **Status:** Executed 2026-12-06, same day as T8.

Two informal, second-person manual usability findings were reported by another person who used the deployed site on a phone — distinct from, and received before, the structured 12-item checklist below, which remains unfilled for a future tester. Both are genuine application-level defects (the first found in this project's own code since T6), not hosting- or history-related like every other FAIL row above.

| # | Finding (as reported) | Root cause | Fix | Verification |
|---|---|---|---|---|
| MU-01 | "The 3D keyboard does not fit comfortably within the mobile viewport and tapping individual keys is inconvenient." | `app/js/keyboard3d/index.js`'s mobile camera framing only solved for the board's on-screen *width*, never its height, so parts of the case and outer keys were cropped below the 769px breakpoint; individual skill keys were also small enough on a phone that an exact-pixel raycast could easily miss. | Camera distance below 769px is now computed from the full case's 3D bounding box against the container's actual aspect ratio (both width and height constraints solved simultaneously), so the entire keyboard is framed with no cropping; a touch-only fallback in `pick()` selects the nearest skill key within a 26px tap radius when the exact raycast misses. Desktop/tablet framing (>=769px) is untouched. | `tests.csv` `T9-MU01-FIX`: Puppeteer/Chrome at 320, 375, 390, 414, 768, 1280px — all 11 keys' projected positions fall inside the canvas at every width (before/after screenshots in `docs/evidence/t9-usability-fixes/screenshots/`); a tap at a confirmed raw-raycast miss point is correctly recovered; page scroll and drag-rotation over the canvas are unaffected. One residual limitation is recorded, not hidden: at 320–414px the 11 keys are close enough together (~19–20px apart at 320px) that an inaccurate tap can land directly on a neighbouring key instead of missing outright — the fallback cannot and does not claim to solve that. |
| MU-02 | "The mobile language selector looks awkwardly positioned beneath the header." | `app/css/styles.css`'s `@media (max-width: 768px)` block left `.lang-switch` at its default left-aligned `flex` layout, under the centred/balanced brand-and-menu row above it. | Centred the language row (`justify-content: center`) and tightened the header's mobile row-gap (0.5rem &rarr; 0.3rem) inside the existing mobile media query; button sizing, spacing and the `lang-en`/`lang-kk`/`lang-ru` `data-testid` markers are untouched. | `tests.csv` `T9-MU02-FIX`: measured at 320–414px — language row is exactly centred under the header, all three buttons remain 52&times;44px, no horizontal overflow introduced, markers and the menu button unaffected (before/after screenshots in `docs/evidence/t9-usability-fixes/screenshots/`). |

`src/` was rebuilt (`npm run build`) from the fixed `app/` source and `deploy/portfolio-site.zip` was regenerated with `scripts/make-deploy-zip.ps1`; a byte-for-byte comparison (`diff -rq` plus a per-file SHA-256) confirmed the new archive's 11 files are identical to the rebuilt `src/`. Total page weight after the fix: 825,059 bytes uncompressed; Lighthouse against the local preview server: Performance 98 (mobile preset), 100 (desktop preset, one repeat run scored 91, attributed to normal local-machine timing variance rather than the fix — a second run scored 100), Accessibility 100 on both. This has not been re-measured against the live URL; see "Remaining manual/real-device checks" below.

**Redeployment (2026-12-06, same day):** the student uploaded this fixed build to InfinityFree and reports personally confirming the mobile 3D keyboard and header fixes work on the live site; this is the student's own direct statement, not an independent second-person retest or a supervisor check. Independently, the live site's served files were compared byte-for-byte against the local `src/` directory using headless Chrome (to pass InfinityFree's mandatory JavaScript/cookie interstitial) and SHA-256: `/index.html`, `/assets/index-CPKaSrsS.js`, `/assets/index-B_Rr8ARV.css` and the lazily-loaded `/assets/keyboard3d-Apncxv_D.js` all matched their local counterparts exactly, confirming the live site now serves this exact fixed build. The structured 12-item manual testing checklist above, a real-device Lighthouse run and a native-speaker translation review remain outstanding (see "Remaining manual/real-device checks" below) — none of those is claimed here.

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
- **Post-deployment checks on InfinityFree** (risk E14 / unresolved issue 5 in `02_content_privacy.md`) were completed in T8, now that the site is deployed: HTTPS serves with a valid certificate and no warnings (`T8-NFR04`); the host does inject its own cookie and script as part of its mandatory security check, which is a real, now-documented hosting limitation (`T8-AC22`, `T8-NFR06`; see Security review and `06_deployment.md`). Correct MIME types for `.js` module files were not separately isolated from the broader "assets all returned 200 with the page working end-to-end" result in `T8-LIVE-REGRESSION`/`T8-NFR04` — a dedicated `Content-Type` header check was not run and remains open.
- **Native-speaker review** of the Kazakh and Russian text (already an open item from earlier checkpoints; unchanged by this task).
- **The Git-history email exposure** (see Security review) — needs the student's decision on which of the three listed options to take, not a technical test.
- **The manual testing checklist above**, to be run by an actual second person on their own device.
