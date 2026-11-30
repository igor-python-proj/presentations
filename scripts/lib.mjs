import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import matter from 'gray-matter'

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DECK_RE = /^(lesson|topic)-.+\.md$/i

export function listDecks() {
  return fs
    .readdirSync(ROOT)
    .filter((file) => DECK_RE.test(file))
    .sort()
    .map((file) => {
      const raw = fs.readFileSync(path.join(ROOT, file), 'utf8')
      const { data } = matter(raw)
      return {
        file,
        slug: file.replace(/\.md$/, ''),
        kind: data.kind || (file.startsWith('lesson-') ? 'lesson' : 'topic'),
        data,
      }
    })
    .filter((deck) => !deck.data.draft)
}

export function shuffledCovers() {
  const covers = fs.readdirSync(path.join(ROOT, 'public', 'covers'), { withFileTypes: true })
    .filter((entry) => entry.isFile() && /\.svg$/i.test(entry.name))
    .map((entry) => `/covers/${encodeURIComponent(entry.name)}`)

  if (!covers.length) {
    throw new Error('Для случайных обложек добавьте хотя бы один SVG в public/covers/.')
  }

  for (let i = covers.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const cover = covers[i]
    covers[i] = covers[j]
    covers[j] = cover
  }

  return covers
}

export function basePath() {
  const override = process.env.BASE_PATH
  if (override) return normalizeBase(override)

  const repo = (process.env.GITHUB_REPOSITORY || '').split('/')[1]
  if (!repo || repo.endsWith('.github.io')) return '/'
  return `/${repo}/`
}

export function normalizeBase(value) {
  const trimmed = String(value).trim().replace(/^\/+|\/+$/g, '')
  return trimmed ? `/${trimmed}/` : '/'
}

export function esc(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

export function byOrder(a, b) {
  const ao = Number(a.data.order ?? 0)
  const bo = Number(b.data.order ?? 0)
  if (ao !== bo) return ao - bo
  return (a.data.title || a.file).localeCompare(b.data.title || b.file, 'ru')
}
