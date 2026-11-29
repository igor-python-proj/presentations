import { chromium } from 'playwright-core'
import { listDecks } from './lib.mjs'
import { startServer } from './serve.mjs'

const VIEWPORTS = [
  { width: 1280, height: 720 },
  { width: 1366, height: 768 },
  { width: 1920, height: 1080 },
]

async function launch() {
  for (const channel of ['chrome', 'msedge']) {
    try {
      return await chromium.launch({ channel })
    } catch {
      // пробуем следующий установленный браузер
    }
  }
  return chromium.launch()
}

async function activeState(page) {
  return page.evaluate(() => {
    const active = document.querySelector('.slidev-page-active')
    if (!active) return { no: null }

    const rect = active.getBoundingClientRect()
    const nodes = [
      ...active.querySelectorAll('h1,h2,h3,h4,h5,h6,p,li,pre,table,blockquote,img,svg'),
    ]

    const visible = (el) => {
      let current = el
      while (current && current !== active) {
        const style = getComputedStyle(current)
        if (style.display === 'none' || style.visibility === 'hidden') return false
        if (Number.parseFloat(style.opacity) === 0) return false
        current = current.parentElement
      }
      return true
    }

    let bottom = 0
    let right = 0
    for (const node of nodes) {
      if (!visible(node)) continue
      const box = node.getBoundingClientRect()
      if (box.width === 0 && box.height === 0) continue
      bottom = Math.max(bottom, box.bottom)
      right = Math.max(right, box.right)
    }

    const pre = [...active.querySelectorAll('pre')]
      .filter(visible)
      .map((node) => node.scrollWidth - node.clientWidth)
      .filter((value) => value > 2)

    return {
      no: active.getAttribute('data-slidev-no'),
      overflowY: Math.round((bottom - rect.bottom) * 10) / 10,
      overflowX: Math.round((right - rect.right) * 10) / 10,
      documentX: Math.round(document.documentElement.scrollWidth - window.innerWidth),
      pre,
    }
  })
}

async function go(page, n) {
  await page.evaluate((value) => {
    location.hash = `#/${value}?clicks=99`
  }, n)
  await page.waitForTimeout(180)
  return activeState(page)
}

async function findTotal(page) {
  for (let n = 1; n <= 100; n++) {
    const state = await go(page, n)
    if (n > 1 && state.no === '1') return n - 1
    if (!state.no) return 0
  }
  return 100
}

function report(deck, viewport, slide, state) {
  const issues = []
  if (state.overflowY > 2) issues.push(`вертикаль +${state.overflowY}px`)
  if (state.overflowX > 2) issues.push(`горизонталь +${state.overflowX}px`)
  if (state.documentX > 2) issues.push(`документ +${state.documentX}px`)
  if (state.pre.length) issues.push(`pre +${Math.max(...state.pre)}px`)
  if (!issues.length) return false

  console.log(`    ✗ ${viewport.width}×${viewport.height}, слайд #${slide}: ${issues.join(', ')}`)
  return true
}

const { server, url } = await startServer({ port: 0 })
const browser = await launch()
let failed = 0

try {
  const decks = listDecks()
  if (!decks.length) {
    console.error('Нет колод для проверки.')
    process.exitCode = 1
  }

  for (const deck of decks) {
    const deckUrl = `${url}${deck.slug}/`
    const page = await browser.newPage({ viewport: VIEWPORTS[0] })
    await page.emulateMedia({ reducedMotion: 'reduce' })

    await page.goto(`${deckUrl}#/1?clicks=99`, { waitUntil: 'networkidle' })
    await page.addStyleTag({
      content: '*,*::before,*::after{transition:none!important;animation:none!important}',
    })
    await page.waitForTimeout(400)

    const total = await findTotal(page)
    if (!total) {
      failed += 1
      console.log(`\n✗ ${deck.slug}: не удалось определить количество слайдов`)
      await page.close()
      continue
    }

    console.log(`\n${deck.slug} — ${total} слайдов`)
    let deckFailed = 0

    for (const viewport of VIEWPORTS) {
      await page.setViewportSize(viewport)
      await page.waitForTimeout(120)
      let viewportFailed = 0

      for (let n = 1; n <= total; n++) {
        const state = await go(page, n)
        if (state.no !== String(n)) {
          viewportFailed += 1
          console.log(`    ✗ ${viewport.width}×${viewport.height}, слайд #${n}: не открылся`)
          continue
        }
        if (report(deck, viewport, n, state)) viewportFailed += 1
      }

      if (!viewportFailed) {
        console.log(`    ✓ ${viewport.width}×${viewport.height}`)
      } else {
        deckFailed += viewportFailed
      }
    }

    if (deckFailed) failed += 1
    await page.close()
  }
} finally {
  await browser.close()
  server.close()
}

if (failed) {
  console.error(`\n✗ Проблемы в ${failed} колодах(е)`)
  process.exitCode = 1
} else {
  console.log('\n✓ Все колоды в порядке')
}
