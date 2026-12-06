# Sources and licenses

**Status:** Draft, updated 2026-12-06 (Task 08: editable source moved from `src/` to `app/`; `src/` is now the committed production build output, so every asset path below refers to the dev-source location in `app/`; Telegram contact icon and Soup Multi-LoRA architecture diagram added; responsive profile photo added 2026-12-05). Updated when an asset is added, changed or removed.

## Copyright notice

Copyright © 2026 Rauan Tuken. All Rights Reserved.

The original website code (HTML, CSS, JavaScript) and the personal content (texts in Kazakh, Russian and English, and the profile photo) in this repository are not licensed for reuse, copying or modification without written permission from the owner. Public visibility of the repository is not a licence.

This notice does not change the licence of any third-party material. Third-party material keeps its own licence and terms.

## Asset inventory

| Item | Source | Owner | License |
| --- | --- | --- | --- |
| Profile photo (intro section), two responsive sizes: `app/assets/profile-photo-480.webp` (480 × 600 px, 30,486 bytes) and `app/assets/profile-photo-720.webp` (720 × 900 px, 48,352 bytes); metadata removed from both | Student's own original photo | Rauan Tuken (copyright owner) | All Rights Reserved. The owner permits its publication on this public website (permission given 2026-12-01). Not licensed for reuse by others. |
| Website text in Kazakh, Russian and English | Written for this project from the student's confirmed facts; drafts prepared with an AI assistant (Claude), see `ai/` | Rauan Tuken | All Rights Reserved. |
| Website source code (HTML, CSS, JavaScript): `app/index.html`, `app/css/styles.css`, `app/js/*.js`, `app/js/keyboard3d/*.js`, `vite.config.js`, `package.json` | Original code written for this project with an AI assistant (T4, 2026-12-01; WebGL redesign 2026-12-02), see `ai/` and `docs/evidence/` | Rauan Tuken | All Rights Reserved. |
| Original keycap symbols: `app/assets/icons/cpp.svg`, `java.svg`, `postgresql.svg`, `drf.svg`, `wireshark.svg`, `metasploit.svg`, `sguil.svg` | Drawn for this project (2026-12-02). They deliberately do not imitate the official logos (no C++ hexagon, no Java cup, no PostgreSQL elephant, no Wireshark fin, no Metasploit mark). The names C++, Java, PostgreSQL, Django REST Framework, Wireshark, Metasploit and Sguil belong to their owners. | Rauan Tuken | All Rights Reserved. |
| Project preview: `app/assets/projects/training-run-monitor.webp`, WebP, 960 × 286 px, 10,588 bytes | Crop of `docs/qa/screenshots/dark/1280-run-01-normal.jpg` from the student's own public repository `rauantuken06/Training-Run-Monitor` (commit author `rauantuken06`); shows only synthetic training-run data; no EXIF | Rauan Tuken | All Rights Reserved. Publication permitted by the student (2026-12-02). |
| Favicon: `app/assets/favicon.svg`, SVG, 551 bytes | Original "RT" keycap icon drawn for this project (T4) | Rauan Tuken | All Rights Reserved. |
| Inline SVG icons in `app/index.html` (arrow, graduation cap, school building, basketball, dumbbell, gamepad, shield) | Simple original line icons drawn for this project (T4); no icon library or logo is used | Rauan Tuken | All Rights Reserved. |
| Inline SVG architecture diagram in `app/index.html` (Soup Multi-LoRA project card: one shared base model, three adapter boxes) | Original diagram drawn for this project (2026-12-06) from the architecture described in `rauantuken06/soup-multi-lora`; no icon library, screenshot or third-party image is used | Rauan Tuken | All Rights Reserved. |
| Inline SVG paper-plane icon on the Telegram contact button in `app/index.html` | Simple original line icon drawn for this project (2026-12-06); not the official Telegram logo, no icon library is used | Rauan Tuken | All Rights Reserved. |
| Repository structure and documentation templates | TSIS #01 course template | Course instructors | Used for coursework. No license is stated in the template; not covered by the copyright notice above. |
| Fonts (body text) | System fonts of the visitor's device | Operating system vendors | Body text uses system fonts; the only font file is the self-hosted Geologica display font (see Third-party assets). |

The original source photo was replaced by the two optimised WebP files above and is not part of the repository. The previous single-size `profile-photo.webp` is no longer used by the website and has been removed.

## Third-party assets

All third-party files are stored in the repository or bundled at build time and served from the website's own origin. Nothing is loaded from a CDN at runtime (NFR-06).

### Libraries

| Package | Version (exact) | Use | License | Shipped to visitors |
| --- | --- | --- | --- | --- |
| `three` (Three.js) | 0.187.0 | WebGL rendering of the 3D skill keyboard (lazy chunk) | MIT, Copyright © 2010–2026 three.js authors | Yes, bundled into `src/assets/keyboard3d-*.js` (production output). The minifier removes licence comments, so the MIT licence text is shipped at `licenses/three.js-LICENSE.txt` (site root; dev source `app/public/licenses/`). |
| `vite` | 8.4.1 | Development server and production build | MIT | No (build tool only) |

Transitive build-only dependencies of Vite are listed with their versions in `package-lock.json`; none of them is shipped to visitors. `npm audit` reported 0 vulnerabilities on 2026-12-02.

### Font

| File | Source | License | Notes |
| --- | --- | --- | --- |
| `app/assets/fonts/geologica-var.woff2` (33,260 bytes) | Geologica, `ofl/geologica` in the official `google/fonts` repository; Copyright 2020 The Geologisk Project Authors | SIL Open Font License 1.1 | Subset made for this site with fontTools 4.61.1: Latin, Russian and Kazakh letters and punctuation; axes fixed to `slnt=0`, `CRSV=0`, `SHRP=100`, weight range 300–800. Font name unchanged (no Reserved Font Name is declared). The licence text is shipped at `licenses/Geologica-OFL.txt` (site root; dev source `app/public/licenses/`). |

### Technology logos on keycaps

Only four logos are used, each after its terms were checked (2026-12-02). Logos are shown only to name a technology the student studied or used; they do not suggest endorsement. Credits and the required Android attribution are shown in the website footer.

| File | Source | Licence / terms found | How it is used |
| --- | --- | --- | --- |
| `app/assets/icons/angular.svg` | Simple Icons 16.39.0 (`angular`) | Angular logo: CC BY 4.0 (angular.dev press kit, which also allows adapting the colours) | Single colour `#C3002F`; attribution "Angular logo by Google, CC BY 4.0 (adapted to one colour)" in the footer |
| `app/assets/icons/android.svg` | Simple Icons 16.39.0 (`android`) | Android robot: may be reproduced or modified with the Creative Commons 3.0 Attribution line (Android brand guidelines) | Colour `#34A853` from the brand page; exact attribution sentence in the footer (English in all languages) |
| `app/assets/icons/react.svg` | Simple Icons 16.39.0 (`react`), source: `facebook/create-react-app` | The source repository is MIT-licensed (Copyright Facebook, Inc.); no separate logo policy was found | Single colour `#087EA4`; footer note that the logo only names the technology and belongs to its owner |
| `app/assets/icons/django.svg` | Simple Icons 16.39.0 (`django`) | Django Software Foundation trademark licence: the logo may be used "as an identifier" on a list of tools without implying endorsement, in the official colours and proportions | Official colour `#092E20`, unchanged proportions. The terms ask for a hyperlink to djangoproject.com "wherever technically possible"; a link inside a WebGL texture is not possible, and no link was added elsewhere (open point) |

Logos **not** used, and why: PostgreSQL (its trademark policy says the logo should not be presented with other logos), Java (Oracle reserves its logos; the trademark page could not be read), C++ (the Standard C++ Foundation terms page could not be read), Wireshark, Metasploit and Django REST Framework (no logo terms found), Sguil (no logo exists). These keys use the original symbols listed above.

Simple Icons is published under CC0 1.0 as a collection, but its disclaimer says that individual logos keep their owners' licences and trademark rights; the per-logo terms above are therefore the ones that apply.

Names such as GitHub, Telegram, Vercel, OLX, KBTU, ItDevGroup, Soup, Metro Exodus, Red Dead Redemption 2, Cyberpunk 2077, C++, Java, PostgreSQL, Angular, React, Django, Django REST Framework, Metasploit, Wireshark and Sguil appear as plain text to describe facts. They belong to their owners. Apart from the four keycap logos listed above, no logos or official artwork are used.

External links (GitHub profile, Telegram profile, project repositories, Training-Run-Monitor demo on Vercel) point to other websites. Their content is not copied into this repository. The linked project repositories have their own licence terms, which this file does not change.

## Licensing policy

1. Use only assets that the student owns, or assets with a clear free license (for example CC0, CC BY, MIT or SIL OFL). Pin library versions exactly and keep the lockfile.
2. Add every new asset to the table above **before** it is used, with source, owner and license. Keep any third-party licence unchanged.
3. Keep a copy of the asset in the repository. Do not hotlink files from other websites.
4. All asset URLs must be relative or use HTTPS.
5. Do not use game art or photos of other people. Technology logos only after their licence or trademark terms are checked and recorded in this file, with the required attribution. Screenshots only of the student's own projects, after ownership and content are checked.
6. Profile photo rules:
   - remove all metadata (EXIF, GPS location, device, date) before adding the file;
   - export in a web format (WebP or JPEG) at no more than 2× its display size;
   - aim for a file size of 150 KB or less;
   - give it meaningful `alt` text in all three languages (see `docs/02_content_privacy.md`).
7. AI-assisted text is checked by the student against the content inventory before publication.
