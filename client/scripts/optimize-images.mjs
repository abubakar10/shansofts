// Downloads the content photos listed in IMAGES, resizes them and writes WebP
// into public/images/<section>/<slug>.webp (1200px) and <slug>-640.webp (640px).
// Run: node scripts/optimize-images.mjs            (all entries)
//      node scripts/optimize-images.mjs blog/foo   (one entry by out path)
// Sources: Unsplash (free licence, no attribution required). Every URL was viewed before use.
import { mkdir, stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'public', 'images')
const QUALITY = 78 // WebP quality (brief range 75-80)

// { src: Unsplash image base URL (no query), out: '<section>/<slug>' }
export const IMAGES = [
  { src: 'https://plus.unsplash.com/premium_photo-1690302394250-f3e7626a01b0', out: 'blog/best-tech-stack-saas-startups-2026' },
  { src: 'https://plus.unsplash.com/premium_photo-1682089956293-7a59fe81c9ff', out: 'blog/nearshore-vs-offshore-software-development-guide' },
  { src: 'https://plus.unsplash.com/premium_photo-1663051076376-da4505eeaf7e', out: 'blog/european-accessibility-act-website-compliance' },
  { src: 'https://plus.unsplash.com/premium_photo-1739761628735-7a6bc7108868', out: 'blog/essential-eight-for-australian-smbs-2026' },
  { src: 'https://images.unsplash.com/photo-1633356122102-3fe601e05bd2', out: 'blog/hire-react-developers-uk-or-outsource-2026' },
  { src: 'https://images.unsplash.com/photo-1738255654134-1877cb984a8f', out: 'blog/cyber-essentials-for-software-suppliers-uk' },
  { src: 'https://plus.unsplash.com/premium_photo-1661311947753-065ef4af9087', out: 'blog/website-development-cost-uk-2026' },
  { src: 'https://images.unsplash.com/photo-1594811815859-c354d5afc3dc', out: 'blog/eu-ai-act-what-software-teams-must-do' },
  { src: 'https://images.unsplash.com/photo-1654588831193-0285dab84d5a', out: 'blog/australian-privacy-act-software-requirements-2026' },
  { src: 'https://plus.unsplash.com/premium_photo-1712202472302-1285bf3574ad', out: 'blog/gdpr-compliant-app-development-checklist' },
  { src: 'https://plus.unsplash.com/premium_photo-1661326248013-3107a4b2bd91', out: 'blog/app-development-cost-australia-2026' },
  { src: 'https://plus.unsplash.com/premium_photo-1679784204551-013181bb687f', out: 'blog/website-development-cost-usa' },
  { src: 'https://images.unsplash.com/photo-1686771416317-b964cc4e0002', out: 'blog/how-to-hire-web-developer-usa' },
  { src: 'https://plus.unsplash.com/premium_photo-1661767467261-4a4bed92a507', out: 'blog/software-development-company-usa-2026' },
  { src: 'https://plus.unsplash.com/premium_photo-1764702430560-9017956b8b6b', out: 'blog/usa-vs-offshore-software-development' },
  { src: 'https://images.unsplash.com/photo-1583508915901-b5f84c1dcde1', out: 'blog/hire-remote-mern-team-usa' },
  { src: 'https://plus.unsplash.com/premium_photo-1742710726634-18e31a278fc2', out: 'blog/aws-cloud-migration-checklist-usa-smb' },
  { src: 'https://images.unsplash.com/photo-1763568258235-f40425a94af9', out: 'blog/secure-ai-coding-agents-in-your-sdlc' },
  { src: 'https://images.unsplash.com/photo-1552664730-d307ca884978', out: 'blog/how-to-choose-a-custom-software-development-company-2026' },
  { src: 'https://images.unsplash.com/photo-1590103514966-5e2a11c13e21', out: 'blog/saas-mvp-cost-timeline-2026' },
  { src: 'https://plus.unsplash.com/premium_photo-1661764570116-b1b0a2da783c', out: 'blog/ai-features-that-actually-roi-for-business-apps' },
  { src: 'https://images.unsplash.com/photo-1605379399642-870262d3d051', out: 'blog/react-native-vs-flutter-2026' },
  { src: 'https://images.unsplash.com/photo-1788790716354-00a65a62bf58', out: 'blog/cloud-devops-checklist-for-growing-companies' },
  { src: 'https://images.unsplash.com/photo-1603201667141-5a2d4c673378', out: 'blog/saas-startup-tech-stack-costs-usa' },
  { src: 'https://plus.unsplash.com/premium_photo-1661954654458-c673671d4a08', out: 'markets/usa-new-york-skyline' },
  { src: 'https://images.unsplash.com/photo-1603491656337-3b491147917c', out: 'markets/pakistan-lahore-badshahi-mosque' },
  { src: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad', out: 'markets/uk-london-thames' },
  { src: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9', out: 'markets/australia-sydney-harbour' },
  { src: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b', out: 'markets/europe-old-town' },
  { src: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c', out: 'home/hero' },
  { src: 'https://plus.unsplash.com/premium_photo-1754340604574-d37e7b5a93ce', out: 'home/industry-finance' },
  { src: 'https://plus.unsplash.com/premium_photo-1725408023984-f535e86aa58f', out: 'home/industry-real-estate' },
  { src: 'https://plus.unsplash.com/premium_photo-1682144748274-add3d8ed04ea', out: 'home/industry-manufacturing' },
  { src: 'https://images.unsplash.com/photo-1497015289639-54688650d173', out: 'home/industry-media' },
  { src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d', out: 'home/industry-healthcare' },
  { src: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8', out: 'home/industry-retail' },
  { src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7', out: 'home/industry-education' },
  { src: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d', out: 'home/industry-logistics' },
  { src: 'https://plus.unsplash.com/premium_photo-1661274140963-4a715eb65cba', out: 'home/client-success' },
]

async function fetchBuffer(src) {
  const res = await fetch(`${src}?auto=format&fit=crop&w=2000&q=85`)
  if (!res.ok) throw new Error(`${src}: HTTP ${res.status}`)
  return Buffer.from(await res.arrayBuffer())
}

async function build({ src: url, out }) {
  const src = await fetchBuffer(url)
  const base = path.join(ROOT, `${out}.webp`)
  const small = base.replace(/\.webp$/, '-640.webp')
  await mkdir(path.dirname(base), { recursive: true })
  // 16:10 crop so every content image has the same box (width/height attrs stay accurate, no CLS)
  const frame = (w) => sharp(src).rotate().resize({ width: w, height: Math.round((w * 10) / 16), fit: 'cover', position: 'attention' })
  await frame(1200).webp({ quality: QUALITY }).toFile(base)
  await frame(640).webp({ quality: QUALITY }).toFile(small)
  const kb = (f) => stat(f).then((s) => (s.size / 1024).toFixed(0) + ' KB')
  console.log(`${out}: ${await kb(base)} / ${await kb(small)}`)
}

const only = process.argv[2]
const list = only ? IMAGES.filter((i) => i.out === only) : IMAGES
for (const item of list) await build(item)
console.log(`done: ${list.length} image(s)`)
