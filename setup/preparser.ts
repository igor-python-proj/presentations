import { definePreparserSetup } from '@slidev/types'
import { shuffledCovers } from '../scripts/lib.mjs'

let devCover: string | undefined

export default definePreparserSetup(({ headmatter }) => {
  if (headmatter.background !== 'random') return []

  const cover = process.env.SLIDEV_LESSON_COVER ?? (devCover ??= shuffledCovers()[0])

  return [{
    transformSlide(_content, frontmatter) {
      if (frontmatter.background === 'random') frontmatter.background = cover
    },
  }]
})
