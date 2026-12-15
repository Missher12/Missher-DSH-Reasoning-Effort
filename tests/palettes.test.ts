/** Verify the shared flat track and each preset, including the default fallback. */
import { PIXEL_CSS } from '../src/client/pixel-styles.js'
import { CSS } from '../src/client/styles.js'
import { DEFAULT_PALETTE_ID, PALETTES, paletteById, paletteCss, paletteOrDefault } from '../src/client/palettes.js'

let pass = 0
let fail = 0
function check(label: string, ok: boolean, detail = ''): void {
  if (ok) {
    pass += 1
    console.log(`  ✓ ${label}`)
  } else {
    fail += 1
    console.log(`  ✗ ${label}${detail ? `  → ${detail}` : ''}`)
  }
}

const css = paletteCss()
const themed = PALETTES.filter((palette) => palette.hue !== null)

check('默认配色一条覆盖规则都不生成（= 上游逐字行为）', !css.includes(`data-palette="${DEFAULT_PALETTE_ID}"`))
check('默认配色的 hue 是 null', paletteById(DEFAULT_PALETTE_ID)?.hue === null)
check('hue 为 null 的只有默认那一套', PALETTES.filter((p) => p.hue === null).length === 1)
check('每套非默认配色都生成了规则', themed.every((p) => css.includes(`.re-effort[data-palette="${p.id}"]`)))

for (const palette of themed) {
  const scope = `.re-effort[data-palette="${palette.id}"]`
  check(palette.id + '：轨道和点阵使用相同的配色', css.includes(scope + ' { --re-accent: ' + palette.accent + '; }')
    && PIXEL_CSS.includes('background-color: var(--re-accent)'))
  check(palette.id + '：浅色与深色共用纯色轨道', PIXEL_CSS.includes(scope) && !PIXEL_CSS.includes('data-ds-dark-theme'))
  check(palette.id + '：顶档保留点阵且无装饰效果', PIXEL_CSS.includes('.re-depth-canvas') && !/gradient\(|shadow|filter:/.test(PIXEL_CSS))
  check(palette.id + '：配色预览与实际颜色一致', palette.swatch === palette.accent && /^#[0-9a-f]{6}$/.test(palette.swatch))
}

check('滑块仅在允许动态时启用过渡', /@media \(prefers-reduced-motion: no-preference\)[\s\S]*transition:/.test(PIXEL_CSS))
check('色板仅在允许动态时启用动效', /@media \(prefers-reduced-motion: no-preference\)[\s\S]*animation:/.test(CSS))
check('插件样式无渐变、玻璃和阴影', !/gradient\(|backdrop-filter|box-shadow/i.test(CSS + PIXEL_CSS))
check('插件内容区无自建滚动', !/overflow(?:-[xy])?\s*:\s*(auto|scroll)|::-webkit-scrollbar|scrollbar-width/i.test(CSS + PIXEL_CSS))
check('未知 id 回落到默认（不会把滑块弄坏）', paletteOrDefault('nope').id === DEFAULT_PALETTE_ID)
check('未知 id 的 hue 是 null → 走逐字路径', paletteOrDefault('nope').hue === null)
check('每套非默认配色都有 5 个深色渐变停靠点', themed.every((p) => p.dark.length === 5))
check('每套非默认配色都有 4 个浅色进度停靠点', themed.every((p) => p.lightFill.length === 4 && p.topFill.length === 4))
check('每套的 hue 都是合法 CSS 颜色', themed.every((p) => /^hsl\(\d+ 100% \d+%\)$/u.test(p.hue as string)))
check('每套的 glow 都是 “r, g, b”', themed.every((p) => /^\d+, \d+, \d+$/u.test(p.glow)))
check('色块背景都写了', PALETTES.every((p) => p.swatch.length > 0))
check('调色板 id 不重复', new Set(PALETTES.map((p) => p.id)).size === PALETTES.length)

console.log(`\npalettes: ${pass} / ${pass + fail}${fail ? `  —— ${fail} 项不通过` : '  —— 全部通过'}`)
if (fail > 0) process.exit(1)
