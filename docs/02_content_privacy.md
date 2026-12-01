# Content, privacy and ethics

**Project:** Rauan Tuken — Developer Portfolio
**Stage:** TSIS #01, T2 (Content, Privacy and Ethics)
**Status:** Draft v0.3 (T2 student decisions and T3 skill keyboard text applied, 2026-12-01), prepared for supervisor review. Not approved. Kazakh and Russian translations are drafts and have not been reviewed by a native speaker.
**Date prepared:** 2026-12-01
**Related:** [01_requirements.md](01_requirements.md), [requirements.csv](requirements.csv), [LICENSES.md](../LICENSES.md)

This document is the single source list for website content. AC-10, AC-18 and AC-20 in the requirements compare the website text with this inventory. Text that is not listed here must not appear on the website.

## Content inventory (kk, ru, en)

### Editorial rules

- **Default language:** English (confirmed by the student in T3). English text is written in the HTML; Kazakh and Russian are applied by the language switcher.
- **Name:** "Rauan Tuken" is written in Latin letters in all three languages. AC-04 requires the page title to contain "Rauan Tuken", and the Cyrillic spelling has not been confirmed.
- **Job titles** are kept in English in all languages ("Backend Developer Intern", "Full-Stack and Android Developer"). They are the titles provided by the student, and this avoids gendered Russian forms.
- **Russian and Kazakh personal text** uses first-person present tense ("Изучаю…", "оқимын") so that no grammatical gender is assumed.
- **Technical terms and names** stay unchanged: backend, full-stack, C++, Java, PostgreSQL, Angular, React, Django, Django REST Framework, Metasploit, Wireshark, Sguil, LLM, GitHub, OLX.
- **Project and game names** stay unchanged: Alyp-Satu, ai-word-helper, Training-Run-Monitor, Metro Exodus, Red Dead Redemption 2, Cyberpunk 2077.
- **No extra claims:** no exact dates, duties, results, grades or certificates are added beyond the confirmed facts.

### Page metadata

| Key | kk | ru | en |
|---|---|---|---|
| `html lang` | `kk` | `ru` | `en` |
| Page title | Rauan Tuken — әзірлеуші портфолиосы | Rauan Tuken — портфолио разработчика | Rauan Tuken — Developer Portfolio |
| Meta description | Rauan Tuken портфолиосы: ҚБТУ-дағы «Ақпараттық жүйелер» мамандығы, backend және full-stack әзірлеу тәжірибесі, жобалар мен жоспарлар. | Портфолио Rauan Tuken: учёба по направлению «Информационные системы» в КБТУ, опыт backend- и full-stack-разработки, проекты и планы. | Portfolio of Rauan Tuken: Information Systems studies at KBTU, backend and full-stack development experience, projects and plans. |

### Navigation labels and section headings

| `data-section` | Nav label kk | Nav label ru | Nav label en | Section heading kk | Section heading ru | Section heading en |
|---|---|---|---|---|---|---|
| `intro` | Мен туралы | Обо мне | About | Rauan Tuken | Rauan Tuken | Rauan Tuken |
| `education` | Білім | Образование | Education | Білім | Образование | Education |
| `subjects` | Пәндер | Предметы | Subjects | Таңдаулы оқу портфолиосы | Избранное учебное портфолио | Selected learning portfolio |
| `experience` | Тәжірибе | Опыт | Experience | Жұмыс тәжірибесі | Опыт работы | Work experience |
| `activities` | Қызығушылықтар | Интересы | Interests | Қызығушылықтар | Интересы | Interests |
| `projects` | Жобалар | Проекты | Projects | Жобалар | Проекты | Projects |
| `plans` | Жоспарлар | Планы | Plans | Мансаптық жоспарлар | Карьерные планы | Career plans |
| `contact` | Байланыс | Контакты | Contact | Байланыс | Контакты | Contact |
| `privacy` | Құпиялылық | Конфиденциальность | Privacy | Құпиялылық туралы мәлімдеме | Заявление о конфиденциальности | Privacy statement |

### Buttons, labels and accessibility text

Language buttons show the language name in that language, so the visible text does not change when the page language changes. Only the `aria-label` is translated.

| Key | kk | ru | en |
|---|---|---|---|
| Button `lang-kk` (visible text) | ҚАЗ | ҚАЗ | ҚАЗ |
| Button `lang-ru` (visible text) | РУС | РУС | РУС |
| Button `lang-en` (visible text) | ENG | ENG | ENG |
| `aria-label` of language group | Тілді таңдау | Выбор языка | Choose language |
| `aria-label` of `lang-kk` | Қазақ тілі | Казахский язык | Kazakh |
| `aria-label` of `lang-ru` | Орыс тілі | Русский язык | Russian |
| `aria-label` of `lang-en` | Ағылшын тілі | Английский язык | English |
| Menu button (closed) | Мәзір | Меню | Menu |
| Menu button (open) | Мәзірді жабу | Закрыть меню | Close menu |
| Skip link | Негізгі мазмұнға өту | Перейти к содержанию | Skip to main content |
| GitHub profile link | GitHub профилін ашу | Открыть профиль GitHub | View GitHub profile |
| Repository link | Репозиторийді ашу | Открыть репозиторий | View repository |
| New-tab hint (screen readers) | (жаңа қойындыда ашылады) | (откроется в новой вкладке) | (opens in a new tab) |
| Demo link | Демо нұсқасын ашу | Открыть демо | Open live demo |
| Status: in development | Әзірлену үстінде | В разработке | In development |
| Status: completed | Аяқталған | Завершён | Completed |
| Period: current | Қазір | Сейчас | Current |
| Footer | © 2026 Rauan Tuken. Жеке статикалық сайт. | © 2026 Rauan Tuken. Личный статический сайт. | © 2026 Rauan Tuken. Personal static website. |

### Section `intro`

| Item | kk | ru | en |
|---|---|---|---|
| Name | Rauan Tuken | Rauan Tuken | Rauan Tuken |
| Role line 1 | ҚБТУ-да «Ақпараттық жүйелер» мамандығы бойынша оқимын. | Изучаю информационные системы в КБТУ. | Information Systems student at KBTU. |
| Role line 2 | Қазір Soup компаниясында (Астана) Backend Developer Intern ретінде тағылымдамадан өтіп жүрмін. | Сейчас прохожу стажировку в компании Soup (Астана) как Backend Developer Intern. | Currently a Backend Developer Intern at Soup, Astana. |
| Short intro | Мені backend және full-stack әзірлеу қызықтырады. Бұл бетте менің білімім, тәжірибем және жобаларым туралы ақпарат бар. | Меня интересует backend- и full-stack-разработка. На этой странице — моё образование, опыт и проекты. | I am interested in backend and full-stack development. On this page you can find my education, experience and projects. |
| Photo `alt` | Rauan Tuken портреті | Портрет Rauan Tuken | Portrait photo of Rauan Tuken |
| Link | GitHub профилін ашу → `https://github.com/rauantuken06` | Открыть профиль GitHub → same URL | View GitHub profile → same URL |

The `alt` text was checked against `src/assets/profile-photo.webp` (a head-and-shoulders portrait on a plain background) and matches it.

### Section `education`

| Item | kk | ru | en |
|---|---|---|---|
| Entry 1 — institution | Қазақстан-Британ техникалық университеті (ҚБТУ) | Казахстанско-Британский технический университет (КБТУ) | Kazakh-British Technical University (KBTU) |
| Entry 1 — major | Мамандығы: Ақпараттық жүйелер | Направление: Информационные системы | Major: Information Systems |
| Entry 2 — institution | Ғабит Мүсірепов атындағы №86 гимназия | Гимназия №86 имени Габита Мусрепова | School-Gymnasium No. 86 named after Gabit Musurepov |

The Russian name is confirmed by the student. The Kazakh name is a draft translation that follows the Russian name. The English name is the one the student provided earlier.

No years, grades, GPA or degree level are shown, because they were not confirmed for publication.

### Section `subjects`

| Item | kk | ru | en |
|---|---|---|---|
| Intro text | ҚБТУ-дағы «Ақпараттық жүйелер» бағдарламасының таңдаулы курстары. | Избранные курсы моей программы «Информационные системы» в КБТУ. | Selected courses from my Information Systems programme at KBTU. |
| 1 | Алгоритмдер және деректер құрылымдары (C++) | Алгоритмы и структуры данных (C++) | Algorithms and Data Structures (C++) |
| 2 | Объектіге бағытталған бағдарламалау (Java) | Объектно-ориентированное программирование (Java) | Object-Oriented Programming (Java) |
| 3 | Компьютер архитектурасы | Архитектура компьютера | Computer Architecture |
| 4 | Компьютерлік желілер | Компьютерные сети | Computer Networks |
| 5 | Дерекқор жүйелері (PostgreSQL) | Системы баз данных (PostgreSQL) | Database Systems (PostgreSQL) |
| 6 | Веб-әзірлеу (Angular, React, Django, Django REST Framework) | Веб-разработка (Angular, React, Django, Django REST Framework) | Web Development (Angular, React, Django, Django REST Framework) |
| 7 | Бағдарламалық инженерия | Программная инженерия | Software Engineering |
| 8 | Киберқауіпсіздік негіздері (Metasploit, Wireshark және Sguil құралдары туралы базалық білім) | Основы кибербезопасности (базовые знания Metasploit, Wireshark и Sguil) | Cybersecurity Fundamentals (basic knowledge of Metasploit, Wireshark and Sguil) |

All eight are KBTU courses (confirmed by the student). Not all of them are completed. The website must not say that the courses are completed, and must not use words such as "expert", "certified" or "completed" for them.

#### Skill keyboard (FR-06, AC-21, AC-22)

The skill keyboard is an interactive view inside the `subjects` section (see `03_design.md`). The course list above stays visible. Key labels are technology names and are **not translated**. Each description says only where the technology was studied or used. No skill levels, ratings or percentages are shown.

**Keyboard labels**

| Key | kk | ru | en |
|---|---|---|---|
| Keyboard `aria-label` / heading | Дағдылар пернетақтасы | Клавиатура навыков | Skill keyboard |
| Panel hint (before a key is selected) | Толығырақ оқу үшін пернені таңдаңыз. | Выберите клавишу, чтобы узнать подробнее. | Select a key to read more. |
| Keyboard instructions (screen readers) | Пернелер арасында жылжу үшін көрсеткі пернелерін, таңдау үшін Enter немесе Space пернесін пайдаланыңыз. | Используйте клавиши со стрелками для перехода между клавишами, Enter или Space — для выбора. | Use the arrow keys to move between keys and Enter or Space to select. |
| Group: programming languages | Бағдарламалау тілдері | Языки программирования | Programming languages |
| Group: data | Деректер | Данные | Data |
| Group: web | Веб | Веб | Web |
| Group: mobile | Мобильді әзірлеу | Мобильная разработка | Mobile |
| Group: security basics | Қауіпсіздік негіздері | Основы безопасности | Security basics |

**Key descriptions (11 keys)**

| Key label | Group | Source | kk | ru | en |
|---|---|---|---|---|---|
| C++ | Programming languages | `subjects` 1 | ҚБТУ-дағы «Алгоритмдер және деректер құрылымдары» курсында қолданылды. | Использовался в курсе «Алгоритмы и структуры данных» в КБТУ. | Used in the Algorithms and Data Structures course at KBTU. |
| Java | Programming languages | `subjects` 2 | ҚБТУ-дағы «Объектіге бағытталған бағдарламалау» курсында қолданылды. | Использовался в курсе «Объектно-ориентированное программирование» в КБТУ. | Used in the Object-Oriented Programming course at KBTU. |
| PostgreSQL | Data | `subjects` 5 | ҚБТУ-дағы «Дерекқор жүйелері» курсында оқытылды. | Изучался в курсе «Системы баз данных» в КБТУ. | Studied in the Database Systems course at KBTU. |
| Angular | Web | `subjects` 6 | ҚБТУ-дағы «Веб-әзірлеу» курсының бөлігі. | Часть курса «Веб-разработка» в КБТУ. | Part of the Web Development course at KBTU. |
| React | Web | `subjects` 6 | ҚБТУ-дағы «Веб-әзірлеу» курсының бөлігі. | Часть курса «Веб-разработка» в КБТУ. | Part of the Web Development course at KBTU. |
| Django | Web | `subjects` 6 | ҚБТУ-дағы «Веб-әзірлеу» курсының бөлігі. | Часть курса «Веб-разработка» в КБТУ. | Part of the Web Development course at KBTU. |
| DRF | Web | `subjects` 6 | Django REST Framework — ҚБТУ-дағы «Веб-әзірлеу» курсының бөлігі. | Django REST Framework — часть курса «Веб-разработка» в КБТУ. | Django REST Framework, part of the Web Development course at KBTU. |
| Android | Mobile | `experience` entry 2 | ItDevGroup компаниясындағы Full-Stack and Android Developer ретіндегі жұмысымның бөлігі (2026). | Часть моей работы в роли Full-Stack and Android Developer в ItDevGroup (2026). | Part of my role as a Full-Stack and Android Developer at ItDevGroup (2026). |
| Wireshark | Security basics | `subjects` 8 | ҚБТУ-дағы «Киберқауіпсіздік негіздері» курсынан алынған базалық білім. | Базовые знания из курса «Основы кибербезопасности» в КБТУ. | Basic knowledge from the Cybersecurity Fundamentals course at KBTU. |
| Metasploit | Security basics | `subjects` 8 | ҚБТУ-дағы «Киберқауіпсіздік негіздері» курсынан алынған базалық білім. | Базовые знания из курса «Основы кибербезопасности» в КБТУ. | Basic knowledge from the Cybersecurity Fundamentals course at KBTU. |
| Sguil | Security basics | `subjects` 8 | ҚБТУ-дағы «Киберқауіпсіздік негіздері» курсынан алынған базалық білім. | Базовые знания из курса «Основы кибербезопасности» в КБТУ. | Basic knowledge from the Cybersecurity Fundamentals course at KBTU. |

With JavaScript disabled, the English descriptions are shown as text under each key (AC-22).

### Section `experience`

Order: newest first (matches AC-09).

| Item | kk | ru | en |
|---|---|---|---|
| Entry 1 — company, city | Soup, Астана | Soup, Астана | Soup, Astana |
| Entry 1 — role | Backend Developer Intern | Backend Developer Intern | Backend Developer Intern |
| Entry 1 — period | Қазір | Сейчас | Current |
| Entry 2 — company, city | ItDevGroup, Алматы | ItDevGroup, Алматы | ItDevGroup, Almaty |
| Entry 2 — role | Full-Stack and Android Developer | Full-Stack and Android Developer | Full-Stack and Android Developer |
| Entry 2 — period | 2026, шамамен алты ай | 2026, около шести месяцев | 2026, about six months |

No duties, clients, technologies or results are listed for either employer, because they were not provided. Exact start and end months are omitted.

### Section `activities`

| Item | kk | ru | en |
|---|---|---|---|
| Intro text | Бос уақытымда: | В свободное время: | In my free time: |
| 1 | Баскетбол | Баскетбол | Basketball |
| 2 | Спортзалда жаттығу | Тренировки в спортзале | Gym training |
| 3 | Бейне ойындар: Metro Exodus, Red Dead Redemption 2, Cyberpunk 2077 | Видеоигры: Metro Exodus, Red Dead Redemption 2, Cyberpunk 2077 | Video games: Metro Exodus, Red Dead Redemption 2, Cyberpunk 2077 |

Game names are text only. No game logos, screenshots or cover art are used.

### Section `projects`

Each card shows the title, description, status and a repository link. Training-Run-Monitor also has a demo link. Statuses are confirmed by the student. The Alyp-Satu text uses "planned" wording because it is still in development.

**Alyp-Satu**

| Item | kk | ru | en |
|---|---|---|---|
| Description | OLX сияқты дәстүрлі платформаларға балама ретінде ойластырылған C2C маркетплейсі. Негізгі идея — сатушылар сатып алушылардың сұранысын күтпей, әлеуетті сатып алушыларды өздері белсенді түрде табады. | C2C-маркетплейс, задуманный как альтернатива традиционным площадкам, таким как OLX. Главная идея — продавцы сами активно находят потенциальных покупателей, а не ждут их запросов. | A C2C marketplace designed as an alternative to traditional platforms such as OLX. The main idea is that sellers actively find potential buyers instead of waiting for customer requests. |
| Planned features | Жоспарланған мүмкіндіктер: хабарландыруларды ЖИ көмегімен жасауға арналған меншікті LLM және фишинг пен алаяқтықтан күшейтілген қорғаныс. | Планируемые функции: собственная LLM для создания объявлений с помощью ИИ и усиленная защита от фишинга и мошенничества. | Planned features: an in-house LLM for AI-assisted listing creation and stronger protection against phishing and fraud. |
| Status | Әзірлену үстінде | В разработке | In development |
| Link | `https://github.com/rauantuken06/Alyp-Satu` | same | same |

**ai-word-helper**

| Item | kk | ru | en |
|---|---|---|---|
| Description | Веб-беттегі сөзді екі рет басу арқылы сол жерде аударуға арналған браузер кеңейтімі. Онлайн оқуды және тіл үйренуді ыңғайлы етуге көмектеседі. | Браузерное расширение для перевода слов прямо на веб-странице двойным щелчком. Помогает сделать чтение в интернете и изучение языков удобнее. | A browser extension designed to translate words directly on web pages with a double click. It helps to make online reading and language learning more convenient. |
| Status | Аяқталған | Завершён | Completed |
| Link | `https://github.com/rauantuken06/ai-word-helper` | same | same |

**Training-Run-Monitor**

| Item | kk | ru | en |
|---|---|---|---|
| Description | ЖИ және машиналық оқыту модельдерінің оқыту процесін бақылауға арналған құрал. | Инструмент для мониторинга процесса обучения моделей ИИ и машинного обучения. | A tool designed to monitor the training process of AI and machine learning models. |
| Status | Аяқталған | Завершён | Completed |
| Link | `https://github.com/rauantuken06/Training-Run-Monitor` | same | same |
| Demo link | Демо нұсқасын ашу → `https://training-run-monitor-gold.vercel.app/` | Открыть демо → same URL | Open live demo → same URL |

The demo URL is taken from the "homepage" field of the public GitHub repository.

The word "innovative" from the student's notes is not used on the website. It is a subjective claim, and the factual description is enough.

### Section `plans`

| Item | kk | ru | en |
|---|---|---|---|
| Text | Менің мақсатым — backend және full-stack әзірлеуші ретінде өсу. | Моя цель — развиваться в backend- и full-stack-разработке. | My goal is to grow as a backend and full-stack developer. |

### Section `contact`

| Item | kk | ru | en |
|---|---|---|---|
| Text | Менің жұмыстарымды көріп, маған GitHub арқылы хабарласа аласыз. | Мои работы и способ связи — на GitHub. | You can see my work and contact me through GitHub. |
| Link | GitHub профилін ашу → `https://github.com/rauantuken06` | Открыть профиль GitHub → same URL | View GitHub profile → same URL |

### Section `privacy`

The full privacy statement text is in [Privacy statement](#privacy-statement-kk-ru-en) below and is used in this section without changes.

## Content sources and ownership

| Content | Source | Owner | Notes |
|---|---|---|---|
| Personal facts (name, education, experience, interests, plans) | Provided and confirmed by the student in the T2 prompt, 2026-12-01 | Rauan Tuken | Student permits publication of the experience entries. |
| Learning portfolio list | Provided by the student, 2026-12-01 | Rauan Tuken | Shown as learning topics only. |
| Project descriptions | Provided by the student, 2026-12-01 | Rauan Tuken | Shortened; subjective words removed. |
| English wording, Kazakh and Russian translations | Drafted with an AI assistant (Claude) from the student's facts | Rauan Tuken (final text) | Needs native-speaker review before release. The AI exchange is recorded in `ai/`. |
| Profile photo (`src/assets/profile-photo.webp`) | Student's own original photo | Rauan Tuken (copyright owner) | The student owns the copyright and permits public use. See LICENSES.md. |
| Training-Run-Monitor demo | Student's own project, hosted on Vercel | Rauan Tuken | External link only; nothing from it is embedded in the portfolio. |
| Project and company names, game titles, technology names, OLX, GitHub | Names only (nominative use) | Their respective owners | No logos, screenshots or other third-party images are used. |

## Public / private / omitted

| Information | Class | Where it may appear | Reason |
|---|---|---|---|
| Full name (Rauan Tuken) | Public | Website, repository | Needed for a portfolio. |
| University and major | Public | Website | Confirmed by the student. |
| Previous school | Public | Website | Confirmed by the student. |
| ItDevGroup role, city, "about six months in 2026" | Public | Website | Student permits publication. |
| Soup role, city, current internship | Public | Website | Student permits publication. |
| Learning portfolio list | Public | Website | Confirmed by the student. |
| Projects, descriptions, statuses and repository links | Public | Website | Confirmed by the student; repositories are public (checked 2026-12-01). |
| Training-Run-Monitor demo URL | Public | Website (project card) | Confirmed by the student; HTTPS and HTTP 200 (checked 2026-12-01). |
| Interests and career plans | Public | Website | Confirmed by the student. |
| GitHub profile URL | Public | Website | The only contact method. |
| Profile photo (`src/assets/profile-photo.webp`) | Public | Website (intro) | Student owns the copyright and permits public use. File checked: no EXIF, GPS or other metadata. |
| Student ID | Private — submission metadata only | `submission.json` / LMS only, never on the website | Personal identifier. |
| Lecture time and group | Private — submission metadata only | Submission only, never on the website | Allows a person to be located in time and place. |
| Personal email address | Private | Nowhere public | Spam and phishing risk. |
| Phone number | Private | Nowhere public | Spam and safety risk. |
| Home address and city of residence | Private | Nowhere public | Safety risk. |
| Grades, GPA, transcripts | Private | Nowhere public | Not needed; personal academic data. |
| Documents (ID card, diploma, contracts) | Private | Nowhere public | Identity theft risk. |
| Credentials (passwords, tokens, InfinityFree and FTP logins, API keys) | Private | Never in the repository | Account security. |
| Exact employment dates | Omitted | — | Not confirmed. |
| Employer duties, clients, internal projects, salary | Omitted | — | Not provided; may be confidential. |
| Date of birth, age, family details | Omitted | — | Not needed. |
| LinkedIn | Omitted | — | The student does not have a LinkedIn profile. |
| Other social media, gaming usernames | Omitted | — | Not needed; oversharing risk. |
| Certificates, awards, skill levels | Omitted | — | None confirmed. |

## Permissions

| Item | Permission | Given by | Date | Evidence |
|---|---|---|---|---|
| Publish ItDevGroup and Soup experience | Yes | Student | 2026-12-01 | T2 prompt to the AI assistant |
| Publish own profile photo on the public website | Yes. The student owns the copyright and permits public use. | Student (copyright owner) | 2026-12-01 | T2 prompt and T2 follow-up; recorded in LICENSES.md |
| Link to the Training-Run-Monitor demo | Yes | Student | 2026-12-01 | T2 follow-up prompt |
| Publish GitHub profile and repository links | Yes | Student | 2026-12-01 | T2 prompt |
| Employer consent to be named | Not requested | — | — | Only company name, role and city are shown; no internal information. Open issue: check internship rules at Soup. |

## Risk assessment: oversharing, copyright, false claims, bias, account security

Likelihood and impact: L = low, M = medium, H = high.

| # | Area | Risk | L | I | Mitigation |
|---|---|---|---|---|---|
| E1 | Oversharing | Student ID, lecture time, email or phone appears on the site or in the public repository. | M | H | Use the Public / private / omitted table as the only source. Before each commit, search the repository for email, phone and ID patterns (AC-15). Keep submission metadata out of website files. |
| E2 | Oversharing | The repository name or `submission.json` contains the student ID and becomes public on GitHub. | M | M | Check the repository name and `submission.json` before the repository is made public. Ask the supervisor whether the course requires the ID in the repository name (see Unresolved issues). |
| E3 | Oversharing | The profile photo contains EXIF metadata (GPS location, device, date). | M | H | Remove all metadata when the photo is exported for the web; check the final file with an EXIF viewer. |
| E4 | Oversharing | Public commits in the student's repositories expose a personal email address. | M | M | Use the GitHub "noreply" commit email and turn on "Block command line pushes that expose my email". |
| E5 | Oversharing | Employer details that may be confidential are published. | L | M | Show only company name, role, city and period. No duties, clients or internal projects. |
| E6 | Copyright | Third-party images, logos, icons or fonts are used without a licence. | L | M | Use only the student's own photo and system fonts; no logos or screenshots. Any new asset must be added to LICENSES.md with source and licence before use. |
| E7 | Copyright / trademark | Game titles, OLX and company names could look like an endorsement. | L | L | Use names as plain text only (nominative use), without logos. |
| E8 | Fabricated claims | The website suggests skills, certificates, completed courses or features that are not real. | M | H | Use "learning portfolio", "basic knowledge", "designed to" and "planned" wording; remove subjective words like "innovative"; compare all text with this inventory (AC-10, AC-18, AC-20). |
| E9 | Fabricated claims | The Alyp-Satu repository description on GitHub lists different features (structured condition reports, item verification, Django/React/PostgreSQL) than the website text. | M | M | The website uses only the student's confirmed description. The student should make the repository description and the website consistent (see Unresolved issues). |
| E10 | Fabricated claims | AI tools invent details during drafting or translation. | M | H | All AI output is checked against this inventory; AI exchanges are recorded in `ai/`. |
| E11 | Translation bias | Kazakh or Russian text is unnatural, too literal or uses a wrong grammatical gender. | M | M | Keep job titles in English, use first-person present tense, keep technical terms in English, and ask a native speaker to review kk and ru before release. |
| E12 | Translation bias | One language has less or different content than the others. | M | M | One translation dictionary with identical keys (NFR-07); compare item counts per section in all three languages. |
| E13 | Account security | GitHub or InfinityFree account is taken over and the site is changed. | L | H | Strong unique passwords; two-factor authentication on GitHub; never commit passwords, tokens or FTP details; keep the repository as the backup to redeploy. |
| E14 | Privacy (hosting) | The InfinityFree free plan may add its own anti-bot script and a test cookie, and its servers may log visitor IP addresses. This would conflict with "0 cookies" (AC-16, NFR-06) and the no-JavaScript fallback (NFR-08). | M | M | Check the deployed site in DevTools after the first deployment. If a cookie or script is added by the host, disclose it in the privacy statement and update the requirements baseline. The privacy statement already mentions server logs. |
| E15 | Privacy (contact) | GitHub has no direct messages, so visitors may not find a way to contact the student and may look for private channels instead. | M | L | The contact text points to the GitHub profile only. The student decides later whether a public contact option is needed (see Unresolved issues). |
| E16 | Privacy / link integrity | The Training-Run-Monitor demo is an external site on Vercel. It may go offline, change, or use its own logging or analytics, which this portfolio does not control. | M | L | Label it as an external demo, open it in a new tab, mention external links in the privacy statement, and check the link again before release (NFR-04). |

## Contact method

- **Safe public contact method:** the GitHub profile `https://github.com/rauantuken06` only.
- Checked on 2026-12-01 through the public GitHub API: the profile does not show a public email address.
- No contact form, no email, no phone and no LinkedIn are published.
- Limitation: GitHub does not have private messages. Visitors can follow the profile or open an issue in a public repository.

## Privacy statement (kk, ru, en)

**kk**

> Бұл сайт cookie файлдарын, аналитиканы, трекерлерді, формаларды немесе тіркелгілерді пайдаланбайды және келушілердің жеке деректерін жинамайды. Таңдалған тіл келесі кіргенде бет сол тілде ашылуы үшін тек сіздің браузеріңізде (localStorage) сақталады. Бұл баптауды браузердегі сайт деректерін тазалау арқылы өшіре аласыз. Сайт жүйелік қаріптерді пайдаланады және сыртқы скрипттерді жүктемейді. Хостинг провайдері (InfinityFree) сервер журналдарында IP-мекенжай сияқты техникалық деректерді өңдеуі мүмкін. GitHub және Vercel сілтемелері өз құпиялылық саясаты бар сыртқы сайттарға апарады.

**ru**

> Этот сайт не использует cookie, аналитику, трекеры, формы или учётные записи и не собирает персональные данные посетителей. Выбранный язык сохраняется только в вашем браузере (localStorage), чтобы при следующем посещении страница открылась на том же языке. Эту настройку можно удалить, очистив данные сайта в браузере. Сайт использует системные шрифты и не загружает сторонние скрипты. Хостинг-провайдер (InfinityFree) может обрабатывать технические данные, например IP-адреса, в журналах сервера. Ссылки на GitHub и Vercel ведут на внешние сайты с собственными политиками конфиденциальности.

**en**

> This website does not use cookies, analytics, trackers, forms or accounts, and it does not collect personal data from visitors. Your language choice is saved only in your browser (localStorage), so the page opens in the same language next time. You can delete this setting by clearing the site data in your browser. The site uses system fonts and loads no third-party scripts. The hosting provider (InfinityFree) may process technical data, such as IP addresses, in its server logs. Links to GitHub and Vercel lead to external websites with their own privacy policies.

If the host adds a cookie or script (risk E14), this statement must be updated before release.

## Content verification status

| Item | Status | Evidence / next step |
|---|---|---|
| Name, university, major | Confirmed by student | T2 prompt, 2026-12-01 |
| School name | Russian name confirmed by student; English name provided by student; Kazakh name is a draft translation | T2 follow-up, 2026-12-01; native-speaker review needed |
| ItDevGroup and Soup entries | Confirmed by student; publication permitted | T2 prompt, 2026-12-01 |
| Learning portfolio (8 KBTU courses) | Confirmed by student as KBTU courses; completion not claimed | T2 follow-up, 2026-12-01 |
| Interests and career plans (incl. "Cyberpunk 2077") | Confirmed by student | T2 prompt and follow-up, 2026-12-01 |
| Project descriptions | Confirmed by student | T2 prompt, 2026-12-01 |
| Project statuses | Confirmed by student: Alyp-Satu in development; ai-word-helper and Training-Run-Monitor completed | T2 follow-up, 2026-12-01 |
| GitHub profile link | HTTP 200 over HTTPS, checked 2026-12-01 | `curl` link check; GitHub API shows no public email |
| Alyp-Satu repository | Public, HTTP 200 over HTTPS, checked 2026-12-01 | `curl` link check and GitHub API (`"visibility": "public"`) |
| ai-word-helper repository | Public, HTTP 200 over HTTPS, checked 2026-12-01 | Same |
| Training-Run-Monitor repository | Public, HTTP 200 over HTTPS, checked 2026-12-01 | Same |
| Training-Run-Monitor demo `https://training-run-monitor-gold.vercel.app/` | HTTP 200 over HTTPS with a valid certificate, no redirects; page title "Training Run Monitor"; plain HTTP redirects to HTTPS (308). Checked 2026-12-01 | `curl` link check; URL taken from the repository "homepage" field |
| Skill keyboard labels and 11 key descriptions | Written from confirmed facts only (KBTU courses, ItDevGroup role); added in T3 | Proposal P6, accepted by the student 2026-12-01; kk and ru are drafts |
| Default language | English, confirmed by student | T3 follow-up, 2026-12-01 |
| Kazakh translations | Draft, not reviewed | Native-speaker review needed |
| Russian translations | Draft, not reviewed | Native-speaker review needed |
| Profile photo | `src/assets/profile-photo.webp`: WebP, 600 × 1065 px, 29,826 bytes (about 29 KB). Made from the original PNG (721 × 1280 px, 893,397 bytes). PSNR 40.5 dB against the resized original; visual check passed; simple WebP file with no EXIF, XMP or ICC data. Original PNG was never committed and was deleted after the check. Checked 2026-12-01 | Alt text matches the photo (head-and-shoulders portrait, plain background) |
| Privacy statement | Draft | Re-check after first deployment (E14) |
| Website implementation and tests | Not started | — |

Links must be checked again before release, because repository visibility and external sites can change.

## Unresolved issues

1. **Alyp-Satu description mismatch.** The GitHub repository description lists other features and a technology stack that are not in the student's confirmed description. The website uses only the confirmed text. The student should make the repository description consistent.
2. **Translation review.** Kazakh and Russian texts need review by a native speaker. In particular, the Kazakh school name is a draft.
3. **School name in English.** The confirmed Russian name is "Гимназия №86 имени Габита Мусрепова", but the English name is "School-Gymnasium No. 86 named after Gabit Musurepov" ("School-Gymnasium" vs "Gymnasium", "Musurepov" vs "Musrepov"). The English name is kept as provided because it also appears in FR-06 and AC-17. The student should confirm whether it should change to match the Russian name.
4. **Name in Cyrillic.** The name is kept in Latin letters. If the student prefers a Cyrillic spelling for kk and ru body text, it must be confirmed. The page title must still contain "Rauan Tuken" (AC-04).
5. **InfinityFree cookie and script (E14). Pending deployment check.** After the first deployment, check in DevTools whether the host adds a cookie or a JavaScript check. AC-16, NFR-06 and NFR-08 stay unchanged until this is actually verified.
6. **Student ID in repository metadata (E2).** Check whether the repository name or `submission.json` must contain the student ID while the repository is public, and ask the supervisor.
7. **GitHub display name.** The GitHub profile shows a nickname instead of the real name. This is the student's choice; it may be worth changing for recruiters.
8. **Exact ItDevGroup months.** Still open from T1 (Q2). (The default language, Q4, was confirmed as English in T3.)
