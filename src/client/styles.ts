// BorderBeam clears data-fading on animationend. Finish an interrupted fade
// immediately, and keep a static edge when the library disables animations.
export const BEAM_CSS = `
[data-beam="{id}"][data-fading][data-re-lit] { animation-duration: 1ms; }
@media (prefers-reduced-motion: reduce) {
  [data-beam="{id}"][data-active] { --beam-opacity-{id}: 1; }
  [data-beam="{id}"][data-fading] { animation: beam-fade-out-{id} 1ms step-start forwards !important; }
}
`

/** Scoped to the settings slot and composer control owned by this plugin. */
export const CSS = `
:is(.re-settings, .re-model-reasoning, .re-model-root) {
  --sz-16: 16px;
  --sz-24: 24px;
  --sz-32: 32px;
  --sz-40: 40px;
  --sp-0: 0px;
  --sp-4: 4px;
  --sp-8: 8px;
  --sp-12: 12px;
  --sp-16: 16px;
  --sp-24: 24px;
  --sp-32: 32px;
  --r-seg: calc(var(--sz-32) / 2);
  --r-inner: max(0px, calc(var(--r-seg) - var(--sp-4)));
  --ico-first-label: calc((var(--sz-24) - var(--sz-16)) / 2);
  --re-ink: var(--dsw-alias-label-primary);
  --re-muted: var(--dsw-alias-label-secondary);
  --re-quiet: var(--dsw-alias-label-tertiary);
  --re-line: var(--dsw-alias-border-l1);
  --re-base: var(--dsw-alias-bg-layer-1);
  --re-group-bg: color-mix(in srgb, var(--dsw-alias-bg-module-platform, var(--dsw-alias-fill-tertiary)) 45%, var(--re-base));
  --re-fill: color-mix(in srgb, var(--re-ink) 6%, transparent);
  --re-hairline: color-mix(in srgb, var(--re-ink) 5%, transparent);
  box-sizing: border-box;
  min-width: 0;
  color: var(--re-ink);
  font: inherit;
  font-size: 13px;
  line-height: 20px;
  text-align: start;
}
:is(.re-settings, .re-model-reasoning, .re-model-root) * { box-sizing: border-box; }
:is(.re-settings, .re-model-reasoning, .re-model-root) :where(button) {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: var(--sp-4);
  height: var(--sz-32);
  min-width: 0;
  margin: 0;
  padding: 0 var(--sp-8);
  border: 0;
  border-radius: var(--sp-8);
  color: inherit;
  background: transparent;
  font: inherit;
  cursor: pointer;
}
:is(.re-settings, .re-model-reasoning, .re-model-root) :where(button:enabled:hover) { background-color: var(--re-fill); }
:is(.re-settings, .re-model-reasoning, .re-model-root) :is(button, input):focus-visible {
  outline: 2px solid var(--re-ink);
  outline-offset: 1px;
}
:is(.re-settings, .re-model-reasoning, .re-model-root) :is(button:disabled, [aria-disabled=true]) {
  opacity: .5;
  cursor: default;
}
.re-settings, .re-model-reasoning { width: 100%; container-type: inline-size; }
.re-settings { padding-block: var(--sp-12); }
/* DSH defaults to a superellipse, including generated content. Scope true circles to this slot. */
.re-segment, .re-segment .re-segment-item, .re-palette-trigger, .re-palette-picker,
.re-palette-picker button, .re-palette-swatch::after, .re-custom-palette::after,
:is(.re-setting-control, .re-team-row) [role=switch],
:is(.re-setting-control, .re-team-row) [role=switch] > span { corner-shape: round; }
.re-model-reasoning { margin: 0; padding: 0; border: 0; }
.re-model-heading { padding: var(--sp-24) 0 var(--sp-8); font: inherit; font-weight: 600; }
.re-group {
  border-radius: var(--r-seg);
  padding: var(--sp-4);
  background: var(--re-group-bg);
  border: 1px solid var(--re-line);
}
.re-setting-row {
  display: flex;
  position: relative;
  align-items: center;
  justify-content: space-between;
  gap: var(--sp-16);
  padding: var(--sp-8) var(--sp-12);
  min-width: 0;
  min-height: calc(var(--sz-32) + var(--sp-16));
  border-radius: var(--r-inner);
}
.re-setting-row + .re-setting-row::before {
  content: "";
  position: absolute;
  inset: 0 var(--sp-12) auto;
  border-top: 1px solid var(--re-line);
}
.re-setting-copy, .re-setting-title { min-width: 0; overflow-wrap: anywhere; }
.re-setting-title { font-size: 14px; font-weight: 500; line-height: var(--sz-24); }
.re-setting-description { font-size: 12px; line-height: var(--sz-16); color: var(--re-quiet); }
.re-setting-control { display: flex; flex: none; align-items: center; }
.re-setting-control [role=switch], .re-team-row [role=switch] {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  flex: none;
  width: var(--sz-40);
  height: var(--sz-24);
  padding: var(--sp-4);
  border: 0;
  border-radius: var(--r-inner);
  background-color: var(--dsw-alias-fill-secondary, var(--re-fill));
}
.re-setting-control [role=switch][aria-checked=true], .re-team-row [role=switch][aria-checked=true] { background-color: var(--re-ink); }
:is(.re-setting-control, .re-team-row) [role=switch] > span {
  display: block;
  width: var(--sz-16);
  height: var(--sz-16);
  border-radius: calc(var(--r-inner) - var(--sp-4));
  background: var(--re-base);
  transform: translateX(0);
}
:is(.re-setting-control, .re-team-row) [role=switch][aria-checked=true] > span { transform: translateX(var(--sz-16)); }

.re-colours { justify-content: flex-start; gap: var(--sp-8); }
.re-palette { display: flex; align-items: center; height: var(--sz-32); min-width: 0; }
.re-palette .re-palette-trigger {
  height: var(--sz-24);
  gap: var(--sp-8);
  border-radius: var(--r-inner);
  color: var(--re-quiet);
  font-size: 12px;
  white-space: nowrap;
}
.re-palette-trigger[aria-expanded=true], .re-palette-picker[hidden] { display: none; }
.re-bars, .re-depth-track { --re-tint-low: .28; --re-tint-mid: .62; }
.re-bars { display: inline-flex; gap: 2px; }
.re-bars i { background: var(--re-colour); width: 3px; height: var(--sp-12); border-radius: 2px; }
.re-bars i:first-child { opacity: var(--re-tint-low); }
.re-bars i:nth-child(2) { opacity: var(--re-tint-mid); }
.re-segment, .re-palette-picker {
  display: inline-flex;
  align-items: center;
  padding: var(--sp-4);
  border-radius: var(--r-seg);
  height: var(--sz-32);
  background: var(--re-fill);
}
.re-palette-picker, .re-palette-picker [role=radiogroup] { display: flex; gap: var(--sp-4); align-items: center; }
.re-palette-picker svg, .re-chevron { width: var(--sz-16); height: var(--sz-16); flex: none; }
.re-palette-picker button, .re-segment .re-segment-item {
  height: var(--sz-24);
  border-radius: var(--r-inner);
  border: 1px solid transparent;
  color: var(--re-muted);
}
.re-segment { min-width: 0; flex: none; }
.re-segment .re-segment-item { flex: 1 0 auto; padding: 0 var(--sp-8); white-space: nowrap; }
.re-palette-picker button { flex: none; width: var(--sz-24); padding: 0; }
:is(.re-palette-picker,.re-segment) button[aria-checked=true] {
  color: var(--re-ink);
  background-color: var(--re-base);
  border-color: var(--re-hairline);
}
.re-tray-divider { height: var(--sp-12); width: 1px; background: var(--re-line); }
.re-palette-swatch::after, .re-custom-palette[aria-checked=true]::after {
  content: "";
  width: var(--sp-12);
  height: var(--sp-12);
  border-radius: 50%;
  background: var(--re-dot, var(--re-colour));
}
@container (max-width: 400px) {
  .re-colours { padding-inline: var(--sp-8); gap: var(--sp-4); }
  .re-segment .re-segment-item { padding-inline: var(--sp-4); font-size: 12px; }
}
@container (max-width: 380px) {
  .re-colours .re-setting-title { font-size: 13px; }
  .re-palette-picker, .re-palette-picker [role=radiogroup] { gap: 0; }
}
@container (max-width: 320px) {
  .re-colours[data-open=true] .re-setting-title { display: none; }
  .re-colours[data-open=true] { padding-inline: 0; }
  .re-model-reasoning .re-setting-row { gap: var(--sp-4); padding-inline: var(--sp-4); }
}

.re-model-root { position: relative; display: inline-flex; }
.re-model-trigger { max-width: min(224px, 40vw); font-size: 12px; }
.re-model-trigger[aria-expanded=true] { background: var(--re-fill); }
.re-model-trigger .re-chevron { color: var(--re-muted); transform: rotate(90deg); }
.re-model-trigger[aria-expanded=true] .re-chevron { transform: rotate(-90deg); }
.re-model-name, .re-model-row-name, .re-model-option-name, .re-model-provider, .re-model-row-effort, .re-model-effort {
  display: block;
  min-width: 0;
  overflow: clip;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.re-model-effort, .re-model-row-effort { flex-shrink: 0; max-width: 42%; color: var(--re-accent); }
.re-model-menu-shell {
  position: absolute;
  right: 0;
  bottom: calc(100% + var(--sp-8));
  z-index: 1200;
  width: min(216px, var(--re-menu-width, calc(100vw - var(--sp-24))));
  translate: var(--re-menu-x, 0px) var(--re-menu-y, 0px);
}
.re-model-menu {
  position: relative;
  width: 100%;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: var(--r-seg);
  padding: var(--sp-4);
  background: var(--dsw-alias-bg-layer-2, var(--re-base));
  color: var(--re-ink);
}
.re-model-pane, .re-model-content, .re-model-body { min-width: 0; }
.re-model-back, .re-cap-open, .re-model-row { line-height: var(--sz-24); }
.re-model-row, .re-model-option, .re-subhead, .re-guide-nav, .re-team-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--sp-8);
  width: 100%;
}
.re-model-row {
  padding: var(--sp-4) var(--sp-8);
  gap: var(--sp-4);
  border-radius: var(--r-inner);
  position: relative;
}
.re-model-row::before {
  content: "";
  position: absolute;
  inset: 0 var(--sp-8) auto;
  border-top: 1px solid var(--re-line);
}
.re-model-row-name { flex: 1; text-align: start; }
.re-model-row-effort, .re-model-provider, .re-model-status, .re-model-error, .re-model-reasoning [role=alert] {
  font-size: 12px;
  line-height: var(--sz-16);
}
.re-model-status, .re-model-error, .re-model-reasoning [role=alert] {
  color: var(--re-muted);
  margin: 0;
  padding: var(--sp-8);
  white-space: normal;
  overflow-wrap: anywhere;
}
.re-directory-error {
  overflow: clip;
  white-space: nowrap;
  text-overflow: ellipsis;
  padding-inline: var(--sp-8);
  font-size: 12px;
  line-height: var(--sz-24);
}
.re-directory-error, .re-model-error, .re-model-reasoning [role=alert], .re-adapt-warning {
  color: var(--dsw-alias-state-danger-primary, var(--dsw-alias-label-primary));
}
.re-model-back { padding: 0; color: var(--re-muted); gap: 0; }
.re-subhead { padding-inline-end: var(--sp-8); font-weight: 500; }
.re-model-option { padding: var(--sp-4) var(--sp-8); border-radius: var(--r-inner); text-align: start; }
/* The model browser is the sole scroll viewport. Its heading and search stay outside. */
.re-model-pane {
  display: flex;
  flex-direction: column;
  max-block-size: calc(var(--re-menu-height, 100dvh) - 2 * var(--sp-4) - 2px);
}
.re-model-pane > :not(.re-model-list) { flex: none; }
.re-model-list {
  min-height: 0;
  max-block-size: calc(5 * (var(--sz-40) + var(--sp-4)));
  overflow-x: hidden;
  overflow-y: auto;
  overscroll-behavior-y: contain;
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.re-model-list::-webkit-scrollbar { display: none; width: 0; height: 0; }
.re-model-root .re-model-list .re-model-option:focus-visible { outline-offset: -2px; }
.re-model-list .re-model-option { height: auto; min-height: var(--sz-40); }
.re-model-option-copy { display: block; min-width: 0; }
.re-model-provider { color: var(--re-muted); }
.re-model-check { flex: none; width: var(--sz-16); text-align: center; }
.re-model-option[aria-checked=true] { background: var(--re-fill); font-weight: 500; }
.re-search {
  width: 100%;
  height: var(--sz-32);
  border: 1px solid var(--re-line);
  border-radius: var(--sp-8);
  margin-bottom: var(--sp-4);
  padding: 0 var(--sp-8);
  text-align: center;
  color: inherit;
  background: var(--re-base);
  font: inherit;
}
.re-pager { display: flex; align-items: center; justify-content: center; gap: var(--sp-4); font-size: 12px; color: var(--re-muted); font-variant-numeric: tabular-nums; }
.re-pager button { width: var(--sz-24); height: var(--sz-24); padding: 0; }
.re-pager span { min-width: var(--sz-40); text-align: center; }
.re-team-row {
  padding: var(--sp-8);
  line-height: var(--sz-24);
  white-space: normal;
}
.re-team-short { display: none; }

.re-model-menu[data-guidance-card]:not(:has(.re-model-error)) {
  height: 128px;
  display: flex;
  flex-direction: column;
}
.re-adapt-heading { padding-inline: var(--sp-8); line-height: var(--sz-24); font-weight: 600; }
.re-model-menu[data-guidance-card] .re-model-content { flex: 1; display: flex; flex-direction: column; justify-content: space-between; }
.re-model-menu[data-guidance-card] .re-model-body {
  display: flex;
  align-items: center;
  gap: var(--sp-8);
  min-height: var(--sz-24);
  padding-inline: var(--sp-8);
}
.re-model-menu[data-guidance-card] .re-model-body:has(.re-model-error) { flex-wrap: wrap; }
.re-model-menu[data-guidance-card] .re-team-row { padding: 0; font-size: 12px; line-height: var(--sz-16); }
.re-model-menu[data-guidance-card] .re-depth ~ .re-team-row { width: auto; flex: none; gap: var(--sp-4); }
.re-model-menu[data-guidance-card] .re-depth ~ .re-team-row .re-team-full { display: none; }
.re-model-menu[data-guidance-card] .re-depth ~ .re-team-row .re-team-short { display: inline; }
.re-model-menu[data-guidance-expanded]:not(:has(.re-model-error)) { height: 280px; }
.re-adapt-open-row, .re-adapt-actions {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--sp-8);
  padding-inline: var(--sp-4);
}
.re-model-menu :is(.re-adapt-actions,.re-adapt-open-row) > button {
  width: 100%;
  min-width: 0;
  height: var(--sz-32);
  padding: 0 var(--sp-4);
  border-radius: var(--sp-8);
  font-size: 12px;
  white-space: nowrap;
}
.re-model-menu [data-re-variant=primary] { background: var(--re-ink); color: var(--re-base); }
.re-model-menu [data-re-variant=outline] { border: 1px solid var(--dsw-alias-border-l2); }
.re-guide { padding-inline: var(--sp-8); }
.re-guide-page { margin-top: var(--sp-4); overflow: clip; }
.re-guide-text {
  height: 192px;
  column-count: 1;
  column-gap: 0;
  column-fill: auto;
  white-space: normal;
  overflow-wrap: anywhere;
  font-size: 12px;
  line-height: var(--sz-16);
  color: var(--re-muted);
}
.re-adapt > * { margin: 0 0 var(--sp-8); }
.re-adapt-switches { padding-inline-start: var(--sp-16); list-style: disc; }
.re-adapt-steps span { display: block; }
.re-adapt-yaml, .re-adapt-steps code { font-size: inherit; line-height: inherit; white-space: pre-wrap; overflow-wrap: anywhere; color: var(--re-ink); }
.re-adapt-panel-line, .re-adapt-label { color: var(--re-ink); font-weight: 600; }
.re-adapt-arrow { margin-inline-end: var(--sp-4); }
@media (prefers-reduced-motion: no-preference) {
  :is(.re-setting-control, .re-team-row) [role=switch] > span { transition: transform 150ms ease; }
  .re-palette-picker:not([hidden]) { animation: re-reveal 140ms ease-out; transform-origin: left center; }
  @keyframes re-reveal { from { opacity: 0; transform: scaleX(.92); } }
}
`
