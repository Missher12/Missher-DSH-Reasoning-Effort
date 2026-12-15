import { paletteCss } from './palettes.js'

/** Keep colour on the track and pixels. Text and controls follow the host theme. */
export const PIXEL_CSS = paletteCss() + `
.re-depth-slider, .re-depth-track, .re-depth-canvas, .re-depth-thumb { corner-shape: round; }
.re-depth { min-width: 0; padding: var(--sp-4) var(--sp-8); }
.re-depth-header, .re-depth-speed { display: flex; align-items: center; gap: var(--sp-4); }
.re-depth-header { line-height: var(--sz-24); }
.re-depth-label, .re-depth-mapping { color: var(--re-muted); }
.re-depth-value { font-weight: 600; }
.re-depth-speed { justify-content: space-between; margin-block: var(--sp-4) var(--sp-8); font-size: 12px; line-height: var(--sz-16); color: var(--re-quiet); }
.re-depth-slider { position: relative; height: var(--sz-24); border-radius: var(--r-inner); isolation: isolate; }
.re-depth-track, .re-depth-canvas { position: absolute; inset: 0; width: 100%; height: 100%; border-radius: inherit; pointer-events: none; }
.re-depth-track { background-color: var(--re-accent); outline: 1px solid var(--re-line); outline-offset: -1px; }
.re-depth-canvas[hidden] { display: none; }
.re-depth-thumb {
  position: absolute;
  z-index: 2;
  top: var(--sp-4);
  left: var(--re-progress);
  width: var(--sz-16);
  height: var(--sz-16);
  transform: translateX(calc(var(--sp-4) - var(--re-progress) * 1.5));
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: calc(var(--r-inner) - var(--sp-4));
  background: var(--re-base);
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
.re-depth-slider:has(.re-depth-input:focus-visible) { outline: 2px solid var(--re-ink); outline-offset: 1px; }
.re-effort-sr { position: absolute; width: 1px; height: 1px; clip-path: inset(50%); overflow: clip; }
.re-model-menu[data-guidance-card] .re-depth { padding: 0; flex: 1; }
.re-model-menu[data-guidance-card] :is(.re-depth-header, .re-depth-speed) { display: none; }
.re-model-menu[data-guidance-card] .re-depth-input { inset-block: 0; height: var(--sz-24); }
@media (prefers-reduced-motion: no-preference) {
  .re-depth:not(.is-dragging) .re-depth-thumb { transition: left 160ms ease, transform 160ms ease; }
}
`
