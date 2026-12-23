// Post-build step: renders every public route with the SSR bundle built from
// scripts/entry-server.jsx and writes static HTML into dist/, plus 404.html, sitemap.xml,
// llms.txt, llms-full.txt and a Markdown twin (<route>.md) per page. Then runs the quality gate.
// Run automatically by `npm run build`.
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { htmlToMarkdown, countWords } from './lib/markdown.mjs'
import { checkPage, checkDuplicateTitles, printSummary } from './lib/quality.mjs'

const here = dirname(fileURLToPath(import.meta.url))
const clientRoot = resolve(here, '..')
const distDir = join(clientRoot, 'dist')
const ssrDir = join(clientRoot, 'dist-ssr')
const ssrEntry = join(ssrDir, 'entry-server.js')

if (!existsSync(ssrEntry)) throw new Error(`SSR bundle missing: ${ssrEntry}`)
const templatePath = join(distDir, 'index.html')
const template = readFileSync(templatePath, 'utf8')
if (!template.includes('<div id="root"></div>')) throw new Error('Unexpected index.html shape: no empty #root')

const { getRoutes, render, REGIONAL_ALTERNATES, SITE_ORIGIN, services, locationList, blogPosts } =
  await import(pathToFileURL(ssrEntry).href)

// Markets that exist on the site. Anything else in the data (or the router) is dropped from
// sitemap, llms.txt and the rendered output.
// /pakistan is a secondary market (single page targeting Pakistan), listed last everywhere.
const MARKETS = [
  { path: '/usa', hreflang: 'en-US' },
  { path: '/uk', hreflang: 'en-GB' },
  { path: '/australia', hreflang: 'en-AU' },
  { path: '/europe', hreflang: 'en-IE' },
  { path: '/pakistan', hreflang: 'en-PK', secondary: true },
]
const MARKET_PATHS = MARKETS.map((m) => m.path)
const HREFLANG_SET = [...MARKETS.map((m) => ({ hreflang: m.hreflang, href: `${SITE_ORIGIN}${m.path}` })), { hreflang: 'x-default', href: `${SITE_ORIGIN}/` }]
const EXCLUDED_PATHS = new Set(['/uae'])
const locationPaths = new Set(locationList.map((l) => l.path))

// Head tags that react-helmet-async owns on every page. Template copies are removed so
// each page ends up with exactly one title, one canonical and one set of social tags.
const MANAGED_META = /^(description|keywords|author|robots|googlebot|geo\.region|theme-color|(og|twitter|article):[\w:.-]+)$/i

function buildHead(helmet) {
  const title = helmet.title.toString()
  const meta = helmet.meta.toString()
  const link = helmet.link.toString()
  const script = helmet.script.toString()
  let head = template

  // index.html fallbacks are tagged data-seo-default; drop them wherever Helmet supplies the head.
  if (title) head = head.replace(/<title\b[^>]*data-seo-default[^>]*>[\s\S]*?<\/title>/gi, '').replace(/<title>[\s\S]*?<\/title>/i, '')
  if (link) head = head.replace(/<link\b[^>]*data-seo-default[^>]*>/gi, '')
  if (link.includes('rel="canonical"')) head = head.replace(/<link\b[^>]*rel="canonical"[^>]*>/gi, '')
  if (meta) {
    head = head.replace(/<meta\b[^>]*>/gi, (tag) => {
      if (/\bdata-seo-default\b/.test(tag)) return ''
      const m = tag.match(/\b(?:name|property)="([^"]+)"/i)
      return m && MANAGED_META.test(m[1]) ? '' : tag
    })
  }
  if (script.includes('application/ld+json')) {
    head = head.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/gi, '')
  }

  const tags = [title, meta, link, script].filter(Boolean).join('\n    ')
  return head.replace('</head>', `    ${tags}\n  </head>`)
}

function renderPage(url) {
  const { html, helmet } = render(url)
  const page = buildHead(helmet).replace('<div id="root"></div>', `<div id="root">${html}</div>`)
  if (!page.includes(`<div id="root">`) || page.includes('<div id="root"></div>')) {
    throw new Error(`Failed to inject markup for ${url}`)
  }
  return page
}

const urlOf = (path) => (path === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${path}`)
const mdPathOf = (path) => (path === '/' ? '/index.md' : `${path}.md`)
const mdUrlOf = (path) => `${SITE_ORIGIN}${mdPathOf(path)}`
const escXml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const oneLine = (s = '') => String(s).replace(/\s+/g, ' ').trim()
const clip = (s, n = 180) => {
  const t = oneLine(s)
  return t.length > n ? `${t.slice(0, n - 1).replace(/\s+\S*$/, '')}…` : t
}
const kindOf = (path) => {
  if (path.startsWith('/services/')) return 'service'
  if (path.startsWith('/blog/')) return 'blog'
  if (locationPaths.has(path)) return 'location'
  return 'core'
}

const clusterPaths = new Set([...MARKET_PATHS, '/'])
// The hreflang set emitted by the SPA (utils/seo.js) must match the sitemap set.
const spaSet = (REGIONAL_ALTERNATES || []).map((c) => `${c.hreflang}|${c.href}`).sort().join(',')
const ownSet = HREFLANG_SET.map((c) => `${c.hreflang}|${c.href}`).sort().join(',')
if (spaSet !== ownSet) console.warn('[prerender] WARN hreflang set in utils/seo.js differs from sitemap set')

const routes = getRoutes().filter(
  ({ path }) => !EXCLUDED_PATHS.has(path) && (!locationPaths.has(path) || MARKET_PATHS.includes(path)),
)
const pages = new Map()

for (const { path, lastmod } of routes) {
  const page = renderPage(path).replace(
    '</head>',
    `    <link rel="alternate" type="text/markdown" href="${mdUrlOf(path)}" title="Markdown version" />\n  </head>`,
  )

  const mainHtml = (page.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i) || [])[1] ?? ''
  const body = htmlToMarkdown(mainHtml, { origin: SITE_ORIGIN })
  const md = `> Source: ${urlOf(path)}\n\n${body}\n`
  const words = countWords(body)

  const file = path === '/' ? templatePath : join(distDir, path.slice(1), 'index.html')
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, page)
  writeFileSync(join(distDir, mdPathOf(path).slice(1)), md)
  pages.set(path, { page, md, words, lastmod, kind: kindOf(path) })
}

// 404: real 404 status is served by Vercel when it finds dist/404.html.
writeFileSync(join(distDir, '404.html'), renderPage('/__not-found__'))

// sitemap.xml: only routes that were actually written, with regional hreflang alternates and hero images.
const alternates = HREFLANG_SET.map(
  (c) => `    <xhtml:link rel="alternate" hreflang="${c.hreflang}" href="${c.href}" />`,
).join('\n')
const imageByPath = new Map([
  ...blogPosts.filter((p) => p.image).map((p) => [`/blog/${p.slug}`, { loc: p.image, title: p.title }]),
  ...locationList.filter((l) => l.image && MARKET_PATHS.includes(l.path)).map((l) => [l.path, { loc: l.image, title: l.headline }]),
])
const urlEntries = [...pages.entries()].map(([path, { lastmod }]) => {
  const lines = [`    <loc>${escXml(urlOf(path))}</loc>`]
  if (lastmod) lines.push(`    <lastmod>${lastmod}</lastmod>`)
  if (clusterPaths.has(path)) lines.push(alternates)
  const img = imageByPath.get(path)
  if (img) {
    lines.push(`    <image:image>\n      <image:loc>${escXml(img.loc)}</image:loc>\n      <image:title>${escXml(img.title)}</image:title>\n    </image:image>`)
  }
  return `  <url>\n${lines.join('\n')}\n  </url>`
})
writeFileSync(
  join(distDir, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urlEntries.join('\n')}\n</urlset>\n`,
)

// llms.txt (llmstxt.org): H1, blockquote summary, H2 sections of "- [title](url): note" links.
// Links point at the Markdown twins so agents get clean text.
const has = (p) => pages.has(p)
const locOf = (p) => locationList.find((l) => l.path === p)
const linkLine = (title, path, note) => `- [${title}](${mdUrlOf(path)})${note ? `: ${clip(note)}` : ''}`
const serviceLines = services.filter((s) => has(`/services/${s.slug}`)).map((s) => linkLine(s.title, `/services/${s.slug}`, s.short))
const marketLines = MARKETS.filter((m) => has(m.path) && locOf(m.path)).map((m) => {
  const l = locOf(m.path)
  return linkLine(`${l.shortName || l.name} (${l.name})${m.secondary ? ', secondary market' : ''}`, m.path, l.headline)
})
const guideLines = blogPosts.filter((p) => has(`/blog/${p.slug}`)).map((p) => linkLine(p.title, `/blog/${p.slug}`, p.description))
const companyLines = [
  ['About', '/about', 'Who Shansofts is, how the team works and the founder-led delivery model.'],
  ['Portfolio', '/portfolio', 'Case studies and delivered software projects.'],
  ['Contact', '/contact', 'Start a project or request a scoped estimate.'],
]
  .filter(([, path]) => has(path))
  .map(([title, path, note]) => linkLine(title, path, note))

const llms = [
  '# Shansofts',
  '',
  '> Shansofts is a remote-first software development company. We build custom software, web applications, mobile apps, cloud and DevOps infrastructure, and AI solutions for startups and enterprises in the USA, UK, Australia and Europe.',
  '',
  'Contact: info@shansofts.com. Main site: https://shansofts.com. Full text of every page: https://shansofts.com/llms-full.txt',
  '',
  '## Services',
  ...serviceLines,
  '',
  '## Markets',
  ...marketLines,
  '',
  '## Guides',
  ...guideLines,
  '',
  '## Company',
  ...companyLines,
  '',
].join('\n')
writeFileSync(join(distDir, 'llms.txt'), llms)

// llms-full.txt: the Markdown of every service, market page and guide, in that order.
const fullOrder = [
  ...services.map((s) => `/services/${s.slug}`),
  ...MARKET_PATHS,
  ...blogPosts.map((p) => `/blog/${p.slug}`),
].filter((p, i, arr) => has(p) && arr.indexOf(p) === i)
const fullSections = fullOrder.map((p) => `${pages.get(p).md.trimEnd()}\n`)
const llmsFull = [
  '# Shansofts: full site content',
  '',
  '> Plain-text Markdown of every service page, market page and guide on shansofts.com. Index: https://shansofts.com/llms.txt',
  '',
  ...fullSections.map((s) => `\n---\n\n${s}`),
].join('\n')
writeFileSync(join(distDir, 'llms-full.txt'), llmsFull)

rmSync(ssrDir, { recursive: true, force: true })

// Quality gate over the final HTML of every route.
const results = [...pages.entries()].map(([path, { page, words, kind }]) => checkPage({ route: path, kind, html: page, words }))
checkDuplicateTitles(results)
const summary = printSummary(results)

console.log(
  `[prerender] ${pages.size} routes + 404 written to dist/ (sitemap: ${urlEntries.length} urls, markdown twins: ${pages.size}, llms-full: ${fullOrder.length} docs)`,
)
if (summary.failed) {
  process.exitCode = 1
  throw new Error(`[qc] ${summary.errors} error(s), ${summary.warnings} warning(s): build failed`)
}
