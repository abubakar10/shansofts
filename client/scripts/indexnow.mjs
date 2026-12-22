// Submits every URL in dist/sitemap.xml to IndexNow (Bing, Yandex, Seznam, Naver and others).
// Usage: npm run indexnow            (submits)
//        node scripts/indexnow.mjs --dry-run   (prints counts, sends nothing)
// The key file public/<key>.txt is copied to dist/ by the Vite build; keyLocation must be live first.
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const clientRoot = resolve(here, '..')
const distDir = join(clientRoot, 'dist')
const HOST = 'shansofts.com'
const ENDPOINT = 'https://api.indexnow.org/indexnow'
const BATCH = 10000 // IndexNow protocol limit per request
const dryRun = process.argv.includes('--dry-run')

const keyFile = readdirSync(join(clientRoot, 'public')).find((f) => /^[a-f0-9]{32}\.txt$/.test(f))
if (!keyFile) throw new Error('No IndexNow key file (32 hex chars .txt) in client/public')
const key = keyFile.replace(/\.txt$/, '')
const keyOnDisk = readFileSync(join(clientRoot, 'public', keyFile), 'utf8').trim()
if (keyOnDisk !== key) throw new Error(`Key file ${keyFile} must contain only its key`)

const sitemapPath = join(distDir, 'sitemap.xml')
if (!existsSync(sitemapPath)) throw new Error('dist/sitemap.xml missing: run npm run build first')
const xml = readFileSync(sitemapPath, 'utf8')
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => m[1].replace(/&amp;/g, '&'))
  .filter((u) => new URL(u).host === HOST)
const unique = [...new Set(urls)]
if (!unique.length) throw new Error('No shansofts.com URLs found in sitemap')

const batches = []
for (let i = 0; i < unique.length; i += BATCH) batches.push(unique.slice(i, i + BATCH))
console.log(`[indexnow] ${unique.length} URLs in ${batches.length} batch(es) for ${HOST}`)

if (dryRun) {
  console.log(`[indexnow] dry run: keyLocation https://${HOST}/${keyFile}`)
  process.exit(0)
}

for (const [n, batch] of batches.entries()) {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key, keyLocation: `https://${HOST}/${keyFile}`, urlList: batch }),
  })
  // 200 = accepted, 202 = received pending key verification; both are success for the protocol.
  console.log(`[indexnow] batch ${n + 1}/${batches.length}: HTTP ${res.status} (${batch.length} URLs)`)
  if (res.status !== 200 && res.status !== 202) {
    console.error(await res.text())
    process.exitCode = 1
    break
  }
}
