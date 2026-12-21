/** Verify the slider tint and each preset, including the default fallback. */
import { SLIDER_CSS } from '../src/client/slider-styles.js'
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
const themed = PALETTES.filter((palette) => palette.id !== DEFAULT_PALETTE_ID)

check('默认配色一条覆盖规则都不生成（= 上游逐字行为）', !css.includes(`data-palette="${DEFAULT_PALETTE_ID}"`))
check('默认配色保持原蓝色', paletteById(DEFAULT_PALETTE_ID)?.accent === '#4d70ff')
check('设置保留全部七种配色', PALETTES.length === 7)
check('每套非默认配色都作用于模型按钮和浮层的共同父级', themed.every((p) => css.includes(`.re-model-root[data-palette="${p.id}"]`)))

for (const palette of themed) {
  const scope = `.re-model-root[data-palette="${palette.id}"]`
  check(palette.id + '：填充层使用所选配色', css.includes(scope + ' { --re-accent: ' + palette.accent + '; }')
    && SLIDER_CSS.includes('stop-color: var(--re-accent)'))
  check(palette.id + '：浅色与深色共用所选色系', SLIDER_CSS.includes(scope) && !SLIDER_CSS.includes('data-ds-dark-theme'))
  check(palette.id + '：选择时可找回同一颜色', paletteOrDefault(palette.id).accent === palette.accent)
  check(palette.id + '：色值合法', /^#[0-9a-f]{6}$/.test(palette.accent))
}

check('滑块仅在允许动态时启用过渡', /@media \(prefers-reduced-motion: no-preference\)[\s\S]*transition:/.test(SLIDER_CSS))
check('色板仅在允许动态时启用动效', /@media \(prefers-reduced-motion: no-preference\)[\s\S]*animation:/.test(CSS))
check('插件样式无 CSS 渐变、玻璃和阴影', !/gradient\(|backdrop-filter|box-shadow/i.test(CSS + SLIDER_CSS))
const modelList = /^\.re-model-list \{[^}]*\}/m.exec(CSS)?.[0] ?? ''
const modelBar = /^\.re-model-list::-webkit-scrollbar \{[^}]*\}/m.exec(CSS)?.[0] ?? ''
check('仅选模列表允许纵向滚动', modelList.includes('overflow-y: auto') && modelList.includes('overflow-x: hidden')
  && !/overflow(?:-[xy])?\s*:\s*(auto|scroll)|::-webkit-scrollbar|scrollbar-width/i.test(CSS.replace(modelList, '').replace(modelBar, '') + SLIDER_CSS))
check('选模列表隐藏滚动条，并阻止滚动传到聊天记录', modelList.includes('scrollbar-width: none')
  && modelList.includes('-ms-overflow-style: none') && modelList.includes('overscroll-behavior-y: contain')
  && modelBar.includes('display: none') && modelBar.includes('width: 0') && modelBar.includes('height: 0'))
check('未知 id 回落到默认（不会把滑块弄坏）', paletteOrDefault('nope').id === DEFAULT_PALETTE_ID)
check('未知值使用默认蓝', paletteOrDefault('nope').accent === '#4d70ff')
check('储存键保持兼容', PALETTES.map(p => p.id).join() === 'upstream,violet,ice,cyan,green,amber,rose')
check('填充层不再裁切', !/\.re-depth-track\s*\{[^}]*clip-path/u.test(SLIDER_CSS))
check('滑轨与静默色标共用浓度', CSS.includes('.re-bars, .re-depth-track { --re-tint-low: .28; --re-tint-mid: .62; }'))
check('全主题纯白圆点', SLIDER_CSS.includes('background: #fff;'))
check('档位填充圆角随轨道半径', SLIDER_CSS.includes('border-radius: var(--r-inner);'))
check('调色板 id 不重复', new Set(PALETTES.map((p) => p.id)).size === PALETTES.length)

console.log(`\npalettes: ${pass} / ${pass + fail}${fail ? `  —— ${fail} 项不通过` : '  —— 全部通过'}`)
if (fail > 0) process.exit(1)
