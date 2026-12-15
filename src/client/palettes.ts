import type { ReasoningEffortLocaleKey } from './locales.js'

/** Stable storage keys and the accent shared by the swatch, track and effort labels. */
export interface Palette {
  readonly id: string
  readonly labelKey: ReasoningEffortLocaleKey
  readonly accent: string
}

export const DEFAULT_PALETTE_ID = 'upstream'

export const PALETTES: readonly Palette[] = [
  { id: 'upstream', labelKey: 'palette.upstream', accent: '#4d70ff' },
  { id: 'violet', labelKey: 'palette.violet', accent: '#7a2ec4' },
  { id: 'ice', labelKey: 'palette.ice', accent: '#1f8fc7' },
  { id: 'cyan', labelKey: 'palette.cyan', accent: '#1aa392' },
  { id: 'green', labelKey: 'palette.green', accent: '#1fa055' },
  { id: 'amber', labelKey: 'palette.amber', accent: '#cc8420' },
  { id: 'rose', labelKey: 'palette.rose', accent: '#cc1f78' },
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

// The trigger stays mounted when the slider is closed. Both inherit the same accent.
export function paletteCss(): string {
  return PALETTES.filter(palette => palette.id !== DEFAULT_PALETTE_ID)
    .map(palette => '.re-model-root[data-palette="' + palette.id + '"] { --re-accent: ' + palette.accent + '; }')
    .join('\n')
}
