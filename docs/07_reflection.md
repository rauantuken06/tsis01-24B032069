# Reflection (400-600 words)

## From first prompt to launch

I started with a requirements document before writing any code: 10 functional requirements, 8 non-functional requirements, 10 user stories and 26 acceptance criteria, plus a content document listing the only facts I could publish about myself - my education, my internship, my projects and my skills. This planning step mattered later, because every later version kept the same requirement numbers, even after the design changed twice.

The site began as a simple static prototype with a plain HTML skill keyboard. Later, I redesigned it into a 3D skill keyboard rendered with Three.js and WebGL, with lighting, keycap icons and a free camera. I kept the original HTML keyboard underneath the 3D scene as the real source of truth, so keyboard and screen-reader users, and anyone without WebGL, still get a complete keyboard. I chose Three.js with procedurally built geometry instead of a ready-made 3D model or a UI framework, since a framework would have broken my own rule of using only vanilla JavaScript and Three.js.

I used Claude Code through most of this project, working locally through its command-line tool and VS Code extension, not a hosted "vibe-coding" platform. The AI helped me plan tasks, write and refactor code, and run tests, but I made the decisions that mattered: approving the WebGL redesign, keeping my Git history as-is, and fixing two mistakes about my own work - my Soup Multi-LoRA project's real metrics and the real length of my ItDevGroup internship, both corrected after checking my own sources.

Deployment brought a problem I did not expect. My first ZIP upload to InfinityFree extracted `index.html` correctly but failed on everything inside the `assets` folder, because the Windows tool I used to build the archive wrote backslashes instead of forward slashes in the file paths, and ZIP archives require forward slashes. Once I understood this, I rebuilt the archive with a script that forces the correct format, and the second upload worked.

## What I verified

Testing took real effort. I ran Lighthouse, accessibility checks and a full browser-based regression suite against my production build, and found a genuine performance bug: an extra WebGL "test" context created only to check GPU support was slowing down my mobile Lighthouse score. Removing it raised the score noticeably. A security review also found my real university email in my Git history. I chose not to rewrite that history, since doing so would be destructive and change every existing commit, so this stays an open finding rather than something I hid or quietly fixed. After deployment, I re-ran the same checks against the live URL and confirmed the site worked the same way in production.

## Remaining limitations

My final results are 37 passing out of 41 tests, with 0 application-level defects among the 4 that fail. Two are hosting-related limitations, not bugs in my own code: InfinityFree's mandatory security check sets a cookie and can briefly block visitors with JavaScript disabled, against my own "no cookies" and no-JavaScript goals. The other two are historical repository privacy observations: my Git history still carries my real university email in every commit made before I switched to a no-reply address - fixed going forward, not erased from the past. My Lighthouse scores are simulated, not from a real phone, and my Kazakh and Russian text has no native-speaker review yet.

> **Note (added 2026-12-06, after this reflection was written, not part of the 400-600 word reflection itself):** the 37/41 figures above describe the pre-T9 testing stage (T6-T8). After this reflection was finalized, a second-person manual tester found two genuine mobile usability defects (3D keyboard viewport fit, header alignment); both were fixed and verified the same day, and the fix has since been redeployed to the live site and personally confirmed working by the student. The current project-wide totals are 45 test records, 39 successful, 2 application-level defects (found and fixed), 2 hosting-related limitations, and 2 historical privacy observations - see `docs/04_testing.md`, "T9 - post-deployment usability fixes". This reflection's own text is left exactly as written, as the student's dated statement; only this note was added afterward.

## Next improvement

The biggest lesson was that a working local build is not the same as a working deployed site, and build tools can introduce issues unrelated to my own code. Given more time, I would like a real-device Lighthouse test, a native-speaker check of my Kazakh and Russian text, and hosting without a mandatory JavaScript gate.

---

*Note for the student (not part of the 400-600 word reflection above): this draft is built only from facts already recorded in this project's own requirements, test, review and deployment documents - it does not add feelings, personal comparisons to other courses, or opinions I was not given. Please read it over and adjust the tone, add anything personal you want to say, and confirm every claim still matches your own memory of the work before this is submitted.*
