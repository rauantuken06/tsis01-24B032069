# Initial implementation prompt (T4 — Vibe-coded Implementation)

Saved on 2026-12-01 before implementation started. The text between the markers below is the exact prompt given to the AI agent (Claude Code, VS Code extension, model Claude Opus 5.5).

<!-- BEGIN EXACT PROMPT -->
````text
Act as a senior frontend developer and creative UI/UX engineer.

Project: Rauan Tuken — Interactive Developer Portfolio.
Assignment: Software Engineering TSIS #01.
Stage: T4 — Vibe-coded Implementation.

## Context

Before writing code, read:
- AGENTS.md
- README.md
- LICENSES.md
- docs/01_requirements.md
- docs/requirements.csv
- docs/02_content_privacy.md
- docs/03_design.md
- docs/diagrams/

These files are the source of truth for requirements, personal information, architecture and design.

The current requirements baseline is v0.2:
- 10 functional requirements.
- 8 non-functional requirements.
- 10 user stories.
- 23 acceptance criteria.

## Creative direction

Build an original, visually impressive, futuristic interactive developer portfolio.

Visual inspiration:
https://github.com/Naresh-Khatri/3d-portfolio

Use the reference only for its immersive atmosphere and interactive concept. Do not copy its code, assets, branding or layout.

Avoid a generic template-like portfolio.

The website should feel like an interactive digital experience created by a software developer.

Use:
- Deep dark cosmic background.
- Violet and cyan glowing accents.
- Strong typography and visual hierarchy.
- Subtle gradients and depth.
- Lightweight animated particles.
- Smooth, purposeful transitions.
- Original interactive 3D-style mechanical keyboard.
- Engaging project cards.
- Professional experience timeline.

Follow the documented architecture, wireframes and accessible color palette.

## Implementation

Implement the first complete usable version inside src/.

Use semantic HTML5, CSS3 and vanilla JavaScript with native ES modules.

No React, Next.js, Three.js, external runtime dependencies, backend or database.

Implement all nine required sections:
- intro
- education
- subjects
- experience
- activities
- projects
- plans
- contact
- privacy

Use the existing optimized profile photo:
src/assets/profile-photo.webp

The hero should prominently present the student's name, professional identity and profile photo.

Implement the 11-key interactive skill keyboard according to the design document:
- CSS perspective and 3D transforms.
- Real accessible button elements.
- Mouse, touch and keyboard support.
- Visible focus.
- Selected-key state.
- Localized descriptions.
- Flat mobile fallback.
- Visible course content independent of the keyboard.

Implement the canvas particle background with the documented particle limits, visibility handling and motion levels.

Implement all three language versions using the confirmed content inventory.

English is the default language.

Update the HTML lang attribute, title, metadata and accessible labels when switching languages.

Save only the language preference in localStorage, with graceful storage failure handling.

Ensure meaningful English content remains available without JavaScript.

## Mandatory constraints

- Preserve all required data-section and data-testid attributes.
- No horizontal scrolling at 375px.
- Use the documented performance budget.
- Use accessible contrast and focus states.
- Respect prefers-reduced-motion.
- No animation may hide essential content.
- No fabricated personal information.
- No private data, credentials or secrets.
- No insecure HTTP assets.
- No analytics or tracking.
- No paid services.
- All local paths must work when src/ is uploaded to InfinityFree htdocs.

## Evidence preservation

Before implementation, save the exact text of this prompt to:
docs/evidence/initial-prompt.md

After creating the first usable version, preserve an exact snapshot of that version as:
docs/evidence/first-output.zip

The ZIP must contain the first usable website source files, including the local assets, but no credentials, Git history or unrelated files.

Do not overwrite this snapshot during future tasks.

## Documentation

Update README.md and AGENTS.md to describe the actual implementation, repository map, local run instructions, conventions and acceptance criteria.

Do not change the requirements baseline without reporting a conflict first.

Do not fabricate test evidence or supervisor feedback.

## Scope of this task

Generate the first complete usable website version.

Perform only basic smoke checks necessary to establish that it runs.

Full testing, debugging, accessibility auditing and refactoring will be separate tasks.

Do not deploy the website yet.
Do not create Git commits.
Do not modify the existing personal content without a documented reason.

## Final report

Provide:
1. Created and modified files.
2. Implemented features.
3. Architecture summary.
4. Local preview instructions.
5. Actual smoke-check results.
6. Requirements coverage.
7. Known defects and limitations.
8. First-output snapshot location and size.
9. Initial-prompt evidence location.
10. Any differences from the design baseline.
````
<!-- END EXACT PROMPT -->
