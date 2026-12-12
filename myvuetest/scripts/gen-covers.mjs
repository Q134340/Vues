import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { rawItems } from '../src/data/items.js'
import { coverBadgeWidth, coverPalette, splitTitle } from '../src/utils/palette.js'

const here = path.dirname(fileURLToPath(import.meta.url))
const outDir = path.resolve(here, '../public/covers')
await mkdir(outDir, { recursive: true })

const escapeXml = (value = '') =>
  String(value).replace(
    /[&<>"']/g,
    (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[char],
  )

const FONT =
  "'Noto Sans SC','Source Han Sans SC','PingFang SC','Microsoft YaHei',system-ui,sans-serif"

function buildCover(item) {
  const palette = coverPalette(item)
  const lines = splitTitle(item.title)
  const fontSize = lines.length > 1 ? 66 : item.title.length <= 2 ? 104 : item.title.length <= 4 ? 84 : 72
  const lineHeight = Math.round(fontSize * 1.24)
  const titleTop = 428 - ((lines.length - 1) * lineHeight) / 2
  const title = lines
    .map(
      (line, index) =>
        `<text x="52" y="${titleTop + index * lineHeight}" font-size="${fontSize}" font-weight="700" letter-spacing="2" fill="#fff">${escapeXml(line)}</text>`,
    )
    .join('\n    ')

  const creatorY = titleTop + (lines.length - 1) * lineHeight + 62
  const creator = item.creator
    ? `<text x="52" y="${creatorY}" font-size="27" fill="#fff" opacity="0.78">${escapeXml(item.creator)}</text>`
    : ''
  const year = item.year ? `<text x="52" y="830" font-size="23" fill="#fff" opacity="0.55">${item.year}</text>` : ''

  const dots = []
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      dots.push(
        `<circle cx="${432 + col * 36}" cy="${126 + row * 36}" r="2.4" fill="#fff" opacity="0.16"/>`,
      )
    }
  }

  const badgeWidth = coverBadgeWidth(palette.label, palette.type)

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 900" width="600" height="900" role="img" aria-label="${escapeXml(item.title)} 封面">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${palette.from}"/>
      <stop offset="1" stop-color="${palette.to}"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.78" cy="0.12" r="0.72">
      <stop offset="0" stop-color="${palette.accent}" stop-opacity="0.55"/>
      <stop offset="1" stop-color="${palette.accent}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#000" stop-opacity="0"/>
      <stop offset="1" stop-color="#000" stop-opacity="0.36"/>
    </linearGradient>
  </defs>

  <rect width="600" height="900" fill="url(#bg)"/>
  <rect width="600" height="900" fill="url(#glow)"/>

  <circle cx="505" cy="655" r="235" fill="#fff" opacity="0.05"/>
  <circle cx="505" cy="655" r="164" fill="none" stroke="#fff" stroke-opacity="0.16" stroke-width="2"/>
  <circle cx="505" cy="655" r="92" fill="none" stroke="#fff" stroke-opacity="0.12" stroke-width="2"/>
  <path d="M -30 705 Q 290 520 630 745" fill="none" stroke="${palette.accent}" stroke-opacity="0.3" stroke-width="2"/>
  ${dots.join('')}

  <g font-family="${FONT}">
    <g transform="translate(52,58)">
      <rect width="${badgeWidth}" height="44" rx="22" fill="#000" opacity="0.26"/>
      <circle cx="26" cy="22" r="5" fill="${palette.accent}"/>
      <text x="44" y="29" font-size="20" letter-spacing="1" fill="#fff" opacity="0.92">${palette.label} · ${palette.type.toUpperCase()}</text>
    </g>

    <rect x="52" y="352" width="64" height="6" rx="3" fill="${palette.accent}"/>
    ${title}
    ${creator}

    <rect y="700" width="600" height="200" fill="url(#fade)"/>
    <line x1="52" y1="790" x2="548" y2="790" stroke="#fff" stroke-opacity="0.18"/>
    ${year}
    <text x="548" y="830" text-anchor="end" font-size="19" letter-spacing="4" fill="#fff" opacity="0.45">MINI SHELF</text>
  </g>
</svg>
`
}

for (const item of rawItems) {
  const svg = buildCover(item)
  await writeFile(path.join(outDir, `${item.id}.svg`), svg, 'utf8')
}

console.log(`已生成 ${rawItems.length} 张封面 -> ${outDir}`)
