import { typeMeta } from './constants.js'

// 简单的字符串哈希，用来给同类型条目做出细微的配色差异
export function hashString(value = '') {
  let hash = 0
  for (let i = 0; i < value.length; i++) {
    hash = (hash * 31 + value.charCodeAt(i)) >>> 0
  }
  return hash
}

export function coverPalette(item = {}) {
  const meta = typeMeta(item.type)
  const offset = (hashString(item.id || item.title || '') % 37) - 18
  const hue = (meta.hue + offset + 360) % 360

  return {
    type: meta.key,
    label: meta.label,
    emoji: meta.emoji,
    hue,
    from: `hsl(${hue} 68% 52%)`,
    to: `hsl(${(hue + 26) % 360} 58% 13%)`,
    accent: `hsl(${hue} 92% 80%)`,
    accentSoft: `hsl(${hue} 92% 80% / 0.22)`,
  }
}

// 20px 字号下大写字母的近似宽度（单位 em），用于估算标签文字总宽
const GLYPH_RATIO = {
  A: 0.68, B: 0.68, C: 0.68, D: 0.72, E: 0.59, F: 0.57, G: 0.72, H: 0.72, I: 0.29,
  J: 0.46, K: 0.65, L: 0.54, M: 0.81, N: 0.72, O: 0.74, P: 0.63, Q: 0.74, R: 0.67,
  S: 0.62, T: 0.58, U: 0.72, V: 0.58, W: 0.93, X: 0.65, Y: 0.62, Z: 0.6,
}

// 估算封面左上角类型标签的宽度，保证圆角底衬完整包住文字
// 文字从 x=44 开始，左侧圆点占 26px，右侧统一留 18px 内边距
export function coverBadgeWidth(label = '', type = '') {
  const text = `${label} · ${type.toUpperCase()}`
  const fontSize = 20
  let width = 0
  for (const char of text) {
    if (char === ' ') width += fontSize * 0.23
    else if (char === '·' || char.charCodeAt(0) > 0x2e80) width += fontSize
    else width += fontSize * (GLYPH_RATIO[char] ?? 0.56)
    // 与 SVG 中的 letter-spacing="1" 对应
    width += 1
  }
  const badge = 44 + width + 18
  // 不超出封面（组从 x=52 开始，画布宽 600）
  return Math.min(496, Math.ceil(badge))
}

// 长标题按 6 个字断行，避免 SVG 里文字溢出
export function splitTitle(title = '', max = 6) {
  if (title.length <= max) return [title]
  const lines = []
  for (let i = 0; i < title.length; i += max) {
    lines.push(title.slice(i, i + max))
  }
  return lines.slice(0, 3)
}
