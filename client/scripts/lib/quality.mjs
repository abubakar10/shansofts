// Prerender-time quality gate. Runs on the final HTML of every route and prints a summary table.
// Errors fail the build; warnings are printed only (set GEO_QC_STRICT=1 to fail on warnings too).
import { decodeEntities } from './markdown.mjs'

export const TITLE_MAX = 60
export const DESC_MIN = 120
export const DESC_MAX = 165
export const WORDS_MIN = 300

const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\b${name}="([^"]*)"`, 'i'))
  return m ? decodeEntities(m[1]) : null
}

// kind: 'service' | 'location' | 'blog' | 'core'
export function checkPage({ route, kind, html, words }) {
  const issues = []
  const err = (msg) => issues.push({ level: 'error', msg })
  const warn = (msg) => issues.push({ level: 'warn', msg })

  const titles = [...html.matchAll(/<title\b[^>]*>([\s\S]*?)<\/title>/gi)].map((m) => decodeEntities(m[1]).trim())
  const title = titles[0] ?? ''
  if (titles.length === 0) err('missing <title>')
  if (titles.length > 1) err(`${titles.length} <title> tags`)
  if (titles.length && !title) err('empty <title>')
  if (title.length > TITLE_MAX) warn(`title ${title.length} chars > ${TITLE_MAX}`)

  const descTags = (html.match(/<meta\b[^>]*>/gi) || []).filter((t) => /\bname="description"/i.test(t))
  const desc = descTags.length ? attr(descTags[0], 'content') ?? '' : ''
  if (descTags.length === 0) err('missing meta description')
  if (descTags.length > 1) err(`${descTags.length} meta descriptions`)
  if (descTags.length && (desc.length < DESC_MIN || desc.length > DESC_MAX)) {
    warn(`description ${desc.length} chars outside ${DESC_MIN}-${DESC_MAX}`)
  }

  const h1 = (html.match(/<h1[\s>]/gi) || []).length
  if (h1 !== 1) err(`${h1} <h1> elements (need 1)`)

  const canon = (html.match(/<link\b[^>]*rel="canonical"[^>]*>/gi) || []).length
  if (canon === 0) err('missing canonical')
  if (canon > 1) err(`${canon} canonical links`)

  let ldCount = 0
  for (const m of html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    ldCount++
    try {
      JSON.parse(m[1])
    } catch (e) {
      err(`invalid JSON-LD block ${ldCount}: ${e.message}`)
    }
  }

  if (ldCount === 0) warn('no application/ld+json block in static HTML')
  if (kind !== 'core' && words < WORDS_MIN) warn(`body ${words} words < ${WORDS_MIN}`)

  return { route, kind, title, titleLen: title.length, descLen: desc.length, h1, words, canon, ld: ldCount, issues }
}

// Duplicate titles are checked across pages, after every page has been measured.
export function checkDuplicateTitles(results) {
  const seen = new Map()
  for (const r of results) {
    if (!r.title) continue
    if (!seen.has(r.title)) seen.set(r.title, [])
    seen.get(r.title).push(r.route)
  }
  for (const [t, routes] of seen) {
    if (routes.length > 1) {
      for (const r of results.filter((x) => routes.includes(x.route))) {
        r.issues.push({ level: 'error', msg: `duplicate title "${t}" (${routes.join(', ')})` })
      }
    }
  }
}

export function printSummary(results) {
  const W = Math.max(5, ...results.map((r) => r.route.length)) + 2
  const pad = (s, n) => String(s).padEnd(n)
  const cols = (route, t, d, h, w, c, l, st) =>
    `${pad(route, W)}${pad(t, 7)}${pad(d, 7)}${pad(h, 5)}${pad(w, 7)}${pad(c, 7)}${pad(l, 5)}${st}`
  const rows = results.map((r) => {
    const bad = r.issues.some((i) => i.level === 'error')
    const warnFlag = !bad && r.issues.length ? 'warn' : bad ? 'FAIL' : 'ok'
    return cols(r.route, r.titleLen, r.descLen, r.h1, r.words, r.canon, r.ld, warnFlag)
  })
  const header = cols('route', 'title', 'desc', 'h1', 'words', 'canon', 'ld', 'status')
  console.log(`[qc] ${results.length} pages`)
  console.log(header)
  console.log(rows.join('\n'))

  const flagged = results.filter((r) => r.issues.length)
  for (const r of flagged) {
    for (const i of r.issues) console.log(`[qc] ${i.level.toUpperCase()} ${r.route}: ${i.msg}`)
  }
  const errors = results.flatMap((r) => r.issues.filter((i) => i.level === 'error'))
  const warnings = results.flatMap((r) => r.issues.filter((i) => i.level === 'warn'))
  console.log(`[qc] ${errors.length} error(s), ${warnings.length} warning(s)`)
  const strict = process.env.GEO_QC_STRICT === '1'
  return { errors: errors.length, warnings: warnings.length, failed: errors.length > 0 || (strict && warnings.length > 0) }
}
