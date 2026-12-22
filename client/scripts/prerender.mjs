// Post-build step: renders every public route with the SSR bundle built from
// scripts/entry-server.jsx and writes static HTML into dist/, plus 404.html,
// sitemap.xml and llms.txt. Run automatically by `npm run build`.
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const clientRoot = resolve(here, '..')
const distDir = join(clientRoot, 'dist')
const ssrDir = join(clientRoot, 'dist-ssr')
const ssrEntry = join(ssrDir, 'entry-server.js')

if (!existsSync(ssrEntry)) throw new Error(`SSR bundle missing: ${ssrEntry}`)
const templatePath = join(distDir, 'index.html')
const template = readFileSync(templatePath, 'utf8')
if (!template.includes('<div id="root"></div>')) throw new Error('Unexpected index.html shape: no empty #root')

const { getRoutes, render, REGIONAL_ALTERNATES, REGIONAL_PATHS, SITE_ORIGIN, services, locationList, blogPosts } =
  await import(pathToFileURL(ssrEntry).href)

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
const clusterPaths = new Set([...REGIONAL_PATHS, '/'])

const routes = getRoutes()
const written = []

for (const { path } of routes) {
  const file = path === '/' ? templatePath : join(distDir, path.slice(1), 'index.html')
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, renderPage(path))
  written.push(path)
}

// 404: real 404 status is served by Vercel when it finds dist/404.html.
writeFileSync(join(distDir, '404.html'), renderPage('/__not-found__'))

// sitemap.xml with regional hreflang alternates.
const alternates = REGIONAL_ALTERNATES.map(
  (c) => `    <xhtml:link rel="alternate" hreflang="${c.hreflang}" href="${c.href}" />`,
).join('\n')
const urls = routes.map(({ path, lastmod }) => {
  const lines = [`    <loc>${urlOf(path)}</loc>`]
  if (lastmod) lines.push(`    <lastmod>${lastmod}</lastmod>`)
  if (clusterPaths.has(path)) lines.push(alternates)
  return `  <url>\n${lines.join('\n')}\n  </url>`
})
writeFileSync(
  join(distDir, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`,
)

// llms.txt generated from the same data modules.
const byPath = (p) => locationList.find((l) => l.path === p)
const marketLine = (p) => {
  const l = byPath(p)
  return l ? `- [${l.shortName || l.name}](${urlOf(l.path)}): ${l.headline}` : null
}
const primaryMarkets = ['/usa', '/uk', '/australia', '/europe'].map(marketLine).filter(Boolean)
const secondaryMarkets = ['/uae', '/pakistan'].map(marketLine).filter(Boolean)
const llms = [
  '# Shansofts',
  '',
  '> Shansofts is an IT consulting and software development company. We build custom software, web applications, mobile apps, cloud and DevOps infrastructure, and AI solutions for startups and enterprises in the USA, UK, Australia and Europe.',
  '',
  'Contact: info@shansofts.com. Remote-first team. Main site: https://shansofts.com',
  '',
  '## Services',
  ...services.map((s) => `- [${s.title}](${urlOf(`/services/${s.slug}`)}): ${s.short}`),
  '',
  '## Markets',
  ...primaryMarkets,
  '',
  '## Secondary markets',
  ...secondaryMarkets,
  '',
  '## Blog',
  ...blogPosts.map((p) => `- [${p.title}](${urlOf(`/blog/${p.slug}`)})`),
  '',
  '## Company',
  `- [About](${urlOf('/about')})`,
  `- [Portfolio](${urlOf('/portfolio')})`,
  `- [Contact](${urlOf('/contact')})`,
  '',
].join('\n')
writeFileSync(join(distDir, 'llms.txt'), llms)

rmSync(ssrDir, { recursive: true, force: true })
console.log(`[prerender] ${written.length} routes + 404 written to dist/ (sitemap: ${urls.length} urls)`)
