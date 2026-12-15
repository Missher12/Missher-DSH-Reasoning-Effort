import { paletteCss } from './palettes.js'

/** Keep the fill and thumb concentric at every position. */
export const SLIDER_CSS = paletteCss() + `
.re-depth-slider, .re-depth-track, .re-depth-thumb { corner-shape: round; }
.re-depth { min-width: 0; padding: var(--sp-4) var(--sp-8); }
.re-depth-header, .re-depth-speed { display: flex; align-items: center; gap: var(--sp-4); }
.re-depth-header { line-height: var(--sz-24); }
.re-depth-label { color: var(--re-muted); }
.re-depth-value, .re-depth-mapping { color: var(--re-accent); }
.re-depth-value { font-weight: 600; }
.re-depth-speed { justify-content: space-between; margin-block: var(--sp-4) var(--sp-8); font-size: 12px; line-height: var(--sz-16); color: var(--re-quiet); }
.re-depth-slider {
  --re-fill-w: calc(var(--sz-24) + (100% - var(--sz-24)) * var(--re-ratio));
  --re-cursor: calc(var(--re-fill-w) - var(--r-inner));
  position: relative;
  height: var(--sz-24);
  border-radius: var(--r-inner);
  background: var(--re-fill);
  outline: 1px solid var(--re-line);
  outline-offset: -1px;
  isolation: isolate;
}
.re-depth-track {
  position: absolute;
  z-index: 1;
  inset: 0 auto 0 0;
  width: var(--re-fill-w);
  height: 100%;
  border-radius: var(--r-inner);
  pointer-events: none;
}
.re-depth-track rect { rx: var(--r-inner); }
.re-depth-track stop { stop-color: var(--re-accent); }
.re-depth-slider[data-empty] .re-depth-track { opacity: 0; }
.re-depth-slider[data-empty] .re-depth-thumb { border-color: var(--dsw-alias-border-l2); }
.re-depth-thumb {
  position: absolute;
  z-index: 2;
  top: var(--sp-4);
  left: var(--re-cursor);
  width: var(--sz-16);
  height: var(--sz-16);
  transform: translateX(-50%);
  border: 1px solid transparent;
  border-radius: 50%;
  background: #fff;
  pointer-events: none;
}
.re-depth-input {
  position: absolute;
  z-index: 3;
  inset: calc(-1 * var(--sp-4)) 0;
  width: 100%;
  height: var(--sz-32);
  padding: 0;
  margin: 0;
  opacity: 0;
  cursor: grab;
  touch-action: pan-y;
}
.re-depth-input:active { cursor: grabbing; }
.re-depth-input:disabled { cursor: wait; }
.re-depth-slider:has(.re-depth-input:focus-visible) { outline: 2px solid var(--re-ink); outline-offset: 4px; }
.re-effort-sr { position: absolute; width: 1px; height: 1px; clip-path: inset(50%); overflow: clip; }
.re-model-menu[data-guidance-card] .re-depth { padding: 0; flex: 1; }
.re-model-menu[data-guidance-card] :is(.re-depth-header, .re-depth-speed) { display: none; }
.re-model-menu[data-guidance-card] .re-depth-input { inset-block: 0; height: var(--sz-24); }

/* Original 17 × 20 thumb and particle strip inside the same 24px layout. */
.re-depth-slider[data-particles] {
  --re-block-w: 17px;
  --re-fill-w: calc(var(--re-block-w) + (100% - var(--re-block-w)) * var(--re-ratio));
  --re-cursor: calc(var(--re-fill-w) - var(--re-block-w) / 2);
  border-block: 2px solid transparent;
  border-radius: 7px / 9px;
  background-clip: padding-box;
  outline-color: transparent;
}
.re-depth-slider[data-particles] .re-depth-track { border-radius: 7px; }
.re-depth-slider[data-particles] .re-depth-track rect { rx: 7px; }
.re-depth-slider[data-particles] .re-depth-thumb {
  top: 0;
  width: var(--re-block-w);
  height: 100%;
  border-color: var(--dsw-alias-border-l2);
  border-radius: 6px;
}
.re-depth-slider[data-particles] .re-depth-input { inset-block: -6px; }
.re-model-menu[data-guidance-card] .re-depth-slider[data-particles] .re-depth-input { inset-block: -2px; }
.re-depth-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  border-radius: 7px;
  pointer-events: none;
}
@media (prefers-reduced-motion: no-preference) {
  .re-depth:not(.is-dragging) .re-depth-slider { --re-slide: 160ms ease; }
  .re-depth:not(.is-dragging) .re-depth-thumb { transition: left var(--re-slide); }
  .re-depth:not(.is-dragging) .re-depth-track { transition: width var(--re-slide), opacity 140ms ease; }
}
`
