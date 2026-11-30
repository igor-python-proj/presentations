import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { ROOT, basePath, listDecks, shuffledCovers } from './lib.mjs'

const local = process.argv.includes('--local')
const base = local ? '/' : basePath()
const dist = path.join(ROOT, 'dist')
const cli = path.join(ROOT, 'node_modules', '@slidev', 'cli', 'bin', 'slidev.mjs')
const decks = listDecks()

if (!decks.length) {
  console.error('Не найдено ни одной колоды: добавьте lesson-*.md или topic-*.md в корень проекта.')
  process.exit(1)
}

if (!fs.existsSync(cli)) {
  console.error('Не найден @slidev/cli. Сначала выполните npm install.')
  process.exit(1)
}

const covers = decks.some((deck) => deck.data.background === 'random') ? shuffledCovers() : []
let coverIndex = 0

fs.rmSync(dist, { recursive: true, force: true })
fs.mkdirSync(dist, { recursive: true })

console.log(`Сборка ${decks.length} колод(ы), base = ${base}\n`)

for (const deck of decks) {
  const out = path.join(dist, deck.slug)
  const deckBase = `${base}${deck.slug}/`
  const cover = deck.data.background === 'random' ? covers[coverIndex++ % covers.length] : undefined

  console.log(`▶ ${deck.file} → ${path.relative(ROOT, out)} (${deckBase})`)

  const result = spawnSync(
    process.execPath,
    [cli, 'build', deck.file, '--out', out, '--base', deckBase, '--router-mode', 'hash'],
    { cwd: ROOT, stdio: 'inherit', env: { ...process.env, SLIDEV_LESSON_COVER: cover } },
  )

  if (result.status !== 0) {
    console.error(`\n✗ Не удалось собрать ${deck.file}`)
    process.exit(result.status || 1)
  }
}

const index = spawnSync(process.execPath, [path.join(ROOT, 'scripts', 'build-index.mjs')], {
  cwd: ROOT,
  stdio: 'inherit',
})

if (index.status !== 0) process.exit(index.status || 1)

fs.writeFileSync(path.join(dist, '.nojekyll'), '')
console.log(`\n✓ Готово: dist/ — ${decks.length} колод(ы) и index.html`)
