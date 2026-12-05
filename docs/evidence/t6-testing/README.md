# T6 — Testing, security and quality: evidence

**Date:** 2026-12-06
**Method:** Automated checks against the production build (`vite preview`, `http://127.0.0.1:4173/`) using headless Chrome (Puppeteer/DevTools Protocol), `curl`, `npm audit`, `git log --all`, the public W3C Nu Html Checker API, and Lighthouse 13.7.0. Full narrative in [../../04_testing.md](../../04_testing.md); machine-readable rows in [../../tests.csv](../../tests.csv).

## Contents

- `results-t6-primary.json` — T6-01 through T6-09 (content completeness, NFR-03 at 768px, external link attributes, real WebGL click interaction, two error-handling scenarios, 0-broken-requests check, localStorage tamper test, keyboard Tab order).
- `results-t6-secondary.json` — exact-content/order checks for experience (AC-09/10), education (AC-17), project cards (AC-11), plans text (AC-20), the corrected touch-interaction test (AC-21), and the 3D-pauses-off-screen/hidden-tab test (AC-25).
- `w3c-validation-en.json` — raw response from `validator.w3.org/nu` for the built `dist/index.html`: `{"messages":[]}` (0 errors, 0 warnings).
- `lighthouse/` — 5 raw Lighthouse JSON reports (3 mobile, 2 desktop; embedded full-page screenshots stripped to reduce file size). `lighthouse-summary.json` is the condensed scores/metrics table also reproduced in `04_testing.md`.
- `screenshots/webgl-3d-active.png` — subjects section with the lazy 3D chunk loaded and interacted with via SwiftShader (software WebGL2); the canvas itself did not composite into this particular screenshot (a known headless-Chrome screenshot-timing quirk, documented previously in this project's QA history) even though the functional test confirmed a real, non-blank rendered canvas and a correct click-to-select interaction — see `04_testing.md` for the pixel-level confirmation.
- `screenshots/blocked-3d-chunk.png` — subjects section with the lazy 3D chunk's network request blocked entirely: the HTML keyboard still works, with no empty canvas area.

## Commands used (no secret values printed)

```bash
npm audit
grep -rn "innerHTML|outerHTML|document.write|eval(|new Function(|insertAdjacentHTML" src/
git log --all -p | grep -iE "password|secret|api[_-]?key|token|private[_-]?key|BEGIN (RSA|PRIVATE|OPENSSH)|ftp://"
git log --all --format="%an <%ae> / %cn <%ce>" | sort -u
curl -s -o /dev/null -w "%{http_code}" -L <each external URL>
curl -s --data-binary @dist/index.html -H "Content-Type: text/html; charset=utf-8" "https://validator.w3.org/nu/?out=json"
npx lighthouse http://127.0.0.1:4173/ --form-factor=mobile|--preset=desktop --throttling-method=simulate --chrome-flags="--headless=new --no-sandbox --disable-gpu"
```

The git-history command found one real finding (a private university email address in every commit's author/committer identity) which is described, but not quoted verbatim, in `04_testing.md` and `tests.csv`, per the instruction not to expose secret/private values in evidence.
