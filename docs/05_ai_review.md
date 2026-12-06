# AI workflow and agentic review

**Task:** T7 — Repository, AI Workflow and Agentic Code Review.
**Date:** 2026-12-06. **Status:** Project under feature freeze, Tasks 01–06 implemented, testing results (T5/T6) committed.
**Method:** Audit of `ai/exchange-*.md` against the project's own evidence rules; a code review of the current implementation against the nine dimensions below, with important findings re-verified against the live source and against `docs/tests.csv`/`docs/04_testing.md` rather than taken on memory; completion of the suggestion-evaluation table using only real, already-recorded development history (`docs/08_checkpoints.md`, `ai/exchange-05.md`, `docs/01_requirements.md`'s Change log).

## 1. AI evidence audit

Nine `ai/exchange-*.md` files exist (`id: 1`–`9`). All nine are now complete: populated YAML frontmatter (`id`, `date`, `tool`, `model`, `stage`), an exact prompt reproduced verbatim, a complete public response, and "Output used" / "Problems found" / "Changes made" / "Verification sources" sections with traceable, re-checked evidence. (`exchange-09.md` records this section's own same-day follow-up request — closing the testing/debugging gap and correcting the two mislabelled files — so it is itself `stage: review`, alongside `exchange-06.md`.)

### Final stage-coverage matrix

| File | `stage` label | What it actually documents | Complete? |
| --- | --- | --- | --- |
| `exchange-01.md` | **planning** | T1 requirements baseline | Yes |
| `exchange-02.md` | content *(corrected 2026-12-06 from `implementation`)* | T2 content & privacy inventory — a documentation stage, not code or any of the six required stages; relabelled to its true nature rather than forced into one | Yes |
| `exchange-03.md` | design *(corrected 2026-12-06 from `testing`)* | T3 architecture/design document and UML diagrams — a design stage, not test execution; relabelled to its true nature | Yes |
| `exchange-04.md` | **implementation** | T4 first working website | Yes |
| `exchange-05.md` | **refactoring** | T4.5 WebGL redesign; also contains genuine debugging content ("Bugs found and fixed during verification") and an architectural-review record ("Approved decisions") | Yes |
| `exchange-06.md` | **review** | T7 itself — this agentic code review (completed in this task; was an empty template before) | Yes, completed in this task |
| `exchange-07.md` | **testing** | T5 — multilingual/accessibility audit against the production build, real PASS/FAIL results (added in this task) | Yes, added in this task |
| `exchange-08.md` | **debugging** | Hero-portrait verification task — investigated and ruled out an apparent reduced-motion layout bug and a desktop Lighthouse regression, with root-cause analysis for both (added in this task) | Yes, added in this task |
| `exchange-09.md` | **review** | This section's own same-day follow-up request — closing the testing/debugging gap, correcting the two mislabelled files, and updating this matrix | Yes, added in this task |

**All six required stages (planning, implementation, testing, debugging, refactoring, review) are now genuinely represented by at least one exchange whose real content matches its label** — not just by a YAML value, but confirmed against what each exchange's exact prompt and complete response actually show happened:

- **planning** — `exchange-01.md` (T1 requirements baseline).
- **implementation** — `exchange-04.md` (T4 first working website).
- **testing** — `exchange-07.md` (T5 multilingual/accessibility audit: real browser checks, PASS/FAIL results, one verified documentation defect found and fixed).
- **debugging** — `exchange-08.md` (hero-portrait exchange: a suspected reduced-motion layout bug and a desktop Lighthouse score drop were each investigated with direct evidence — a computed-style diff, a Lighthouse sub-metric breakdown — and correctly ruled out rather than "fixed" without cause).
- **refactoring** — `exchange-05.md` (WebGL keyboard redesign, replacing the CSS-only 3D implementation).
- **review** — `exchange-06.md` (this T7 agentic code review).

### How the two new exchanges and the gap were resolved

`exchange-07.md` and `exchange-08.md` were **not** fabricated. They were built by locating the exact original conversations in this project's own session history (the Claude Code session transcript already stored on this machine for this working directory) and extracting, verbatim and in order:

- the user's exact pasted prompt text for each task (Task 05 for `exchange-07`; the hero-portrait finishing task for `exchange-08`), confirmed byte-for-byte against the stored transcript; and
- the agent's exact visible chat-text messages for that same task, in their original order, with no wording added, removed or reworded.

Nothing in either file's "Complete response" is a summary, paraphrase or reconstruction — it is the real text as it was actually written at the time, pulled from the genuinely available original conversation, exactly as the instruction "complete missing evidence only when the original conversation is available" permits. The "Output used" / "Problems found" / "Changes made" / "Verification sources" sections of both files were newly written in this task, but only to organize facts already stated in that real response text (and already reflected in this project's other documentation, e.g. `docs/08_checkpoints.md`'s T5 entry) — no new claim, decision or test result was introduced.

**Supplementary, not required as its own file:** T6 (`docs/04_testing.md`, `docs/tests.csv`) also contains genuine debugging content — two test-script bugs (a stale-coordinate touch-tap bug, an HTTP-cache measurement bug) were found, root-caused and fixed, each with a documented retest. This reinforces the **debugging** stage further but did not need a ninth exchange file, since `exchange-08.md` already satisfies the requirement with an unambiguous, dedicated example, and T6's own work is already fully documented in `docs/04_testing.md`.

**What remains an honestly reported gap, not fabricated:** no exchange's real content is a stand-alone record of the WebGL-redesign debugging work specifically (the "Bugs found and fixed during verification" items currently live only as a subsection inside `exchange-05.md`, sourced from a now-rotated earlier session transcript that this task could not re-extract additional surrounding chat text from beyond what `exchange-05.md` already preserved). If a more granular, dedicated WebGL-debugging exchange file is wanted, **the original conversation for the WebGL redesign (2026-12-02) would need to be provided** — e.g. the session transcript file if it still exists outside this project's `.claude` session store, or a copy the student has kept — since nothing further from it is available to extract from in this environment beyond what `exchange-05.md` already contains.

No existing content in `exchange-01.md`, `exchange-04.md`, or `exchange-05.md` was altered. `exchange-02.md` and `exchange-03.md` had only their `stage:` field corrected (plus an explanatory `stage_note:`); their exact prompts and complete responses are byte-for-byte unchanged from the original record.

## 2. Agentic code review

Each dimension below cites the code or evidence actually re-checked in this task (see the project's working directory and `git` commands run in this session), not assumptions carried over from earlier tasks.

### Functional and non-functional requirements
`docs/01_requirements.md` (10 FR, 8 NFR, 10 US, 26 AC, baseline v0.3) and `docs/requirements.csv` remain in sync (spot-checked for FR-04, FR-08, FR-10, NFR-06, NFR-07). All 10 FR and all 8 NFR are each traced to at least one test row in `docs/tests.csv`. (As of this task, `tests.csv` holds 34 rows from T6, plus 1 from the T7 reassessment and 6 added later in T8's post-deployment verification — 41 total; see "6. Final result classification (T8 update)" below for the current count, re-stated here only to keep this older section's own number honest rather than stale.) No requirement ID has been added, removed or renumbered since baseline v0.3; all baseline changes are dated Change-log rows.

### Acceptance criteria
`docs/tests.csv`/`docs/04_testing.md` (T5/T6) cover AC-01 through AC-26: 33 of 34 original T6 rows PASS, one (NFR-06, not itself an AC) FAIL. No AC's defined checks were weakened to pass; the one FR-04 documentation fix (T5) corrected a stale requirement to match an already-passing implementation, not the other way round. (This T6-only figure is unchanged by this review; the project-wide, current figure across all of T6+T7+T8 is 37 of 41 — see section 6 below.)

### Security and privacy
Re-verified directly in this task: `grep -rn "innerHTML|outerHTML|document.write|insertAdjacentHTML|eval(|new Function(" src/js/` returns 0 matches (confirms T6's finding still holds — all text rendering goes through `textContent`/static markup). `npm audit` reports 0 vulnerabilities against the exact pinned versions in `package-lock.json`. The one open security/privacy finding — the real university email address present in 8 historical Git commits' author/committer identity — was reassessed this task; see §4 below and `docs/04_testing.md`'s "T7 reassessment" note. It remains the project's only unresolved finding.

### Accessibility
`skill-keyboard.js`'s `fallBack()` removes the 3D host element entirely on any WebGL failure, leaving the always-present, keyboard- and screen-reader-accessible HTML keyboard intact (confirmed by reading the function; matches AC-24 and T5/T6's test results). Real `<button>`/`<a>` elements, visible 3px focus outline, ≥44px touch targets and ≥4.5:1 contrast were confirmed in T5/T6 and not contradicted by anything found in this review.

### Performance
Lighthouse scores recorded in `docs/04_testing.md` (mobile Performance 98/93/98, desktop 100/100 — emulated, simulated throttling, not a real device) and the measured transferred weight (~250–257 KB, well under the 1 MB NFR-01 budget) are unchanged since T6; no code was touched in this task that could affect them.

### Maintainability
`src/js/main.js` wraps each of its 8 module `init*()` calls through one `safely(name, start)` helper — functionally equivalent to "each module starts inside its own try/catch" (each call is an independent isolation boundary at the point it runs), confirmed by reading the file directly in this task. `translations.js` is the single source of truth for all three languages' strings. No UI framework, no unnecessary abstraction, and the codebase's small-ES-module structure is unchanged since T4/T4.5.

### Multilingual consistency
Re-run in this task (not just cited from T5): `en`/`kk`/`ru` each have exactly 94 keys, identical key sets, 0 empty strings — matching T5's finding with no regression.

### Dependency management
`package.json` confirmed in this task to declare exactly one runtime dependency (`three@0.187.0`) and one build-only dependency (`vite@8.4.1`), both exact-pinned (no `^`/`~`), with `package-lock.json` committed — satisfies NFR-07. No dependency was added or changed in this task.

### Progressive enhancement and graceful failure
Confirmed by reading `main.js` and `skill-keyboard.js` directly: the `no-js` class is removed only once `main.js` itself successfully starts running, so a JavaScript failure before that point leaves the complete English no-JS page visible; each enhancement's failure is isolated via `safely()`; the 3D keyboard's own failure path independently falls back to the HTML keyboard. This matches AC-21/AC-22/AC-24's already-recorded PASS results.

## 3. AI suggestion evaluation

Genuine examples from this project's real development history — no student decision or approval is invented here; each decision below is the one actually recorded at the time in `docs/08_checkpoints.md`, `ai/exchange-05.md` or the requirements Change log.

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | Replace the CSS-only 3D skill keyboard with a lazily loaded Three.js WebGL version, keeping the original HTML keyboard as the permanent, always-present source of truth and fallback. | **Accepted** | Delivered the "original interactive 3D-style mechanical keyboard" creative goal from the T4 prompt while keeping AC-21/AC-22/AC-24 intact through an unconditional HTML fallback; the student approved this explicitly before implementation. | Commit `68af58b`; `src/js/keyboard3d/`, `src/js/skill-keyboard.js`; `ai/exchange-05.md` ("Approved decisions", "4. 3D keyboard architecture"); `docs/tests.csv` row `T6-AC24` (PASS). |
| R-02 | Remove the at-start-up WebGL "test" context used only to probe GPU support, because creating it was itself an expensive main-thread task. | **Accepted** | Directly measured: mobile Lighthouse Performance rose from 47 to 67 after the fix, with capability detection still working correctly before the real 3D chunk loads. | `ai/exchange-05.md`, "Bugs found and fixed during verification" ("Expensive start-up probe") and its Lighthouse table; `src/js/skill-keyboard.js` (`webglLikely()`/`webglWorks()`); `docs/04_testing.md` Lighthouse section (later runs: mobile Performance 98/93/98). |
| R-03 | When the implementation and a written requirement disagree (the mobile-menu breakpoint), fix whichever one is actually wrong instead of changing the working side to match the wrong one. | **Accepted** | The shipped CSS/JS (1199px) was the deliberate, already-tested behaviour, chosen to stop longer Kazakh/Russian nav labels from wrapping; FR-04's "768px and below" text was the stale one. Changing working, passing code to match incorrect documentation would have been an unjustified redesign. | `docs/01_requirements.md` Change log (2026-12-06 row); `docs/requirements.csv` FR-04; `docs/03_design.md` breakpoint table; `docs/08_checkpoints.md` "04 Quality" T5 entry; `docs/tests.csv` rows `T6-AC05`/`T6-AC06` (PASS, unaffected). |
| R-04 | Before adding a second public contact method (Telegram) that directly contradicted the then-current requirement text ("GitHub is the only contact method"), stop and raise the conflict with the student rather than silently resolving it either way. | **Accepted** | The student made an explicit, recorded choice to update the baseline rather than keep the old wording; the change is traceable to that approval, not assumed. | `docs/08_checkpoints.md` "03 Prototype", "Second contact method added" entry; `docs/01_requirements.md` FR-10/AC-15 Change-log row; `src/index.html` contact section; `LICENSES.md` (Telegram icon entry). |
| R-05 | Publish the Soup Multi-LoRA project card using the metrics as originally supplied ("1.3268x baseline", "695 tests"). | **Corrected** | Before publishing any external fact, the real public repository's own README and `docs/progress.md` were read first; the verified figures were an open-seed harness score of 1.3268 (not a "×baseline" multiplier) and 692 passing tests tied to the submitted commit (not 695). The card and content inventory were written with the verified numbers instead of the originally supplied ones, consistent with the project's "never invent... results" rule. | `docs/08_checkpoints.md` "03 Prototype", "New project added" entry; `docs/01_requirements.md` Change log (2026-12-06 "New project added" row); `docs/02_content_privacy.md` project inventory; public repository `rauantuken06/soup-multi-lora`, tag `submission-v1`. |
| R-06 | Keep the ItDevGroup employment duration as originally drafted ("about six months"). | **Corrected** | The student flagged this as inaccurate; the text was corrected to "about three months" across every document and all three languages, while deliberately leaving the exact start/end months open (`01_requirements.md` Q2) rather than guessing a precise span not actually confirmed. | `docs/08_checkpoints.md` "03 Prototype", "Factual correction" entry; `docs/01_requirements.md` Change log (2026-12-05 row); `src/js/translations.js` (en/kk/ru); `ai/exchange-01.md`/`exchange-02.md` left unchanged as the historical record of the original, later-corrected value. |
| R-07 | Rewrite the 8 historical Git commits that carry the real university email (history rewrite, e.g. `git filter-repo` or interactive rebase) and force-push the cleaned history to fully remove the exposure from the already-public GitHub repository. | **Rejected** | Destructive to shared/public history, requires a force-push, invalidates every existing commit SHA, and was never requested; the project's own process rules and this task's own instructions both explicitly forbid rewriting history or force-pushing. The non-destructive, forward-only mitigation (GitHub's "keep email private" setting plus a local noreply `user.email`) was adopted instead, and was already in effect by the newest commit before this reassessment began. | `docs/04_testing.md` Security review ("Options for the student to choose from", option (b), not applied) and its T7 reassessment note; `git log --all` (8 older commits unchanged, newest commit uses the noreply address); `docs/tests.csv` row `T7-NFR06`. |

**Tally:** 4 accepted, 2 corrected, 1 rejected — meets the ≥3 accepted / ≥1 corrected / ≥1 rejected requirement using only real, already-recorded history.

## 4. Git privacy finding — reassessment

See `docs/04_testing.md`'s "T7 reassessment" note (under Security review) and `docs/tests.csv` row `T7-NFR06` for the full write-up. Summary:

- **Preventive measure verified as genuinely in effect:** the current `HEAD` commit (confirmed to already match the public GitHub remote's `main` branch HEAD) uses the GitHub-issued noreply address as both author and committer; the local repository's `user.email` is configured to that same address, so every future commit will keep using it.
- **Historical exposure is unchanged, not growing:** the 8 commits that existed at the time of the original `T6-NFR06` finding still carry the real university email, and nothing in this task touched them.
- **Original result preserved:** `T6-NFR06`'s FAIL in `docs/tests.csv` was left exactly as written. A new row, `T7-NFR06`, records the reassessment separately, also as FAIL, because NFR-06's exact wording ("the published page **and repository** contain no private email address...") covers the repository as a whole, including its already-public history — not only the newest commit.
- **Distinguished from an application vulnerability:** this is Git author/committer metadata, a version-control privacy/process matter — not a leaked credential, secret, API key or token, and not a defect in the website's own code, markup or runtime behaviour (which the security review above found clean). `AC-15` (page-content email/phone/student-ID check) was never scoped to Git metadata and remains unaffected and PASS.
- **No destructive action was taken or suggested as a next step:** the university email is not reproduced in this document, in `04_testing.md`, or in `tests.csv`; Git history was not rewritten; nothing was force-pushed.

## 5. Remaining limitations

- All six required stages (planning, implementation, testing, debugging, refactoring, review) are now genuinely represented by a matching exchange file; the two `stage:` label mismatches (`exchange-02.md`, `exchange-03.md`) were corrected to `content` and `design` respectively, with their prompts/responses left byte-for-byte unchanged.
- No exchange file is a dedicated, stand-alone record of the WebGL-redesign *debugging* work specifically (it exists only as a subsection inside `exchange-05.md`). **If the student wants a separate, more detailed exchange for that session, the original 2026-12-02 WebGL-redesign conversation transcript would need to be provided** — nothing further from it could be located in this environment to extract additional exact text from.
- The 8 historical commits carrying the real university email remain unresolved and already public; only the student can choose between accepting the exposure as-is or performing a destructive history rewrite (not performed here).
- Native-speaker review of the Kazakh/Russian text, real-device Lighthouse, and Firefox/Edge/Safari testing remain open from T5/T6 and are unaffected by this task.

## 6. Final result classification (T8 update, 2026-12-06)

Written after Task 08's deployment and post-deployment verification, which added 6 rows to `docs/tests.csv` (34 from T6 + 1 from T7 + 6 from T8 = 41 total, 37 PASS). This section reviews, specifically, whether the 4 FAIL rows across the whole project are being presented honestly, now that 2 more exist beyond the 2 this document already discussed above.

- **`docs/tests.csv` itself is unchanged by this classification.** Every `result` value (including all 4 FAILs) is exactly what each test actually produced when it ran; this section groups them for a reader, it does not re-score them.
- **Classification, matching `docs/04_testing.md`'s "Final result classification" and `docs/06_deployment.md`'s summary line exactly:**
  - Application-level defects among the 4 FAIL rows: **0.**
  - Hosting-related limitations: **2** (`T8-AC22`, `T8-NFR06` — InfinityFree's mandatory, non-removable free-tier security check; confirmed independent of this project's own code, which sets 0 cookies of its own and has an unchanged, still-correct no-JS fallback).
  - Historical repository privacy observations: **2** (`T6-NFR06`, `T7-NFR06` — the student's real university email in Git commits predating the GitHub-noreply mitigation; the mitigation is confirmed genuinely in effect for every commit since, but does not remove the address from the 8 commits before it).
  - Requirements coverage: **100%** (34 of 34 AC-##/NFR-## IDs have at least one test row) — this is coverage, not a pass rate, and is not claimed as such anywhere in this document.
- **What this section does not claim:** that every requirement passed (37/41 did, not 41/41); that the 4 FAILs have been reduced to 0 (they have not — they are categorized, not resolved); or that the historical Git-email exposure has been eliminated (it has only been prevented from growing further). Both open items remain exactly as serious as `docs/04_testing.md` and `docs/06_deployment.md` describe them.
