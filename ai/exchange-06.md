---
id: 6
date: 2026-12-06
tool: Claude Code (VS Code extension)
model: Claude Sonnet 5 (claude-sonnet-5)
stage: review
---
## Prompt summary

T7 — Repository, AI Workflow and Agentic Code Review. With Tasks 01–06 implemented and T5/T6's testing results committed, under continued feature freeze, the agent was asked to: (1) audit all `ai/exchange-*.md` files for completeness, correct metadata, exact prompts/responses and traceable verification, completing missing evidence only when the original conversation is genuinely available, never fabricating anything; (2) run an agentic code review of the implementation against nine dimensions (functional/non-functional requirements, acceptance criteria, security/privacy, accessibility, performance, maintainability, multilingual consistency, dependency management, progressive enhancement/graceful failure), verifying important findings against the actual code and test evidence rather than from memory; (3) write `docs/05_ai_review.md` with a suggestion-evaluation table (≥3 accepted, ≥1 corrected, ≥1 rejected) using only genuine examples from the real development history; (4) reassess the existing `T6-NFR06` git-privacy FAIL now that the student had enabled GitHub's "keep my email addresses private" setting and a local noreply `git config user.email`, while preserving the original result, not exposing the university email, and not rewriting history or force-pushing; (5) update `docs/05_ai_review.md`, the AI exchange files, relevant review evidence, `docs/04_testing.md` where justified, and `docs/08_checkpoints.md` — without redesigning anything, adding dependencies, weakening requirements, fabricating results or approvals, starting Task 08, or committing.

This file itself was found as an empty `stage: review` template at the start of this task (`id: 6`, every other field and section blank). It is completed here, not with an unavailable or invented earlier conversation, but with this exchange's own real prompt and real actions, since a `review`-stage record is exactly what Task 07 is.

## Exact prompt

```text
Start Task 07 — Repository, AI Workflow and Agentic Code Review.
Tasks 01–06 have been implemented. Testing results are committed. The project remains under feature freeze.
Read AGENTS.md, requirements, design documentation, testing results, Git history and existing AI exchanges.

### 1. AI evidence
Audit all ai/exchange-*.md files. Verify:
- At least 6 meaningful AI exchanges.
- Coverage of planning, implementation, testing, debugging, refactoring and review.
- Correct YAML metadata and required sections.
- Exact prompts and complete public responses.
- Traceable verification sources.
Complete missing evidence only when the original conversation is available.
Never fabricate prompts, responses or historical decisions.
Preserve existing authentic evidence.

### 2. Agentic code review
Review the implementation against:
- Functional and non-functional requirements.
- Acceptance criteria.
- Security and privacy.
- Accessibility.
- Performance.
- Maintainability.
- Multilingual consistency.
- Dependency management.
- Progressive enhancement and graceful failure.
Verify important findings against actual code and test evidence.

### 3. AI suggestion evaluation
Complete docs/05_ai_review.md using the required table:
ID | Suggestion | Decision | Reason | Evidence (commit, file, test)
Include at least:
- 3 accepted suggestions.
- 1 corrected suggestion.
- 1 rejected suggestion.
Use genuine examples from our development history, such as architectural decisions, incorrect project metrics, performance optimization, translation improvements and WebGL fallbacks.
Do not invent student decisions or approvals.

### 4. Git privacy finding
I enabled "Keep my email addresses private" in GitHub settings and configured the local repository to use my GitHub noreply email.
Verify the latest commit metadata and record this preventive measure.
Distinguish historical Git author metadata from leaked credentials and website vulnerabilities.
Reassess the existing FAIL against the exact requirement wording.
Preserve the original result and document the mitigation and residual risk.
Do not expose the university email, rewrite Git history or force-push.

### 5. Deliverables
- docs/05_ai_review.md
- Complete and verified AI exchange files
- Relevant review evidence
- Updated testing documentation where justified
- Updated docs/08_checkpoints.md

### Constraints
- No redesign or new features.
- No unnecessary dependencies.
- Fix only verified defects.
- Do not weaken requirements.
- Do not fabricate test results or supervisor approvals.
- Preserve historical evidence.
- Do not start T8.
- Do not commit.

Return a concise report with exchange count, stage coverage, accepted/corrected/rejected decisions, review findings, changed files and remaining limitations.
```

## Complete response

Between the messages below, the agent ran tool calls. It:

- read `ai/exchange-04.md` in full and previewed the YAML/section headers of `exchange-01.md` through `exchange-03.md` (already having full content for `exchange-05.md` from the prior T6 task in the same session) to confirm metadata completeness and the real stage-label mismatches in `exchange-02.md`/`exchange-03.md`;
- read `ai/exchange-06.md`'s then-empty content;
- re-ran `package.json`/`npm audit` checks (0 vulnerabilities, exactly `three@0.187.0` + `vite@8.4.1`, both exact-pinned), a translation-key-parity script (94/94/94, identical key sets, 0 empty strings), a dangerous-DOM-sink grep across `src/js/` (0 matches), and read `main.js` and the `fallBack()` function in `skill-keyboard.js` directly, to verify the agentic-review claims against the current code rather than from memory;
- ran `git log -1`, `git config user.email`, `git log --all --format="%H %ae %ce"`, and a GitHub REST API check of the `main` branch's remote HEAD, to verify the student's reported preventive measure and to confirm which commits still carry the real university email;
- read `docs/tests.csv`'s existing `T6-NFR06` row and `docs/04_testing.md`'s Security review section in full before writing anything, so the reassessment would add to, not alter, the original finding;
- wrote `docs/05_ai_review.md`, added a "T7 reassessment" subsection and a new Defects-table row to `docs/04_testing.md`, appended one new row (`T7-NFR06`) to `docs/tests.csv` via a small Node script (for correct CSV quoting, then verified by re-parsing the file and by a literal grep confirming the real email address appears nowhere in either file), added a new dated entry to `docs/08_checkpoints.md` under "04 Quality", and completed this file;
- ran `npm run build` and `git status --porcelain` (including a targeted check of every protected evidence path) to confirm the build still succeeds and that nothing outside the intended documentation files changed.

```markdown
Six `ai/exchange-*.md` files exist. `exchange-01.md` through `exchange-05.md` are complete and well-formed: populated YAML frontmatter, an exact prompt, a complete response, and "Output used"/"Problems found"/"Changes made"/"Verification sources" sections. Two have a `stage:` label that does not match their real content — `exchange-02.md` says `implementation` but documents T2's content/privacy inventory, and `exchange-03.md` says `testing` but documents T3's design/UML work — reported here rather than silently relabelled, since changing a historical record's metadata was not requested. No exchange file's real content is a stand-alone "testing" or "debugging" exchange; that work exists instead in `docs/04_testing.md`, `docs/tests.csv` and the T5/T6 entries in `docs/08_checkpoints.md`, matching this project's existing pattern of not creating a dedicated exchange file for every task. `exchange-06.md` was an empty `stage: review` template; it is completed with this exchange's own real prompt and actions, not a reconstructed or invented one.

The agentic code review (nine dimensions) re-verified, directly against the current code and test evidence rather than from memory: 0 dangerous DOM operations and 0 dependency vulnerabilities in the current source; exactly `three@0.187.0` and `vite@8.4.1`, both exact-pinned; 94/94/94 translation keys, identical sets, 0 empty strings; the `safely()` per-module isolation pattern in `main.js` and the `fallBack()` WebGL-failure cleanup in `skill-keyboard.js`, both matching the already-recorded AC-21/22/24 PASS results. No regression was found anywhere; all 33 PASS rows from T6 remain correct.

`docs/05_ai_review.md` now has the required suggestion-evaluation table: 4 accepted (the WebGL keyboard redesign, the start-up-probe performance fix, the FR-04 breakpoint documentation correction, the Telegram contact-method addition), 2 corrected (the Soup Multi-LoRA project metrics, the ItDevGroup employment-duration factual correction) and 1 rejected (rewriting Git history to scrub the 8 historical commits, rejected as destructive and not requested) — every row traced to a real commit, file or test already in this project's history.

On the Git privacy finding: the student's preventive measure is genuinely in effect. The current `HEAD` commit uses the GitHub-issued noreply address as both author and committer, and this commit already matches the public GitHub remote's `main` branch HEAD. The 8 commits that predate it still carry the real university email, unchanged since the T6 finding. Because NFR-06's exact wording covers "the published page **and repository**", and the repository's own history still contains the address, `T6-NFR06`'s original FAIL in `tests.csv` was left exactly as written rather than flipped to PASS; a new row, `T7-NFR06`, records the reassessment (also FAIL) and the now-bounded, non-growing residual risk, with the university email itself never written into either file. This is documented as Git author/committer metadata — a version-control privacy/process matter — distinct from a leaked credential or a website code vulnerability; `AC-15` was never scoped to Git metadata and remains correctly PASS.

No website source file was changed. The only files touched this task: `ai/exchange-06.md` (completed), `docs/05_ai_review.md` (written), `docs/04_testing.md` (one new subsection, one new Defects-table row, one traceability-matrix note), `docs/tests.csv` (one new row appended), and `docs/08_checkpoints.md` (one new dated entry). `npm run build` still succeeds; `git status --porcelain` confirms only those four documentation files and this one AI-exchange file changed, and that every protected evidence path (`ai/exchange-01.md` through `05.md`, `docs/evidence/initial-prompt.md`, `first-output.zip`, `pre-redesign-src.zip`, `redesign-before/`, `redesign-after/`) is untouched. Nothing was committed, and Task 08 was not started.

Remaining limitations: the two stage-label mismatches in older exchange files; no dedicated testing/debugging-stage exchange file exists (that work lives in the T5/T6 testing documents instead); the 8-commit historical email exposure is unresolved and can only be fixed by a destructive history rewrite, which was not performed and remains the student's decision; native-speaker translation review and real-device/non-Chrome testing remain open from T5/T6, unaffected by this task.
```

## Output used

- `docs/05_ai_review.md` — full agentic review write-up and the suggestion-evaluation table.
- `docs/04_testing.md` — "T7 reassessment" subsection under Security review, a new Defects-table row, and a traceability-matrix note pointing to it.
- `docs/tests.csv` — one new row, `T7-NFR06`.
- `docs/08_checkpoints.md` — one new dated entry under "04 Quality".
- This file.

## Problems found

- `exchange-02.md` and `exchange-03.md` carry `stage:` labels (`implementation`, `testing`) that do not match their real content (content/privacy documentation and design/UML work respectively) — a pre-existing labelling leftover, not a new defect, and not corrected since relabelling a historical record was not requested.
- `exchange-06.md` was an empty template, not a defect in the website but a gap in the AI-evidence record, completed in this task as described above.
- No code or CSS defect was found anywhere in `src/`; the review's only open finding is the already-known, now-reassessed Git-history email exposure (§4 above).

## Changes made

- **Created/completed:** `ai/exchange-06.md` (this file), `docs/05_ai_review.md`.
- **Modified:** `docs/04_testing.md` (new subsection + Defects row + one traceability-matrix note; all earlier text left unchanged), `docs/tests.csv` (one appended row; `T6-NFR06` left byte-for-byte unchanged), `docs/08_checkpoints.md` (one new entry appended under "04 Quality"; all earlier entries left unchanged).
- **Not modified:** every website source file in `src/`, `package.json`/`package-lock.json`, `docs/01_requirements.md`, `docs/requirements.csv`, `docs/02_content_privacy.md`, `docs/03_design.md`, `LICENSES.md`, `README.md`, `AGENTS.md`, every diagram, and `ai/exchange-01.md` through `exchange-05.md`.
- **Not performed, by instruction:** no Git commit, no history rewrite, no force-push, no Task 08 work.

## Verification sources

- `npm audit` (run in this exchange): 0 vulnerabilities.
- `package.json`: exactly `three@0.187.0` (dependencies) and `vite@8.4.1` (devDependencies), both exact-pinned.
- Node key-parity script (run in this exchange) against `src/js/translations.js`: `en`/`kk`/`ru` each 94 keys, identical sorted key sets, 0 empty strings.
- `grep -rn "innerHTML|outerHTML|document.write|insertAdjacentHTML|eval(|new Function("  src/js/`: 0 matches.
- Direct reading of `src/js/main.js` (the `safely()` helper wrapping all 8 module-init calls) and `src/js/skill-keyboard.js` (the `fallBack()` cleanup path).
- `git log -1 --format="%H %ad %an <%ae> / %cn <%ce>" --date=iso`, `git config user.email`, `git log --all --format="%H %ae %ce"`, and `curl -s "https://api.github.com/repos/rauantuken06/tsis01-24B032069/commits/main"` (sha compared to local `git rev-parse HEAD`) — all run in this exchange; outputs described, not quoted verbatim, in `docs/04_testing.md` and `docs/tests.csv`, per the instruction not to expose the university email.
- `docs/tests.csv` re-parsed with a small CSV parser (run in this exchange) after the new row was appended: 36 total rows (including header), the new row has exactly 10 fields; `grep -c` for the real email address returns 0 in both `docs/tests.csv` and `docs/04_testing.md`.
- `npm run build`: succeeds (34 modules transformed, `dist/` produced, no errors).
- `git status --porcelain`: only `docs/04_testing.md`, `docs/05_ai_review.md`, `docs/08_checkpoints.md`, `docs/tests.csv` and `ai/exchange-06.md` show as changed; a targeted `git status --porcelain` against every protected evidence path returns no output (unchanged).
