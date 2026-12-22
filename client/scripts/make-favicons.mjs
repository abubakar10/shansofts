// Builds the favicon / app-icon set: white Apple-style squircle (superellipse, n=5)
// with the Shansofts "S" mark. Run: node scripts/make-favicons.mjs (from client/).
import sharp from 'sharp'
import { writeFileSync } from 'node:fs'

const SRC = 'src/assets/Shansofts-header.png'
const OUT = 'public'

// The "S" mark is the left ~21.5% of the trimmed horizontal logo.
const trimmed = await sharp(SRC).trim().toBuffer({ resolveWithObject: true })
const mark = await sharp(trimmed.data)
  .extract({ left: 0, top: 0, width: Math.round(trimmed.info.width * 0.215), height: trimmed.info.height })
  .trim()
  .png()
  .toBuffer()

// Superellipse |x|^n + |y|^n = 1 — the continuous-curvature "squircle" used for Apple app icons.
function squirclePath(size, n = 5, inset = 0) {
  const r = size / 2 - inset
  const c = size / 2
  const pts = []
  for (let i = 0; i < 360; i += 1) {
    const t = (i * Math.PI) / 180
    const ct = Math.cos(t)
    const st = Math.sin(t)
    const x = c + r * Math.sign(ct) * Math.abs(ct) ** (2 / n)
    const y = c + r * Math.sign(st) * Math.abs(st) ** (2 / n)
    pts.push(`${x.toFixed(2)},${y.toFixed(2)}`)
  }
  return `M${pts.join('L')}Z`
}

// Squircle icon on a transparent canvas (browser tabs, PWA "any").
async function squircleIcon(size, markScale = 0.62) {
  const stroke = Math.max(1, size / 96)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">
    <path d="${squirclePath(size, 5, stroke / 2)}" fill="#ffffff" stroke="rgba(0,0,0,0.10)" stroke-width="${stroke}"/>
  </svg>`
  const markH = Math.round(size * markScale)
  const m = await sharp(mark).resize({ height: markH }).toBuffer({ resolveWithObject: true })
  return sharp(Buffer.from(svg))
    .composite([{ input: m.data, left: Math.round((size - m.info.width) / 2), top: Math.round((size - m.info.height) / 2) }])
    .png({ compressionLevel: 9, palette: true, quality: 95, effort: 10 })
    .toBuffer()
}

// Full-bleed white square (iOS applies its own squircle mask; Android "maskable").
async function fullBleedIcon(size, markScale) {
  const markH = Math.round(size * markScale)
  const m = await sharp(mark).resize({ height: markH }).toBuffer({ resolveWithObject: true })
  return sharp({ create: { width: size, height: size, channels: 3, background: '#ffffff' } })
    .composite([{ input: m.data, left: Math.round((size - m.info.width) / 2), top: Math.round((size - m.info.height) / 2) }])
    .png({ compressionLevel: 9, palette: true, quality: 95, effort: 10 })
    .toBuffer()
}

// ICO container with embedded PNGs (supported by all modern browsers).
function toIco(pngs) {
  const header = Buffer.alloc(6)
  header.writeUInt16LE(0, 0)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(pngs.length, 4)
  const dir = Buffer.alloc(16 * pngs.length)
  let offset = 6 + dir.length
  pngs.forEach(({ size, buf }, i) => {
    const o = i * 16
    dir.writeUInt8(size >= 256 ? 0 : size, o)
    dir.writeUInt8(size >= 256 ? 0 : size, o + 1)
    dir.writeUInt8(0, o + 2)
    dir.writeUInt8(0, o + 3)
    dir.writeUInt16LE(1, o + 4)
    dir.writeUInt16LE(32, o + 6)
    dir.writeUInt32LE(buf.length, o + 8)
    dir.writeUInt32LE(offset, o + 12)
    offset += buf.length
  })
  return Buffer.concat([header, dir, ...pngs.map((p) => p.buf)])
}

const sizes = { 16: null, 32: null, 48: null, 192: null, 512: null }
for (const s of Object.keys(sizes)) sizes[s] = await squircleIcon(Number(s), Number(s) <= 32 ? 0.7 : 0.62)

writeFileSync(`${OUT}/favicon-32.png`, sizes[32])
writeFileSync(`${OUT}/favicon.png`, sizes[48])
writeFileSync(`${OUT}/icon-192.png`, sizes[192])
writeFileSync(`${OUT}/icon-512.png`, sizes[512])
writeFileSync(`${OUT}/favicon.ico`, toIco([16, 32, 48].map((s) => ({ size: s, buf: sizes[s] }))))
writeFileSync(`${OUT}/apple-touch-icon.png`, await fullBleedIcon(180, 0.6))
writeFileSync(`${OUT}/icon-maskable-512.png`, await fullBleedIcon(512, 0.5))

// Scalable SVG favicon: vector squircle + embedded mark.
const markPng = (await sharp(mark).resize({ height: 96 }).png({ compressionLevel: 9 }).toBuffer({ resolveWithObject: true }))
const mw = (markPng.info.width / markPng.info.height) * 40
writeFileSync(
  `${OUT}/favicon.svg`,
  `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 64 64" width="64" height="64">
  <path d="${squirclePath(64, 5, 0.33)}" fill="#ffffff" stroke="rgba(0,0,0,0.10)" stroke-width="0.67"/>
  <image x="${((64 - mw) / 2).toFixed(2)}" y="12" width="${mw.toFixed(2)}" height="40" href="data:image/png;base64,${markPng.data.toString('base64')}"/>
</svg>
`,
)
console.log('favicons written')
