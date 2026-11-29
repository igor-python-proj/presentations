import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { ROOT, byOrder, esc, listDecks } from './lib.mjs'

function lessonLabel(lesson) {
  return String(lesson ?? '00').padStart(2, '0')
}

function deckLink(slug) {
  return `./${slug}/`
}

function topicChip(topic) {
  return `<a class="chip" href="${deckLink(topic.slug)}">${esc(topic.data.title || topic.slug)}</a>`
}

function lessonCard(lesson, topics) {
  const num = lessonLabel(lesson.data.lesson ?? lesson.data.order)
  const title = lesson.data.title || lesson.file
  const summary = lesson.data.summary
    ? `<p class="summary">${esc(lesson.data.summary)}</p>`
    : ''
  const chips = topics.length
    ? `<div class="topics"><span class="topics-label">Темы:</span>${topics.map(topicChip).join('')}</div>`
    : ''

  return `<article class="lesson">
    <div class="number">${esc(num)}</div>
    <div class="lesson-body">
      <h2><a href="${deckLink(lesson.slug)}">${esc(title)}</a></h2>
      ${summary}
      <a class="open" href="${deckLink(lesson.slug)}">Открыть урок <span aria-hidden="true">→</span></a>
      ${chips}
    </div>
  </article>`
}

function orphanCard(topic) {
  const title = topic.data.title || topic.slug
  const summary = topic.data.summary
    ? `<p class="summary">${esc(topic.data.summary)}</p>`
    : ''
  return `<article class="topic-card">
    <h3><a href="${deckLink(topic.slug)}">${esc(title)}</a></h3>
    ${summary}
    <a class="open" href="${deckLink(topic.slug)}">Открыть тему <span aria-hidden="true">→</span></a>
  </article>`
}

export function buildIndex() {
  const decks = listDecks()
  const lessons = decks
    .filter((deck) => deck.kind === 'lesson')
    .sort((a, b) => {
      const al = Number(a.data.lesson ?? a.data.order ?? 0)
      const bl = Number(b.data.lesson ?? b.data.order ?? 0)
      return al !== bl ? al - bl : byOrder(a, b)
    })

  const topics = decks.filter((deck) => deck.kind === 'topic').sort(byOrder)

  const topicsByLesson = new Map()
  for (const topic of topics) {
    const key = String(topic.data.lesson ?? '')
    if (!topicsByLesson.has(key)) topicsByLesson.set(key, [])
    topicsByLesson.get(key).push(topic)
  }

  const used = new Set()
  const lessonCards = lessons.map((lesson) => {
    const key = String(lesson.data.lesson ?? '')
    const lessonTopics = (topicsByLesson.get(key) || []).sort(byOrder)
    lessonTopics.forEach((topic) => used.add(topic.slug))
    return lessonCard(lesson, lessonTopics)
  })

  const orphanTopics = topics.filter((topic) => !used.has(topic.slug))
  const orphanSection = orphanTopics.length
    ? `<section class="orphans">
        <h2 class="section-title">Отдельные темы</h2>
        <div class="topic-grid">${orphanTopics.map(orphanCard).join('')}</div>
      </section>`
    : ''

  const empty = !decks.length
    ? '<p class="empty">Пока нет ни одной колоды. Добавьте <code>lesson-*.md</code> или <code>topic-*.md</code>.</p>'
    : ''

  const html = `<!doctype html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Презентации · GeekTech</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=PT+Mono&family=PT+Serif:wght@400;700&display=swap" rel="stylesheet">
  <style>
    :root {
      --paper: #f5f4f0;
      --card: #fffdf9;
      --ink: #17202a;
      --muted: #6e7b85;
      --line: #d8d5cd;
      --accent: #5d8392;
    }
    * { box-sizing: border-box; }
    html { background: var(--paper); }
    body {
      margin: 0;
      color: var(--ink);
      background:
        radial-gradient(1100px 500px at 80% -10%, rgba(93, 131, 146, 0.14), transparent 65%),
        var(--paper);
      font-family: "PT Serif", Georgia, "Times New Roman", serif;
      line-height: 1.5;
    }
    .wrap { width: min(1080px, 100%); margin: 0 auto; padding: 72px 28px 88px; }
    .eyebrow {
      font-family: "PT Mono", ui-monospace, monospace;
      font-size: 12px;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: var(--accent);
    }
    h1 {
      margin: 16px 0 18px;
      font-size: clamp(42px, 7vw, 76px);
      line-height: 0.98;
      letter-spacing: -0.035em;
      font-weight: 700;
    }
    .lead {
      max-width: 690px;
      margin: 0;
      color: var(--muted);
      font-size: clamp(17px, 2.2vw, 21px);
      line-height: 1.55;
    }
    .lessons { margin-top: 56px; display: grid; gap: 18px; }
    .lesson {
      display: grid;
      grid-template-columns: 82px minmax(0, 1fr);
      gap: 24px;
      padding: 28px 30px;
      background: color-mix(in srgb, var(--card) 92%, transparent);
      border: 1px solid var(--line);
      border-radius: 18px;
    }
    .number {
      color: var(--accent);
      font-size: 48px;
      line-height: 1;
      font-variant-numeric: tabular-nums;
    }
    .lesson h2 { margin: 0 0 8px; font-size: clamp(24px, 3.2vw, 32px); line-height: 1.15; }
    .lesson h2 a, .topic-card h3 a { color: inherit; text-decoration: none; }
    .lesson h2 a:hover, .topic-card h3 a:hover { color: var(--accent); }
    .summary { margin: 0 0 14px; color: var(--muted); font-size: 17px; }
    .open {
      display: inline-block;
      color: var(--accent);
      font-family: "PT Mono", ui-monospace, monospace;
      font-size: 13px;
      letter-spacing: 0.03em;
      text-decoration: none;
      border-bottom: 1px solid color-mix(in srgb, var(--accent) 45%, transparent);
      padding-bottom: 2px;
    }
    .open:hover { border-bottom-color: var(--accent); }
    .topics { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 18px; }
    .topics-label {
      margin-right: 4px;
      color: var(--muted);
      font-family: "PT Mono", ui-monospace, monospace;
      font-size: 12px;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }
    .chip {
      display: inline-flex;
      align-items: center;
      padding: 5px 12px;
      border: 1px solid var(--line);
      border-radius: 999px;
      color: var(--ink);
      text-decoration: none;
      font-size: 14px;
      line-height: 1.35;
      background: rgba(255, 255, 255, 0.45);
      transition: border-color 0.15s ease, color 0.15s ease;
    }
    .chip:hover { border-color: var(--accent); color: var(--accent); }
    .orphans { margin-top: 56px; }
    .section-title { margin: 0 0 18px; font-size: 28px; letter-spacing: -0.02em; }
    .topic-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; }
    .topic-card { padding: 24px; background: var(--card); border: 1px solid var(--line); border-radius: 18px; }
    .topic-card h3 { margin: 0 0 8px; font-size: 22px; line-height: 1.2; }
    footer { margin-top: 64px; padding-top: 20px; border-top: 1px solid var(--line); color: var(--muted); font-size: 13px; }
    .empty { color: var(--muted); }
    code { font-family: "PT Mono", ui-monospace, monospace; font-size: 0.9em; }
    @media (max-width: 720px) {
      .wrap { padding: 48px 18px 64px; }
      .lesson { grid-template-columns: 1fr; gap: 10px; padding: 22px; }
      .number { font-size: 34px; }
      .topic-grid { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>
  <main class="wrap">
    <header>
      <div class="eyebrow">GeekTech · Slidev</div>
      <h1>Презентации</h1>
      <p class="lead">Уроки и отдельные темы. Текст слайдов хранится в Markdown, а страница собирается автоматически при каждом пуше.</p>
    </header>
    ${empty}
    <section class="lessons" aria-label="Уроки">
      ${lessonCards.join('\n')}
    </section>
    ${orphanSection}
    <footer>Markdown → Slidev → GitHub Pages</footer>
  </main>
</body>
</html>
`

  const dist = path.join(ROOT, 'dist')
  fs.mkdirSync(dist, { recursive: true })
  fs.writeFileSync(path.join(dist, 'index.html'), html)
  console.log(`✓ index.html: ${lessons.length} урок(ов), ${topics.length} тем(ы)`)
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  buildIndex()
}
