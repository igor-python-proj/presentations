import { spawnSync } from 'node:child_process'
import path from 'node:path'
import { ROOT, listDecks } from './lib.mjs'

const decks = listDecks()
const arg = process.argv[2]
let deck

if (arg) {
  const needle = arg.replace(/\.md$/i, '')
  const matches = decks.filter(
    (item) => item.file === arg || item.slug === needle || item.slug.includes(needle),
  )

  if (matches.length === 1) {
    deck = matches[0]
  } else if (matches.length > 1) {
    console.error(`Несколько колод подходят под «${arg}»:`)
    for (const item of matches) console.error(`  ${item.file}`)
    process.exit(1)
  }
} else {
  deck = decks.find((item) => item.kind === 'lesson') || decks[0]
}

if (!deck) {
  console.error('Колода не найдена. Доступные колоды:')
  for (const item of decks) console.error(`  ${item.file}`)
  process.exit(1)
}

const cli = path.join(ROOT, 'node_modules', '@slidev', 'cli', 'bin', 'slidev.mjs')
console.log(`\n▶ ${deck.file}\n`)

const result = spawnSync(process.execPath, [cli, deck.file, '--open'], {
  cwd: ROOT,
  stdio: 'inherit',
})

process.exit(result.status || 0)
