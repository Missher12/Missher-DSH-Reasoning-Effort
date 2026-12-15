import type { ReasoningEffortLocaleKey } from './locales.js';
/** Stable storage keys and the accent shared by the swatch, track and effort labels. */
export interface Palette {
    readonly id: string;
    readonly labelKey: ReasoningEffortLocaleKey;
    readonly accent: string;
}
export declare const DEFAULT_PALETTE_ID = "upstream";
export declare const PALETTES: readonly Palette[];
/** Resolve a stored palette id, tolerating anything unknown. */
export declare function paletteById(id: string): Palette | undefined;
/** The palette for `id`, falling back to the upstream default. */
export declare function paletteOrDefault(id: string): Palette;
export declare function paletteCss(): string;
