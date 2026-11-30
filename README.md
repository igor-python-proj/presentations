# presentations

Колоды для уроков и отдельных тем на [Slidev](https://sli.dev/). Текст слайдов хранится в Markdown, темы можно собирать в уроки и публиковать отдельно.

Нужен Node.js ≥ 22.22.0.

## Быстрый старт

```bash
npm install
npm run dev
```

`npm run dev` открывает первую колоду. Другую колоду можно выбрать по имени файла или slug:

```bash
npm run dev -- topic-oop-classes
npm run dev -- lesson-02-git-oop
```

## Скрипты

| Команда | Что делает |
|---|---|
| `npm run dev` | Dev-сервер Slidev с HMR |
| `npm run build` | Собирает все колоды в `dist/` (база для GitHub Pages подставляется из `GITHUB_REPOSITORY`) |
| `npm run build:local` | То же, но с base `/` — для локального просмотра |
| `npm run preview` | Статический сервер для собранного `dist/` |
| `npm run check` | Собирает локально и проверяет переполнение на 1280×720, 1366×768 и 1920×1080 |
| `node scripts/build-index.mjs` | Пересобирает только `dist/index.html` |

## Структура

```text
.
├── lesson-01-oop-git.md      # урок
├── lesson-02-git-oop.md
├── topic-oop-intro.md        # тема (самостоятельная колода и часть урока)
├── topic-oop-classes.md
├── topic-git-basics.md
├── topic-git-commands.md
├── topic-oop-inheritance.md
├── topic-oop-polymorphism.md
├── topic-git-workflow.md
├── public/
│   └── covers/               # обложки
├── styles/index.css          # общий стиль
└── scripts/
```

Все входные файлы лежат в корне: Slidev считает корнем проекта папку входного файла. Если положить колоду в подпапку, `public/` и `styles/` перестанут подхватываться.

## Как добавить урок

1. Создайте `lesson-03-...md` в корне.
2. Заполните headmatter:

```yaml
---
theme: seriph
title: "Урок 3 — Базы данных"
kind: lesson
lesson: 3
order: 3
summary: SQL, таблицы и выборки
background: random
class: text-center
mdc: true
transition: fade-out
colorSchema: light
---
```

3. Добавьте слайды. При сборке `background: random` распределяет SVG из `public/covers/` между уроками без повторов, пока хватает обложек. В `npm run dev` обложка выбирается при запуске. Если урок собирается из тем:

```md
---
src: ./topic-sql-basics.md
---

---

---
src: ./topic-sql-select.md
---
```

4. Запустите `npm run dev -- lesson-03-db` и проверьте колоду.

## Как добавить тему

Создайте `topic-...md` в корне. Это самостоятельная колода и одновременно фрагмент для урока:

```yaml
---
theme: seriph
title: "SQL: SELECT"
kind: topic
lesson: 3
order: 1
summary: Как выбрать данные из таблицы
mdc: true
transition: fade-out
colorSchema: light
---
```

`lesson` и `order` используются только для группировки в индексе. Урок импортирует тему через `src`.

## Поля frontmatter

| Поле | Назначение |
|---|---|
| `theme` | Тема Slidev. Сейчас `seriph` |
| `title` | Название в индексе и в `<title>` |
| `kind` | `lesson` или `topic` |
| `lesson` | Номер урока для группировки |
| `order` | Порядок внутри урока |
| `summary` | Короткое описание для индекса |
| `background` | `random` для случайной обложки или путь к конкретному SVG, например `/covers/oop.svg` |
| `class` | `text-center` для обложки |
| `mdc` | Включает MDC-синтаксис (`v-mark`, компоненты) |
| `transition` | `fade-out` как в референсе |
| `colorSchema` | `light` — фиксирует светлую тему |
| `draft` | `true` — не собирать и не показывать в индексе |

Если в `title` есть двоеточие, берите строку в кавычки: `title: "Git: команды"`.

## Публикация

Репозиторий: `presentations`. Workflow `.github/workflows/deploy.yml` собирает сайт и публикует его через GitHub Actions.

1. В настройках репозитория: **Settings → Pages → Source = GitHub Actions**.
2. Пуш в `main` запускает сборку.
3. Индекс: `https://<user>.github.io/presentations/`.
4. Колода: `https://<user>.github.io/presentations/lesson-01-oop-git/`.

Колоды собираются с `--router-mode hash`, поэтому прямые ссылки на слайды работают в подпапках Pages:

```text
.../lesson-01-oop-git/#/8
```

## Оформление

- База — светлый `seriph`, PT Serif / PT Mono, акцент `#5d8392`.
- Один слайд — одна мысль, 1–3 тезиса.
- `v-clicks` — для постепенного раскрытия, `layout: two-cols` — для сравнений.
- Код — короткими блоками, без горизонтального скролла.
- Обложки — локальные SVG в `public/covers/`.
- Экспорт в PDF/PPTX не используется: показ идёт со страницы GitHub Pages.

## Проверка

```bash
npm run check
```

Скрипт поднимает `dist/` на локальном сервере и листает каждую колоду. Падает, если контент вылезает за пределы слайда, есть горизонтальный скролл или переполнение в `pre`.
