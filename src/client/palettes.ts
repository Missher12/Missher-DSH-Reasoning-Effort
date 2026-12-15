/**
 * Particle palettes for the radiation slider.
 *
 * LOCAL ADDITION — not part of upstream dsh-reasoning-effort 0.7.3. Upstream's
 * `drawRadiation()` hard-codes its blues behind `isDark ? … : …`; this module
 * leaves that function completely untouched and recolours the *finished* canvas
 * instead:
 *
 *   1. draw the verbatim output into an offscreen canvas;
 *   2. paint a flat hue over it with `globalCompositeOperation = 'hue'`, which
 *      takes the hue from the paint and saturation/luminosity from the drawing,
 *      so the wave texture survives;
 *   3. `destination-in` the offscreen back on, restoring the original alpha —
 *      "where there are particles" is byte-identical to upstream.
 *
 * The current slider shares one flat track colour with the settings swatch.
 * The original palette metadata remains available to canvas consumers.
 *
 * @module dsh-reasoning-effort/palettes
 */
import type { ReasoningEffortLocaleKey } from './locales.js'

/** One selectable particle palette. */
export interface Palette {
  readonly id: string
  /** Locale key for the swatch's accessible name. */
  readonly labelKey: ReasoningEffortLocaleKey
  /** CSS background for the settings swatch. */
  readonly swatch: string
  /**
   * Target hue for the canvas composite, or `null` for the upstream default.
   * `null` disables both the composite and every CSS override.
   */
  readonly hue: string | null
  /** Dark-theme track gradient stops. */
  readonly dark: readonly string[]
  /** Light-theme track fill. */
  readonly lightBg: string
  /** Light-theme progress-fill gradient stops. */
  readonly lightFill: readonly string[]
  /** Light-theme gradient stops for the topmost stop. */
  readonly topFill: readonly string[]
  /** Degrees to rotate the glow's hue, measured from upstream's blue-violet. */
  readonly rot: number
  /** Thumb glow colour in dark theme, as `r, g, b`. */
  readonly glow: string
  /** Base colour for the particle field and settings sample. */
  readonly accent: string
}

/** Keep the original default ID distinct from the selectable violet. */
export const DEFAULT_PALETTE_ID = 'upstream'

export const PALETTES: readonly Palette[] = [
  {
    id: 'upstream',
    labelKey: 'palette.upstream',
    swatch: '#4d70ff',
    hue: null,
    dark: [],
    lightBg: '',
    lightFill: [],
    topFill: [],
    rot: 0,
    glow: '',
    accent: '#4d70ff',
  },
  {
    id: 'violet',
    labelKey: 'palette.violet',
    swatch: '#7a2ec4',
    hue: 'hsl(275 100% 55%)',
    dark: ['#0a0514', '#160a2b', '#2c1152', '#4a1c86', '#7a2ec4'],
    lightBg: '#f3e8ff',
    lightFill: ['#ffffff', '#f0e4ff', '#c9a3f5', '#8b46d9'],
    topFill: ['#ffffff', '#e6d4ff', '#a877e8', '#5c1fa8'],
    rot: 40,
    glow: '122, 46, 196',
    accent: '#7a2ec4',
  },
  {
    id: 'ice',
    labelKey: 'palette.ice',
    swatch: '#1f8fc7',
    hue: 'hsl(202 100% 50%)',
    dark: ['#02080f', '#06182b', '#0b2f56', '#155a91', '#1f8fc7'],
    lightBg: '#e5f2ff',
    lightFill: ['#ffffff', '#e4f4ff', '#a9d8f7', '#3f97d6'],
    topFill: ['#ffffff', '#d9efff', '#79c0ea', '#0760ad'],
    rot: -33,
    glow: '31, 143, 199',
    accent: '#1f8fc7',
  },
  {
    id: 'cyan',
    labelKey: 'palette.cyan',
    swatch: '#1aa392',
    hue: 'hsl(172 100% 45%)',
    dark: ['#020c0b', '#06201f', '#0b3d3a', '#137066', '#1aa392'],
    lightBg: '#e2fbf7',
    lightFill: ['#ffffff', '#e2fbf7', '#a4ecdf', '#38b8a6'],
    topFill: ['#ffffff', '#d6f7f1', '#6fd3c4', '#057a6b'],
    rot: -63,
    glow: '26, 163, 146',
    accent: '#1aa392',
  },
  {
    id: 'green',
    labelKey: 'palette.green',
    swatch: '#1fa055',
    hue: 'hsl(140 100% 45%)',
    dark: ['#030a05', '#071a0e', '#0c3a20', '#146b3a', '#1fa055'],
    lightBg: '#e4fbea',
    lightFill: ['#ffffff', '#e4fbea', '#a8f0c1', '#3fbe76'],
    topFill: ['#ffffff', '#d8f7e2', '#77d69c', '#087a41'],
    rot: -95,
    glow: '31, 160, 85',
    accent: '#1fa055',
  },
  {
    id: 'amber',
    labelKey: 'palette.amber',
    swatch: '#cc8420',
    hue: 'hsl(38 100% 52%)',
    dark: ['#0d0702', '#241405', '#4d2a0a', '#8f5212', '#cc8420'],
    lightBg: '#fff4e2',
    lightFill: ['#ffffff', '#fff4e2', '#f7dba9', '#d69a3f'],
    topFill: ['#ffffff', '#fff0d4', '#eac179', '#ad6a07'],
    rot: 163,
    glow: '204, 132, 32',
    accent: '#cc8420',
  },
  {
    id: 'rose',
    labelKey: 'palette.rose',
    swatch: '#cc1f78',
    hue: 'hsl(325 100% 50%)',
    dark: ['#0d0209', '#240618', '#4d0b30', '#911456', '#cc1f78'],
    lightBg: '#ffe4f1',
    lightFill: ['#ffffff', '#ffe4f1', '#f7a9d0', '#d63f8f'],
    topFill: ['#ffffff', '#ffd9ea', '#ea79b3', '#ad0763'],
    rot: 90,
    glow: '204, 31, 120',
    accent: '#cc1f78',
  },
]

const BY_ID = new Map(PALETTES.map((palette) => [palette.id, palette]))

/** Resolve a stored palette id, tolerating anything unknown. */
export function paletteById(id: string): Palette | undefined {
  return BY_ID.get(id)
}

/** The palette for `id`, falling back to the upstream default. */
export function paletteOrDefault(id: string): Palette {
  return BY_ID.get(id) ?? BY_ID.get(DEFAULT_PALETTE_ID) as Palette
}

// Flat preset defaults. A custom colour is supplied by the mounted slider.
export function paletteCss(): string {
  return PALETTES.filter(palette => palette.hue !== null)
    .map(palette => '.re-effort[data-palette="' + palette.id + '"] { --re-accent: ' + palette.accent + '; }')
    .join('\n')
}

/**
 * Draw one radiation frame, recoloured for `palette`.
 *
 * @param context - Visible canvas context, already scaled by `ratio`.
 * @param offscreen - Scratch canvas sized like the visible one.
 * @param offContext - The scratch canvas's context.
 * @param ratio - Device pixel ratio the visible context is scaled by.
 * @param render - Draws one verbatim upstream frame into the context it is given.
 */
export function drawPaletted(
  context: CanvasRenderingContext2D,
  offscreen: HTMLCanvasElement,
  offContext: CanvasRenderingContext2D,
  ratio: number,
  palette: Palette,
  render: (target: CanvasRenderingContext2D) => void,
): void {
  if (palette.hue === null) {
    /* Upstream path: no scratch canvas, no composite — literally the original call. */
    render(context)
    return
  }

  offContext.setTransform(ratio, 0, 0, ratio, 0, 0)
  offContext.clearRect(0, 0, offscreen.width / ratio, offscreen.height / ratio)
  render(offContext)

  /* Composite in device pixels: identity transform, so the full backing store is covered. */
  context.setTransform(1, 0, 0, 1, 0, 0)
  context.globalCompositeOperation = 'source-over'
  context.clearRect(0, 0, offscreen.width, offscreen.height)
  context.drawImage(offscreen, 0, 0)
  context.globalCompositeOperation = 'hue'
  context.fillStyle = palette.hue
  context.fillRect(0, 0, offscreen.width, offscreen.height)
  context.globalCompositeOperation = 'destination-in'
  context.drawImage(offscreen, 0, 0)
  context.globalCompositeOperation = 'source-over'
  context.setTransform(ratio, 0, 0, ratio, 0, 0)
}
