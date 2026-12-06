# Content, privacy and ethics

**Project:** Rauan Tuken — Developer Portfolio
**Stage:** TSIS #01, T2 (Content, Privacy and Ethics)
**Status:** Draft v0.4 (T2 student decisions, T3 skill keyboard text and the WebGL redesign text of 2026-12-02 applied), prepared for supervisor review. Not approved. Kazakh and Russian translations are drafts and have not been reviewed by a native speaker.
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
| Footer: icon and font credits | Пернелердегі белгішелер: Angular логотипі — Google, CC BY 4.0 (бір түске бейімделген). React және Django логотиптері тек технологияларды атау үшін қолданылады және олардың иелеріне тиесілі. Қалған белгілер осы сайт үшін салынған. Тақырып қарпі: Geologica (SIL Open Font License 1.1). | Значки на клавишах: логотип Angular — Google, CC BY 4.0 (адаптирован в один цвет). Логотипы React и Django используются только для обозначения технологий и принадлежат их владельцам. Остальные символы нарисованы для этого сайта. Шрифт заголовков: Geologica (SIL Open Font License 1.1). | Keycap icons: Angular logo by Google, CC BY 4.0 (adapted to one colour). The React and Django logos are used only to name the technologies and belong to their owners. All other key symbols were drawn for this website. Heading font: Geologica (SIL Open Font License 1.1). |
| Footer: Android attribution (required wording; shown in English in all three languages, marked `lang="en"`) | The Android robot is reproduced or modified from work created and shared by Google and used according to terms described in the Creative Commons 3.0 Attribution License. | same | same |

### Section `intro`

| Item | kk | ru | en |
|---|---|---|---|
| Name | Rauan Tuken | Rauan Tuken | Rauan Tuken |
| Role line 1 | ҚБТУ-да «Ақпараттық жүйелер» мамандығы бойынша оқимын. | Изучаю информационные системы в КБТУ. | Information Systems student at KBTU. |
| Role line 2 | Қазір Soup компаниясында (Астана) Backend Developer Intern ретінде тағылымдамадан өтіп жүрмін. | Сейчас прохожу стажировку в компании Soup (Астана) как Backend Developer Intern. | Currently a Backend Developer Intern at Soup, Astana. |
| Short intro | Мені backend және full-stack әзірлеу қызықтырады. Бұл бетте менің білімім, тәжірибем және жобаларым туралы ақпарат бар. | Меня интересует backend- и full-stack-разработка. На этой странице — моё образование, опыт и проекты. | I am interested in backend and full-stack development. On this page you can find my education, experience and projects. |
| Photo `alt` | Rauan Tuken түнгі қала көшесіндегі фотосы | Фото Rauan Tuken на городской улице ночью | Photo of Rauan Tuken on a city street at night |
| Link | GitHub профилін ашу → `https://github.com/rauantuken06` | Открыть профиль GitHub → same URL | View GitHub profile → same URL |

The `alt` text was checked against `app/assets/profile-photo-480.webp` / `profile-photo-720.webp` (a photo of the student on a city street at night) and matches it.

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

The skill keyboard is an interactive view inside the `subjects` section (see `03_design.md`). Since the WebGL redesign (2026-12-02) it is drawn as a 3D keyboard with a technology icon or an original symbol on each skill keycap; the 3D canvas is decorative for screen readers, and an HTML keyboard with the same 11 keys and the same text is always present. The course list stays visible. Key labels are technology names and are **not translated**. Each description says only where the technology was studied or used. No skill levels, ratings or percentages are shown.

**Keyboard labels**

| Key | kk | ru | en |
|---|---|---|---|
| Keyboard `aria-label` / heading | Дағдылар пернетақтасы | Клавиатура навыков | Skill keyboard |
| Panel hint (before a key is selected) | Толығырақ оқу үшін пернені таңдаңыз. | Выберите клавишу, чтобы узнать подробнее. | Select a key to read more. |
| 3D view hint (shown only while the 3D keyboard runs) | Пернетақтаны бұру үшін сүйреңіз, сипаттаманы оқу үшін пернені басыңыз. | Потяните, чтобы повернуть клавиатуру, и нажмите на клавишу, чтобы прочитать описание. | Drag to turn the keyboard. Click or tap a key to read more. |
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
| Entry 2 — period | 2026, шамамен үш ай | 2026, около трёх месяцев | 2026, about three months |

No duties, clients, technologies or results are listed for either employer, because they were not provided. Exact start and end months are omitted. The duration was corrected from "about six months" to "about three months" at the student's request on 2026-12-05; see the Change log in `01_requirements.md`.

### Section `activities`

| Item | kk | ru | en |
|---|---|---|---|
| Intro text | Бос уақытымда: | В свободное время: | In my free time: |
| 1 | Баскетбол | Баскетбол | Basketball |
| 2 | Спортзалда жаттығу | Тренировки в спортзале | Gym training |
| 3 | Бейне ойындар: Metro Exodus, Red Dead Redemption 2, Cyberpunk 2077 | Видеоигры: Metro Exodus, Red Dead Redemption 2, Cyberpunk 2077 | Video games: Metro Exodus, Red Dead Redemption 2, Cyberpunk 2077 |

Game names are text only. No game logos, screenshots or cover art are used.

### Section `projects`

Each card shows the title, description, status and a repository link. Training-Run-Monitor also has a demo link; Soup Multi-LoRA also has four verified metric stats, a short note and a static architecture diagram. Statuses are confirmed by the student. The Alyp-Satu text uses "planned" wording because it is still in development.

**Soup Multi-LoRA** (added 2026-12-06, first card)

| Item | kk | ru | en |
|---|---|---|---|
| Description | Ортақ мұздатылған Qwen3-0.6B моделінде бірнеше LoRA адаптерін оқытуға арналған бэкенд, Kaggle платформасындағы Soup Backend жарысы үшін жасалған (2× NVIDIA Tesla T4 GPU). adaptive-hybrid жоспарлаушысы шығын моделі тиімді дегенде бірнеше оқыту тапсырмасын бір алға-артқа өту арқылы біріктіреді, ал әр тапсырманың адаптері, оптимизаторы және градиенттері оқшауланған күйінде қалады. | Бэкенд для дообучения нескольких адаптеров LoRA на общей замороженной модели Qwen3-0.6B, разработанный для соревнования Soup Backend на Kaggle (2× NVIDIA Tesla T4). Планировщик adaptive-hybrid объединяет несколько задач обучения в один проход вперёд-назад, когда это выгодно по модели стоимости, сохраняя при этом изоляцию адаптера, оптимизатора и градиентов каждой задачи. | A backend for fine-tuning multiple LoRA adapters on a shared frozen Qwen3-0.6B model, built for the Soup Backend competition on Kaggle (2× NVIDIA Tesla T4 GPUs). Its adaptive-hybrid scheduler shares one forward/backward pass across several training jobs when a cost model says it pays off, while keeping each job's adapter, optimizer and gradients isolated. |
| Status | Аяқталған | Завершён | Completed |
| Link | `https://github.com/rauantuken06/soup-multi-lora` | same | same |
| Stat 1 (value `1.3268`) | Ресми open-seed harness ұпайы | Официальный балл harness на open-seed | Official open-seed harness score |
| Stat 2 (value `692`) | Өткен автоматты тесттер | Пройдено автоматических тестов | Automated tests passed |
| Stat 3 (value `2×`) | NVIDIA Tesla T4 GPU (тексерілген) | GPU NVIDIA Tesla T4 (проверено) | NVIDIA Tesla T4 GPUs (validated) |
| Stat 4 (value `4/4`) | Барлық тексеруден өткен сценарийлер | Сценариев прошли все проверки | Scenarios passing every gate |
| Note | Ұпай студенттің ресми open-seed harness-ты өзі іске қосуынан алынған (`submission-v1` тегі). Ұйымдастырушылардың бөлек hidden-seed нәтижесі әлі белгісіз. | Балл получен из собственного запуска официального harness на open-seed (тег `submission-v1`). Отдельный результат организаторов на hidden-seed пока неизвестен. | Score from the student's own run of the official open-seed harness (tag `submission-v1`). The organizers' separate hidden-seed ranking is not yet known. |
| Diagram `alt` (visually hidden caption) | Диаграмма: бір мұздатылған Qwen3-0.6B негізгі моделі GPU-лар арасында ортақ пайдаланылады, әр оқыту тапсырмасына жеке үш LoRA адаптері оқшауланған түрде қосылған. | Диаграмма: одна замороженная базовая модель Qwen3-0.6B используется совместно GPU, с тремя отдельными адаптерами LoRA — по одному на задачу обучения, каждый изолирован. | Diagram: one frozen Qwen3-0.6B base model shared across GPUs, with three separate LoRA adapters, one per training job, each kept isolated. |

The description, status and all four stats were checked directly against the public repository `rauantuken06/soup-multi-lora` (README, `docs/progress.md`, `docs/writeup.md`, `docs/submission.md`) at tag `submission-v1` (commit `acb872dc427af70ad7e9e4e79a4516535760aed6`) on 2026-12-06, not taken from the student's prompt as given:
- The repository states the official open-seed harness score as **1.3268**, not "1.3268x baseline" — the "x baseline" wording is not used in the source, so the card and this inventory use the plain score only.
- The repository's `docs/progress.md` gives **692** tests passed (37 deselected GPU tests) at the submitted release commit `acb872d`; the branch tip at the time of writing showed 694. The student's figure of 695 does not match either recorded number, so **692** (the figure tied to the actual submitted commit) is used.
- "All gates passed" means the API, quality and isolation gates, each confirmed across all four harness scenarios (steady, burst, hetero, tiny) — not "four separate gates" as a literal count.
- The repository explicitly states that the organizers' hidden-seed scoring is a separate, not-yet-known result; the note text on the card repeats this so the open-seed score is never read as a final ranking.
- No competition credentials, private leaderboard data or other restricted material appear anywhere in the repository pages read, and none is reproduced here.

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
| Preview image `alt` | Training-Run-Monitor бағдарламасындағы loss графигінің скриншоты | Скриншот графика loss в Training-Run-Monitor | Screenshot of the loss chart in Training-Run-Monitor |

The demo URL is taken from the "homepage" field of the public GitHub repository.

The preview image (`app/assets/projects/training-run-monitor.webp`, 960 × 286 px) is a crop of the loss chart from `docs/qa/screenshots/dark/1280-run-01-normal.jpg` in the student's own public Training-Run-Monitor repository. It shows only synthetic training-run data (no personal data). Alyp-Satu and ai-word-helper have no screenshots in their repositories, so their cards use a typography-based composition instead of an image. Soup Multi-LoRA has no screenshot either; its card uses a small inline SVG (no new image file) illustrating one frozen base model shared by several LoRA adapters, which is drawn from the architecture described in the repository, not a reproduction of any file in it.

The word "innovative" from the student's notes is not used on the website. It is a subjective claim, and the factual description is enough.

### Section `plans`

| Item | kk | ru | en |
|---|---|---|---|
| Text | Менің мақсатым — backend және full-stack әзірлеуші ретінде өсу. | Моя цель — развиваться в backend- и full-stack-разработке. | My goal is to grow as a backend and full-stack developer. |

### Section `contact`

| Item | kk | ru | en |
|---|---|---|---|
| Text | Менің жұмыстарымды көріп, маған GitHub немесе Telegram арқылы хабарласа аласыз. | Мои работы и способ связи — на GitHub или в Telegram. | You can see my work and contact me through GitHub or Telegram. |
| Link 1 | GitHub профилін ашу → `https://github.com/rauantuken06` | Открыть профиль GitHub → same URL | View GitHub profile → same URL |
| Link 2 (added 2026-12-06) | Telegram профилін ашу → `https://t.me/lololovich` | Открыть профиль Telegram → same URL | Open Telegram profile → same URL |

### Section `privacy`

The full privacy statement text is in [Privacy statement](#privacy-statement-kk-ru-en) below and is used in this section without changes.

## Content sources and ownership

| Content | Source | Owner | Notes |
|---|---|---|---|
| Personal facts (name, education, experience, interests, plans) | Provided and confirmed by the student in the T2 prompt, 2026-12-01 | Rauan Tuken | Student permits publication of the experience entries. |
| Learning portfolio list | Provided by the student, 2026-12-01 | Rauan Tuken | Shown as learning topics only. |
| Project descriptions | Provided by the student, 2026-12-01; Soup Multi-LoRA description and metrics verified against the public repository, 2026-12-06 | Rauan Tuken | Shortened; subjective words removed. |
| English wording, Kazakh and Russian translations | Drafted with an AI assistant (Claude) from the student's facts | Rauan Tuken (final text) | Needs native-speaker review before release. The AI exchange is recorded in `ai/`. |
| Profile photo (`app/assets/profile-photo-480.webp`, `profile-photo-720.webp`) | Student's own original photo | Rauan Tuken (copyright owner) | The student owns the copyright and permits public use. See LICENSES.md. |
| Training-Run-Monitor demo | Student's own project, hosted on Vercel | Rauan Tuken | External link only; nothing from it is embedded in the portfolio. |
| Project and company names, game titles, technology names, OLX, GitHub | Names only (nominative use) | Their respective owners | No logos, screenshots or other third-party images are used. |

## Public / private / omitted

| Information | Class | Where it may appear | Reason |
|---|---|---|---|
| Full name (Rauan Tuken) | Public | Website, repository | Needed for a portfolio. |
| University and major | Public | Website | Confirmed by the student. |
| Previous school | Public | Website | Confirmed by the student. |
| ItDevGroup role, city, "about three months in 2026" | Public | Website | Student permits publication. |
| Soup role, city, current internship | Public | Website | Student permits publication. |
| Learning portfolio list | Public | Website | Confirmed by the student. |
| Projects, descriptions, statuses and repository links | Public | Website | Confirmed by the student; repositories are public (Alyp-Satu, ai-word-helper, Training-Run-Monitor checked 2026-12-01; Soup Multi-LoRA checked 2026-12-06). |
| Soup Multi-LoRA technical metrics (score, test count, GPU model, gates) | Public | Website (project card) | Verified against the public repository at tag `submission-v1`, 2026-12-06; the hidden-seed competition ranking is not published and is not claimed. |
| Training-Run-Monitor demo URL | Public | Website (project card) | Confirmed by the student; HTTPS and HTTP 200 (checked 2026-12-01). |
| Interests and career plans | Public | Website | Confirmed by the student. |
| GitHub profile URL | Public | Website | One of the two contact methods. |
| Telegram profile URL (`https://t.me/lololovich`) | Public | Website (contact section) | Added 2026-12-06 with the student's explicit approval to publish it; the other of the two contact methods. No widget, bot token or chat data is embedded — it is a plain external link, like the GitHub one. |
| Profile photo (`app/assets/profile-photo-480.webp`, `profile-photo-720.webp`) | Public | Website (intro) | Student owns the copyright and permits public use. Files checked: no EXIF, GPS or other metadata. |
| Student ID | Private — submission metadata only | `submission.json` / LMS only, never on the website | Personal identifier. Student explicitly approved its inclusion in `submission.json` on 2026-12-06 (see Permissions and E2 below); still never published on the website itself. |
| Lecture time and group | Private — submission metadata only | Submission only, never on the website | Allows a person to be located in time and place. Student explicitly approved its inclusion in `submission.json` on 2026-12-06 (see Permissions and E2 below); still never published on the website itself. |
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
| Use screenshots of the student's own public projects as previews | Yes, after ownership and content are checked | Student | 2026-12-02 | Redesign approval prompt; the Training-Run-Monitor screenshot is from the student's own repository (`rauantuken06`) and shows synthetic data only |
| Show technology logos on keycaps | Only where the licence or trademark terms were verified (Angular, Android robot, React, Django); original symbols for the other seven keys | Student | 2026-12-02 | Redesign approval prompt; checks recorded in LICENSES.md |
| Employer consent to be named | Not requested | — | — | Only company name, role and city are shown; no internal information. Open issue: check internship rules at Soup. |
| Include Student ID and lecture group in `submission.json` (academic submission metadata only, not the website) | Yes | Student | 2026-12-06 | Explicit student request to the AI assistant: "I explicitly approve including my Student ID and lecture group in the required submission metadata." This is the student's own consent, not a supervisor confirmation of whether the course requires the field — see E2 below. |

## Risk assessment: oversharing, copyright, false claims, bias, account security

Likelihood and impact: L = low, M = medium, H = high.

| # | Area | Risk | L | I | Mitigation |
|---|---|---|---|---|---|
| E1 | Oversharing | Student ID, lecture time, email or phone appears on the site or in the public repository. | M | H | Use the Public / private / omitted table as the only source. Before each commit, search the repository for email, phone and ID patterns (AC-15). Keep submission metadata out of website files. |
| E2 | Oversharing | The repository name or `submission.json` contains the student ID and becomes public on GitHub. | M | M | Check the repository name and `submission.json` before the repository is made public. **Partially resolved 2026-12-06:** the student explicitly approved including the Student ID and lecture group in `submission.json` (submission metadata only, never on the website) — see Permissions. The repository *name* (`tsis01-24B032069`) already contains the ID; this was not newly introduced by this decision. Whether the course specifically requires the ID in `submission.json` was never separately confirmed by the supervisor — only the student's own consent to its presence is recorded here, not a supervisor requirement. |
| E3 | Oversharing | The profile photo contains EXIF metadata (GPS location, device, date). | M | H | Remove all metadata when the photo is exported for the web; check the final file with an EXIF viewer. |
| E4 | Oversharing | Public commits in the student's repositories expose a personal email address. | M | M | Use the GitHub "noreply" commit email and turn on "Block command line pushes that expose my email". |
| E5 | Oversharing | Employer details that may be confidential are published. | L | M | Show only company name, role, city and period. No duties, clients or internal projects. |
| E6 | Copyright / trademark | Third-party images, logos, icons or fonts are used without a licence, or a logo suggests an endorsement. | M | M | Use only logos whose licence or trademark terms were checked (recorded per icon in LICENSES.md), give the required attribution in the footer, never imply endorsement, and draw original symbols for the rest. Fonts only under the SIL OFL, self-hosted. Screenshots only of the student's own projects. Any new asset must be added to LICENSES.md with source and licence before use. |
| E7 | Copyright / trademark | Game titles, OLX and company names could look like an endorsement. | L | L | Use names as plain text only (nominative use), without logos. |
| E8 | Fabricated claims | The website suggests skills, certificates, completed courses or features that are not real. | M | H | Use "learning portfolio", "basic knowledge", "designed to" and "planned" wording; remove subjective words like "innovative"; compare all text with this inventory (AC-10, AC-18, AC-20). |
| E9 | Fabricated claims | The Alyp-Satu repository description on GitHub lists different features (structured condition reports, item verification, Django/React/PostgreSQL) than the website text. | M | M | The website uses only the student's confirmed description. The student should make the repository description and the website consistent (see Unresolved issues). |
| E10 | Fabricated claims | AI tools invent details during drafting or translation. | M | H | All AI output is checked against this inventory; AI exchanges are recorded in `ai/`. |
| E11 | Translation bias | Kazakh or Russian text is unnatural, too literal or uses a wrong grammatical gender. | M | M | Keep job titles in English, use first-person present tense, keep technical terms in English, and ask a native speaker to review kk and ru before release. |
| E12 | Translation bias | One language has less or different content than the others. | M | M | One translation dictionary with identical keys (NFR-07); compare item counts per section in all three languages. |
| E13 | Account security | GitHub or InfinityFree account is taken over and the site is changed. | L | H | Strong unique passwords; two-factor authentication on GitHub; never commit passwords, tokens or FTP details; keep the repository as the backup to redeploy. |
| E14 | Privacy (hosting) | The InfinityFree free plan may add its own anti-bot script and a test cookie, and its servers may log visitor IP addresses. This would conflict with "0 cookies" (AC-16, NFR-06) and the no-JavaScript fallback (NFR-08). | M | M | Check the deployed site in DevTools after the first deployment. If a cookie or script is added by the host, disclose it in the privacy statement and update the requirements baseline. The privacy statement already mentions server logs. |
| E15 | Privacy (contact) | GitHub has no direct messages, so visitors may not find a way to contact the student and may look for private channels instead. | M | L | Resolved 2026-12-06: the student approved adding their public Telegram profile (`https://t.me/lololovich`), which does support direct messages, as a second contact method alongside GitHub. |
| E16 | Privacy / link integrity | The Training-Run-Monitor demo is an external site on Vercel. It may go offline, change, or use its own logging or analytics, which this portfolio does not control. | M | L | Label it as an external demo, open it in a new tab, mention external links in the privacy statement, and check the link again before release (NFR-04). |

## Contact method

- **Safe public contact methods:** the GitHub profile `https://github.com/rauantuken06`, and since 2026-12-06 the Telegram profile `https://t.me/lololovich` (student's explicit approval to publish, given in the same request that asked for it to be added).
- Checked on 2026-12-01 through the public GitHub API: the profile does not show a public email address.
- Checked on 2026-12-06: `https://t.me/lololovich` returns HTTP 200 over HTTPS; it is a plain profile link, not an embedded widget, bot or script, and loads nothing from Telegram's servers until the visitor clicks it (consistent with AC-16/NFR-06, 0 third-party requests from this site itself).
- No contact form, no email, no phone and no LinkedIn are published.
- GitHub does not have private messages; Telegram does, which addresses the earlier limitation (E15, now resolved). Visitors can also follow the GitHub profile or open an issue in a public repository.

## Privacy statement (kk, ru, en)

**kk**

> Бұл сайт cookie файлдарын, аналитиканы, трекерлерді, формаларды немесе тіркелгілерді пайдаланбайды және келушілердің жеке деректерін жинамайды. Таңдалған тіл келесі кіргенде бет сол тілде ашылуы үшін тек сіздің браузеріңізде (localStorage) сақталады. Бұл баптауды браузердегі сайт деректерін тазалау арқылы өшіре аласыз. Барлық қаріптер, белгішелер мен скрипттер, соның ішінде 3D пернетақта кітапханасы, осы сайтта сақталады; үшінші тараптардың серверлерінен ештеңе жүктелмейді. Хостинг провайдері (InfinityFree) сервер журналдарында IP-мекенжай сияқты техникалық деректерді өңдеуі мүмкін. GitHub, Telegram және Vercel сілтемелері өз құпиялылық саясаты бар сыртқы сайттарға апарады.

**ru**

> Этот сайт не использует cookie, аналитику, трекеры, формы или учётные записи и не собирает персональные данные посетителей. Выбранный язык сохраняется только в вашем браузере (localStorage), чтобы при следующем посещении страница открылась на том же языке. Эту настройку можно удалить, очистив данные сайта в браузере. Все шрифты, значки и скрипты, включая библиотеку 3D-клавиатуры, хранятся на этом сайте; с серверов третьих сторон ничего не загружается. Хостинг-провайдер (InfinityFree) может обрабатывать технические данные, например IP-адреса, в журналах сервера. Ссылки на GitHub, Telegram и Vercel ведут на внешние сайты с собственными политиками конфиденциальности.

**en**

> This website does not use cookies, analytics, trackers, forms or accounts, and it does not collect personal data from visitors. Your language choice is saved only in your browser (localStorage), so the page opens in the same language next time. You can delete this setting by clearing the site data in your browser. All fonts, icons and scripts, including the 3D keyboard library, are stored on this website; nothing is loaded from third-party servers. The hosting provider (InfinityFree) may process technical data, such as IP addresses, in its server logs. Links to GitHub, Telegram and Vercel lead to external websites with their own privacy policies.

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
| Soup Multi-LoRA repository | Public, HTTP 200 over HTTPS, checked 2026-12-06 | `curl` link check and GitHub API (`"private": false`); tag `submission-v1` confirmed via the GitHub tags API |
| Alyp-Satu repository | Public, HTTP 200 over HTTPS, checked 2026-12-01 | `curl` link check and GitHub API (`"visibility": "public"`) |
| ai-word-helper repository | Public, HTTP 200 over HTTPS, checked 2026-12-01 | Same |
| Training-Run-Monitor repository | Public, HTTP 200 over HTTPS, checked 2026-12-01 | Same |
| Training-Run-Monitor demo `https://training-run-monitor-gold.vercel.app/` | HTTP 200 over HTTPS with a valid certificate, no redirects; page title "Training Run Monitor"; plain HTTP redirects to HTTPS (308). Checked 2026-12-01 | `curl` link check; URL taken from the repository "homepage" field |
| Skill keyboard labels and 11 key descriptions | Written from confirmed facts only (KBTU courses, ItDevGroup role); added in T3 | Proposal P6, accepted by the student 2026-12-01; kk and ru are drafts |
| 3D keyboard hint, footer credits, preview `alt`, revised privacy sentence | Added for the WebGL redesign; no new personal facts | Redesign approved by the student 2026-12-02; kk and ru are drafts; the Android line is the exact wording required by Google |
| Training-Run-Monitor preview image | Crop of the student's own QA screenshot (synthetic data, no EXIF); 10,588 bytes. Checked 2026-12-02 | Viewed before use; source file and commit author `rauantuken06` checked through the GitHub API |
| Default language | English, confirmed by student | T3 follow-up, 2026-12-01 |
| Kazakh translations | Draft. Personally reviewed by the student on 2026-12-06 (their own statement; not an independent native-speaker review) | Independent native-speaker review still needed |
| Russian translations | Draft. Personally reviewed by the student on 2026-12-06 (their own statement; not an independent native-speaker review) | Independent native-speaker review still needed |
| Profile photo | Replaced 2026-12-05 with a new photo (a full-length shot on a city street at night) delivered as two responsive WebP files: `app/assets/profile-photo-480.webp` (480 × 600 px, 30,486 bytes) and `profile-photo-720.webp` (720 × 900 px, 48,352 bytes). `srcset`/`sizes` makes the browser load only the one matching the viewport and pixel density. Both files checked: no EXIF, XMP or ICC data. The original source image was never committed. The earlier single-size `profile-photo.webp` (head-and-shoulders portrait, plain background) is removed and no longer referenced | Alt text matches the new photo (city street at night) |
| Privacy statement | Draft | Re-check after first deployment (E14) |
| Website implementation and tests | First version implemented in T4 (2026-12-01); WebGL redesign implemented 2026-12-02. Smoke and browser checks only; the full test log is pending | `docs/evidence/`, `ai/exchange-04.md`, `ai/exchange-05.md` |
| All English, Kazakh and Russian website content, and the reflection (`docs/07_reflection.md`) | Personally reviewed by the student on 2026-12-06 (the student's own statement to the AI assistant, recorded here as given, not independently verified) | Student's direct instruction, 2026-12-06 |

Links must be checked again before release, because repository visibility and external sites can change.

## Unresolved issues

1. **Alyp-Satu description mismatch.** The GitHub repository description lists other features and a technology stack that are not in the student's confirmed description. The website uses only the confirmed text. The student should make the repository description consistent.
2. **Translation review.** Kazakh and Russian texts need review by a native speaker. In particular, the Kazakh school name is a draft. **Update 2026-12-06:** the student has personally reviewed the English, Kazakh and Russian content and the reflection; an independent native-speaker review is still not performed and is not the same claim.
3. **School name in English.** The confirmed Russian name is "Гимназия №86 имени Габита Мусрепова", but the English name is "School-Gymnasium No. 86 named after Gabit Musurepov" ("School-Gymnasium" vs "Gymnasium", "Musurepov" vs "Musrepov"). The English name is kept as provided because it also appears in FR-06 and AC-17. The student should confirm whether it should change to match the Russian name.
4. **Name in Cyrillic.** The name is kept in Latin letters. If the student prefers a Cyrillic spelling for kk and ru body text, it must be confirmed. The page title must still contain "Rauan Tuken" (AC-04).
5. **InfinityFree cookie and script (E14). Pending deployment check.** After the first deployment, check in DevTools whether the host adds a cookie or a JavaScript check. AC-16, NFR-06 and NFR-08 stay unchanged until this is actually verified.
6. **Student ID in repository metadata (E2). Partially resolved 2026-12-06.** The student has explicitly approved including the Student ID and lecture group in `submission.json` as academic submission metadata (never on the website). This records the student's own consent, not a supervisor's confirmation that the course requires the field — that question (and whether the repository name needed the ID at all, which it already carries) remains unasked of the supervisor.
7. **GitHub display name.** The GitHub profile shows a nickname instead of the real name. This is the student's choice; it may be worth changing for recruiters.
8. **Exact ItDevGroup months.** Still open from T1 (Q2). (The default language, Q4, was confirmed as English in T3.)
