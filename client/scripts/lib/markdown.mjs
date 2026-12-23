// Dependency-free HTML -> Markdown for the prerendered <main> element.
// Input is the SSR markup React emits (well-formed, double-quoted attributes), so regex passes are enough.

const ENTITY_MAP = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ',
  mdash: '—', ndash: '–', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”',
  hellip: '…', middot: '·', bull: '•', times: '×', copy: '©', reg: '®', trade: '™',
  rarr: '→', larr: '←', check: '✓',
}

export function decodeEntities(s) {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
    if (e[0] === '#') {
      const code = e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10)
      return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : m
    }
    return ENTITY_MAP[e.toLowerCase()] ?? m
  })
}

const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\b${name}="([^"]*)"`, 'i'))
  return m ? decodeEntities(m[1]) : null
}

const stripTags = (s) => s.replace(/<[^>]+>/g, '')

// Inline-level conversion (links, emphasis, code, images). Keeps newlines untouched.
function convertInline(html, origin) {
  // Inline pills/badges and buttons are adjacent in the markup; keep their words apart.
  let s = html.replace(/<\/(span|small|label|a)>/gi, (m) => `${m} `)
  s = s.replace(/<br\s*\/?>/gi, ' ')
  s = s.replace(/<img\b[^>]*>/gi, (tag) => {
    const alt = attr(tag, 'alt')
    const src = attr(tag, 'src')
    return alt && src ? `![${alt}](${absolute(src, origin)})` : ''
  })
  s = s.replace(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi, (_, attrs, inner) => {
    const text = stripTags(inner).replace(/\s+/g, ' ').trim()
    const href = attr(`<a ${attrs}`, 'href')
    if (!text) return ''
    if (!href || /^(javascript:|#)/i.test(href)) return text
    if (/^(mailto|tel):/i.test(href)) return `[${text}](${href})`
    return `[${text}](${absolute(href, origin)})`
  })
  s = s.replace(/<(strong|b)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_, _t, inner) => {
    const t = stripTags(inner).replace(/\s+/g, ' ').trim()
    return t ? `**${t}**` : ''
  })
  s = s.replace(/<(em|i)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_, _t, inner) => {
    const t = stripTags(inner).replace(/\s+/g, ' ').trim()
    return t ? `*${t}*` : ''
  })
  s = s.replace(/<code\b[^>]*>([\s\S]*?)<\/code>/gi, (_, inner) => {
    const t = decodeEntities(stripTags(inner)).trim()
    return t ? `\`${t}\`` : ''
  })
  return decodeEntities(stripTags(s))
}

const oneLine = (s) => s.replace(/\s+/g, ' ').trim()

function listToMarkdown(type, inner, origin) {
  const items = inner.split(/<li\b[^>]*>/i).slice(1)
  const lines = items
    .map((part) => oneLine(convertInline(part.replace(/<\/li>/gi, ''), origin)))
    .filter(Boolean)
    .map((text, i) => (type.toLowerCase() === 'ol' ? `${i + 1}. ${text}` : `- ${text}`))
  return lines.length ? `\n\n${lines.join('\n')}\n\n` : ''
}

function tableToMarkdown(html, origin) {
  const rows = [...html.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)].map((r) =>
    [...r[1].matchAll(/<t[hd]\b[^>]*>([\s\S]*?)<\/t[hd]>/gi)].map((c) =>
      oneLine(convertInline(c[1], origin)).replace(/\|/g, '\\|'),
    ),
  )
  if (!rows.length) return ''
  const width = Math.max(...rows.map((r) => r.length))
  const pad = (r) => [...r, ...Array(width - r.length).fill('')]
  const out = [`| ${pad(rows[0]).join(' | ')} |`, `| ${Array(width).fill('---').join(' | ')} |`]
  rows.slice(1).forEach((r) => out.push(`| ${pad(r).join(' | ')} |`))
  return `\n\n${out.join('\n')}\n\n`
}

function absolute(href, origin) {
  if (!origin || /^[a-z]+:/i.test(href) || href.startsWith('//')) return href
  return href.startsWith('/') ? `${origin}${href}` : href
}

// Converts an HTML fragment to Markdown. `origin` turns root-relative links into absolute URLs.
export function htmlToMarkdown(html, { origin } = {}) {
  let s = html
  s = s.replace(/<!--[\s\S]*?-->/g, '')
  s = s.replace(/<(script|style|svg|button|form|noscript|template|iframe|video|audio|nav)\b[\s\S]*?<\/\1>/gi, '')

  s = s.replace(/<table\b[\s\S]*?<\/table>/gi, (t) => tableToMarkdown(t, origin))
  s = s.replace(/<pre\b[^>]*>([\s\S]*?)<\/pre>/gi, (_, inner) => {
    const code = decodeEntities(stripTags(inner)).replace(/\n+$/, '')
    return `\n\n\`\`\`\n${code}\n\`\`\`\n\n`
  })
  s = s.replace(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi, (_, n, inner) => {
    const t = oneLine(convertInline(inner, origin))
    return t ? `\n\n${'#'.repeat(Number(n))} ${t}\n\n` : ''
  })
  s = s.replace(/<blockquote\b[^>]*>([\s\S]*?)<\/blockquote>/gi, (_, inner) => {
    const t = oneLine(convertInline(inner.replace(/<\/?p\b[^>]*>/gi, ' '), origin))
    return t ? `\n\n> ${t}\n\n` : ''
  })

  // Innermost-first so nested lists flatten instead of breaking the outer match.
  const listRe = /<(ul|ol)\b[^>]*>((?:(?!<\/?(?:ul|ol)\b)[\s\S])*?)<\/\1>/i
  while (listRe.test(s)) s = s.replace(listRe, (_, type, inner) => listToMarkdown(type, inner, origin))

  s = s.replace(/<hr\b[^>]*>/gi, '\n\n---\n\n')
  s = s.replace(/<\/?(p|div|section|article|figure|figcaption|dl|dt|dd|details|summary|header|footer|tr|li|ul|ol|main|aside)\b[^>]*>/gi, '\n\n')
  s = s.replace(/<br\s*\/?>/gi, '\n')

  s = convertInline(s, origin)
  const lines = s
    .split('\n')
    .map((l) => l.replace(/[^\S\n]+/g, ' ').replace(/ ([,.;:!?%)\]])/g, '$1').trim())
  return lines.join('\n').replace(/\n{3,}/g, '\n\n').trim()
}

// Visible words in a Markdown string (link URLs and markup symbols excluded).
export function countWords(md) {
  return md
    .replace(/\]\([^)]*\)/g, ']')
    .split(/\s+/)
    .filter((t) => /[\p{L}\p{N}]/u.test(t)).length
}
