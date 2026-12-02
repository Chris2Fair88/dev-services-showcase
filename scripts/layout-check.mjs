// Checks that every .service-card in the built dist/ pages is wide enough
// at a 1280px desktop viewport. Reads the actual cascade from src/index.css
// (rather than a real browser, since no browser-automation dependency is
// installed) so it genuinely catches a regression like .services-grid--single
// losing its grid-template-columns override and falling back to the base
// 3-column grid for a single card.
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '..')
const distDir = path.join(root, 'dist')
const cssPath = path.join(root, 'src', 'index.css')

const VIEWPORT_WIDTH = 1280
const GRID_GAP_FALLBACK = 24
const MIN_CARD_WIDTH = 220

const css = readFileSync(cssPath, 'utf8')

// Extracts the declaration block of the first rule whose selector list
// contains exactly this one bare class (e.g. ".foo", not ".foo.bar" or
// ".foo .baz"), ignoring any @media-wrapped copy, so each call reflects
// that selector's own unconditional (desktop, 1280px) declarations.
function ruleBodyFor(selector) {
  const re = new RegExp(`(^|[^.\\w-])${selector.replace('.', '\\.')}\\s*\\{([^}]*)\\}`, 'm')
  const match = css.match(re)
  return match ? match[2] : ''
}

function declaration(body, prop) {
  const re = new RegExp(`(^|;|\\{)\\s*${prop}\\s*:\\s*([^;}]+)`)
  const match = body.match(re)
  return match ? match[2].trim() : null
}

function parsePx(value) {
  if (!value) return null
  const match = value.match(/([\d.]+)px/)
  return match ? Number(match[1]) : null
}

// Counts grid tracks in a grid-template-columns value: repeat(N, ...) counts
// as N, otherwise each top-level (paren-depth-0) whitespace-separated piece
// is one track (so "minmax(0, 1fr)" is 1 track, "1fr 1fr 1fr" is 3).
function countColumns(value) {
  if (!value) return 1
  const repeatMatch = value.match(/^repeat\(\s*(\d+)\s*,/)
  if (repeatMatch) return Number(repeatMatch[1])
  let depth = 0
  let pieceCount = 0
  let inPiece = false
  for (const ch of value) {
    if (ch === '(') depth += 1
    if (ch === ')') depth -= 1
    if (depth === 0 && /\s/.test(ch)) {
      inPiece = false
    } else if (!inPiece) {
      inPiece = true
      pieceCount += 1
    }
  }
  return Math.max(1, pieceCount)
}

const containerBody = ruleBodyFor('.container')
const containerMaxWidth = parsePx(declaration(containerBody, 'max-width')) ?? 1100
const containerPaddingDecl = declaration(containerBody, 'padding') || ''
const containerPaddingPx = parsePx(containerPaddingDecl.split(/\s+/)[1] ?? containerPaddingDecl) ?? 24

const baseGridBody = ruleBodyFor('.services-grid')
const baseColumnsValue = declaration(baseGridBody, 'grid-template-columns')
const baseGap = parsePx(declaration(baseGridBody, 'gap')) ?? GRID_GAP_FALLBACK

const singleGridBody = ruleBodyFor('.services-grid--single')
const singleColumnsValue = declaration(singleGridBody, 'grid-template-columns')
const singleMaxWidth = parsePx(declaration(singleGridBody, 'max-width'))

function containerContentWidth() {
  const containerWidth = Math.min(VIEWPORT_WIDTH, containerMaxWidth)
  return containerWidth - containerPaddingPx * 2
}

function cardWidthFor(isSingle, cardCount) {
  const content = containerContentWidth()
  // CSS cascade: .services-grid--single is declared after .services-grid
  // in the stylesheet, so for any property it sets, its value wins over
  // the base rule (equal specificity, later source order).
  const effectiveColumnsValue = isSingle && singleColumnsValue ? singleColumnsValue : baseColumnsValue
  const trackWidth = isSingle && singleMaxWidth ? Math.min(singleMaxWidth, content) : content
  // A grid-template-columns track list creates that many tracks regardless
  // of how many cards actually occupy them (no auto-fit/auto-fill is used
  // in this codebase), so columns is NOT clamped to cardCount here.
  const columns = countColumns(effectiveColumnsValue)
  if (columns <= 1) return trackWidth
  return (trackWidth - baseGap * (columns - 1)) / columns
}

const pagesToCheck = ['services/index.html', 'seo/index.html', 'ai/index.html']
const failures = []
let totalGridsChecked = 0

for (const pagePath of pagesToCheck) {
  const filePath = path.join(distDir, pagePath)
  if (!existsSync(filePath)) {
    failures.push(`${pagePath}: file not found at dist/${pagePath}`)
    continue
  }
  const html = readFileSync(filePath, 'utf8')

  const gridOpenRe = /<div class="services-grid( services-grid--single)?">/g
  let match
  while ((match = gridOpenRe.exec(html))) {
    const isSingle = Boolean(match[1])
    const afterOpen = match.index + match[0].length

    let depth = 1
    let cardCount = 0
    const tagRe = /<div\b[^>]*>|<\/div>/g
    tagRe.lastIndex = afterOpen
    let tagMatch
    while (depth > 0 && (tagMatch = tagRe.exec(html))) {
      const tag = tagMatch[0]
      if (tag === '</div>') {
        depth -= 1
      } else {
        depth += 1
        if (/class="service-card/.test(tag)) cardCount += 1
      }
    }

    if (cardCount === 0) continue
    totalGridsChecked += 1

    const width = cardWidthFor(isSingle, cardCount)
    if (width < MIN_CARD_WIDTH) {
      failures.push(
        `${pagePath}: a .services-grid${isSingle ? '--single' : ''} with ${cardCount} card(s) ` +
        `computes to ${width.toFixed(1)}px per card at ${VIEWPORT_WIDTH}px wide (minimum ${MIN_CARD_WIDTH}px)`
      )
    }
  }
}

if (totalGridsChecked === 0) {
  console.error('layout-check found no .services-grid sections to check; update its extraction markers.')
  process.exit(1)
}

if (failures.length > 0) {
  console.error('layout-check failed:')
  for (const f of failures) console.error(`  - ${f}`)
  process.exit(1)
}

console.log(`layout-check passed (${totalGridsChecked} grid(s) checked at ${VIEWPORT_WIDTH}px)`)
