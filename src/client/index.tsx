/**
 * Session-scoped model and reasoning-effort control for the DSH composer model seat.
 *
 * The control deliberately follows DSH's own session model-selection contract:
 * `sessions.models()` supplies the exact current route and its adapter-owned
 * effort metadata; `sessions.selectModel()` submits the complete selection for
 * the next assembled turn. The slider adapts to whatever effort levels the
 * current model exposes — their count and order are the adapter's, never
 * assumed here.
 *
 * @module dsh-reasoning-effort/client
 */
import { useEffect, useId, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react'
import type { ButtonHTMLAttributes, ComponentType, CSSProperties, KeyboardEvent as ReactKeyboardEvent, ReactNode } from 'react'
import { BorderBeam } from 'border-beam'
import type { Context as ClientContext } from '@deepseek-ai/cordis'
import type {} from '@deepseek-ai/dsh-client-locale/client'
import type {} from '@deepseek-ai/dsh-client-ui-renderer/client'
import type {} from '@deepseek-ai/dsh-client-ui-conversation/client'
import type {} from '@deepseek-ai/dsh-client-ui-settings/client'
import type { PropsLocale } from '@deepseek-ai/dsh-client-ui-slots'
import type { ModelSelection, SessionId } from '@deepseek-ai/dsh-api-remotes/client'
import type {
  ModelDirectory,
  ModelDirectoryResolver,
  ModelDirectoryState,
} from '@deepseek-ai/dsh-client-ui-model-selection/client'
import {
  en,
  NS,
  zh,
  type ReasoningEffortTranslate,
} from './locales.js'
import { BEAM_CSS, CSS } from './styles.js'
import { SLIDER_CSS } from './slider-styles.js'
import { PixelField } from './pixel-field.js'
import { Back, Choices, Chevron, GuidePages } from './controls.js'
import { registerModelSettings } from './model-settings.js'
import { displayLevelName, effortStops, levelsText, type EffortStop } from './levels.js'
import { positionModelMenu } from './menu-position.js'
import { requireAcceptedSelection, unsupportedEffort } from './selection.js'
import { ContextBudgetMenu, type ContextBudgetRpc } from './context-budget.js'
import {
  clientCapabilities,
  LOG_PREFIX,
  unsupportedMessage,
  type ClientSlotsLike,
} from './compat.js'
import {
  DEFAULT_PALETTE_ID,
  PALETTES,
  paletteOrDefault,
} from './palettes.js'
// Agent briefs inlined as text at build time; the copied document picks one by
// the active locale.
import agentTutorialEn from './agent-tutorial.en.md'
import agentTutorialZh from './agent-tutorial.zh.md'

// rc.4 provides these controls. Older hosts can still use the plugin without them.
type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant: 'primary' | 'outline' | 'ghost' }
type SwitchProps = { checked: boolean; label: string; onChange: (value: boolean) => void; disabled?: boolean; title?: string }
type ModalProps = {
  open: boolean; tone: 'warning'; title: string; closeLabel: string; onClose: () => void
  footer: ReactNode; children: ReactNode
}
type HostControls = { Button?: ComponentType<ButtonProps>; Switch?: ComponentType<SwitchProps>; Modal?: ComponentType<ModalProps> }
declare const require: (id: '@deepseek-ai/dsh-client-ui-primitives') => HostControls
function loadHostControls(): HostControls {
  try { return require('@deepseek-ai/dsh-client-ui-primitives') ?? {} } catch { return {} }
}
const { Button: HostButton, Switch: HostSwitch, Modal: HostModal } = loadHostControls()

function GuidanceButton({ variant, ...props }: ButtonProps) {
  return HostButton ? <HostButton type="button" variant={variant} {...props} />
    : <button type="button" data-re-variant={variant} {...props} />
}

/** One selectable effort exactly as the owning adapter advertised it. */
/** Host RPC result envelope (matches `@deepseek-ai/dsh-host-apiproxy`). */
type ReRpcResult<T> =
  | { ok: true; value: T }
  | { ok: false; error: { code: string; message: string } }

interface HostRpc {
  call(channel: string, endpoint: string, payload?: unknown): Promise<unknown>
}

/** Channel the Host half registers its guidance endpoints on. */
const ADAPT_CHANNEL = '/dsh-reasoning-effort'

/** One guidance result from the Host half. */
interface AdaptGuidance {
  readonly provider: string
  readonly model: string
  readonly userDeclared: boolean
  readonly needsGuide: boolean
  readonly reason: 'missing' | 'mismatch' | 'none'
  readonly current: string[]
  readonly expected: string[]
  readonly matched: boolean
  readonly mode: 'replace' | 'insert'
  readonly noteKey: 'glm52' | 'kimiK3' | null
  readonly note: string | null
  readonly warning: 'developerRole' | null
  readonly entryHead: string | null
  readonly fieldBlock: string | null
  readonly entryLine: string
  readonly entryPath: string
  readonly modelIndent: number
  readonly settingsPath: string | null
}

/** The client-facing guidance service (Client→Host over the Connection RPC). */
interface AdaptationService {
  diagnose(provider: string, model: string): Promise<AdaptGuidance | null>
}

/**
 * Localized field-block template for a model the knowledge base does not know.
 *
 * Keep the template focused on the declaration; endpoint-specific compatibility
 * fields belong in the guidance, not in a generic copy-ready block.
 */
function templateSnippet(t: ReasoningEffortTranslate, modelIndent: number): string {
  const fieldPrefix = ' '.repeat(modelIndent + 2)
  const valuePrefix = ' '.repeat(modelIndent + 4)
  return [
    `${fieldPrefix}reasoningEfforts:`,
    `${valuePrefix}low: "low"        # ${t('yaml.keyComment')}`,
    `${valuePrefix}high: "high"      # ${t('yaml.valueComment')}`,
  ].join('\n')
}

function configDocumentName(path: string | null): string {
  return path?.split(/[\\/]/u).at(-1) || 'settings.yaml'
}

function guidanceNote(guidance: AdaptGuidance, t: ReasoningEffortTranslate): string {
  if (guidance.note !== null) return guidance.note
  if (guidance.noteKey === 'glm52') return t('knowledge.glm52')
  if (guidance.noteKey === 'kimiK3') return t('knowledge.kimiK3')
  return t('knowledge.unknown')
}

function guidanceWarning(guidance: AdaptGuidance, t: ReasoningEffortTranslate): string | null {
  return guidance.warning === 'developerRole' ? t('warning.developerRole') : null
}

function guidanceSnippet(guidance: AdaptGuidance, t: ReasoningEffortTranslate): string {
  const block = guidance.fieldBlock ?? templateSnippet(t, guidance.modelIndent)
  return guidance.entryHead === null ? block : `${guidance.entryHead}\n${block}`
}

/**
 * The whole document a user hands to an agent: what was observed, what to do,
 * the level-declaration rules, and the suggested block as a starting point.
 * The rules themselves live in the markdown briefs so they can be reviewed and
 * revised as documents rather than as dictionary strings.
 */
function agentBrief(
  guidance: AdaptGuidance,
  snippet: string,
  tutorial: string,
  warning: string | null,
  t: ReasoningEffortTranslate,
): string {
  const facts = [
    t('agent.facts', {
      provider: guidance.provider,
      model: guidance.model,
      path: guidance.settingsPath ?? '-',
      entryPath: guidance.entryPath,
      entryLine: guidance.entryLine,
      current: levelsText(guidance.current, t),
      expected: guidance.matched ? levelsText(guidance.expected, t) : t('level.none'),
    }),
    ...(warning === null ? [] : [t('agent.warningLine', { warning })]),
  ].join('\n')
  return [
    t('agent.intro'),
    '',
    t('agent.factsHeading'),
    facts,
    '',
    tutorial.trim(),
    '',
    `## ${t('agent.snippetHeading')}`,
    '',
    '```yaml',
    snippet,
    '```',
    '',
  ].join('\n')
}

/** Wrap the Host RPC channel in typed helpers; null while the Host half is absent. */
function makeAdaptationService(rpc: HostRpc | undefined): AdaptationService | null {
  if (rpc === undefined) return null
  const call = async <T,>(endpoint: string, payload?: unknown): Promise<T | null> => {
    try {
      const result = (await rpc.call(ADAPT_CHANNEL, endpoint, payload)) as ReRpcResult<T>
      return result.ok ? result.value : null
    } catch {
      return null
    }
  }
  return {
    diagnose: (provider, model) => call<AdaptGuidance>('diagnose', { provider, model }),
  }
}

/** Copy text to the clipboard, falling back to a transient textarea selection. */
async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const previous = document.activeElement
    const textarea = document.createElement('textarea')
    try {
      textarea.value = text
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      return document.execCommand('copy')
    } catch {
      return false
    } finally {
      const restore = document.activeElement === textarea
      textarea.remove()
      if (restore && previous instanceof HTMLElement && previous.isConnected) previous.focus({ preventScroll: true })
    }
  }
}

/** The slice of the locale service this half reads: the active language id. */
interface LocaleRuntimeLike {
  getLocale(): { active: string }
}

interface ModelSeatInjectedProps {
  readonly sessionId: SessionId
  readonly locked: boolean
  readonly available: boolean
  readonly controller: ModelDirectory
  readonly directory: ModelDirectory['store']
  readonly load: () => void
  readonly select: (selection: ModelSelection) => Promise<boolean>
  readonly adapt: AdaptationService | null
  /** Rules document for the active locale, read at copy time. */
  readonly agentTutorial: () => string
  readonly setTeamEnabled?: (enabled: boolean) => Promise<void>
  readonly contextBudgetRpc?: ContextBudgetRpc
}

type ModelSeatProps = ModelSeatInjectedProps & PropsLocale<typeof NS>

type TeamOption = (locked: boolean, dismiss: () => void) => ReactNode

/** Optional session hooks supplied by hosts with Agent Teams. */
interface TeamSessionHooks {
  useProjection(name: 'agentTeam'): { enabled: boolean } | undefined
  useProjection(name: 'modelSelection'): { lastUsed: ModelSelection | null } | undefined
  useSession(select: (snapshot: { subagent?: unknown }) => boolean): boolean
  useSessions(select: (state: { byId: Record<string, { origin?: string } | undefined> }) => boolean): boolean
}

const SLOT = 'conversation.input.model'
const SETTINGS_SLOT = 'settings.general.item'
const ENABLED_STORAGE_KEY = 'dsh-reasoning-effort.enabled'
const LEGACY_ENABLED_STORAGE_KEY = '@dsh-external/dsh-reasoning-effort.enabled'
/** LOCAL ADDITION: particle palette id. */
const PALETTE_STORAGE_KEY = 'dsh-reasoning-effort.palette'
const STYLE_STORAGE_KEY = 'dsh-reasoning-effort.style'
/**
 * Services this half must hold before the seat can register.
 *
 * `slots`, `modelDirectories`, `connection` and `locale` are called directly.
 * `remote` and `remote.session` are required *indirectly* and cannot be dropped
 * just because no line here names them: `modelDirectories.directoryFor(sessionId)`
 * returns the model-selection service, whose own methods run through a Cordis
 * service proxy that borrows the **caller's** ctx. The official
 * `dsh-client-ui-model-selection/lib/client.js` reads `this.ctx.remote.session`
 * inside that call, so a row without these two inject entries fails at
 * `directoryFor` with `cannot get property "remote.session" without inject` —
 * the seat never registers and the composer silently falls back to the shipped
 * model selector.
 *
 * The `@deepseek-ai/dsh-api-remotes/client` import above stays type-only: it
 * contributes no runtime require, so these entries declare the caller's service
 * permission, not a value dependency of this bundle.
 */
export const inject = ['slots', 'modelDirectories', 'connection', 'locale', 'remote', 'remote.session']

function readEnabledPreference(): boolean {
  try {
    const current = window.localStorage.getItem(ENABLED_STORAGE_KEY)
    const stored = current ?? window.localStorage.getItem(LEGACY_ENABLED_STORAGE_KEY)
    return stored !== 'false'
  } catch {
    return true
  }
}

let enabledPreference = readEnabledPreference()
const enabledListeners = new Set<() => void>()

const enabledStore = {
  getSnapshot: () => enabledPreference,
  subscribe: (listener: () => void) => {
    enabledListeners.add(listener)
    return () => enabledListeners.delete(listener)
  },
  set: (enabled: boolean, persist = true) => {
    if (enabledPreference === enabled) return
    enabledPreference = enabled
    if (persist) {
      try {
        window.localStorage.setItem(ENABLED_STORAGE_KEY, String(enabled))
      } catch {
        // The current page still follows the choice when storage is unavailable.
      }
    }
    enabledListeners.forEach((listener) => listener())
  },
}

/** Slider palette preference, synchronized across tabs. */
function validPalette(id: string): boolean {
  return /^#[0-9a-f]{6}$/i.test(id) || PALETTES.some(palette => palette.id === id)
}

function paletteColor(id: string): string {
  return /^#[0-9a-f]{6}$/i.test(id) ? id : paletteOrDefault(id).accent
}

function appearancePreference(key: string, fallback: string, valid: (id: string) => boolean) {
  let value = fallback
  try {
    const stored = window.localStorage.getItem(key)
    if (stored !== null && valid(stored)) value = stored
  } catch { /* Use the default when storage is unavailable. */ }

  const listeners = new Set<() => void>()
  return {
    getSnapshot: () => value,
    subscribe: (listener: () => void) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    set: (id: string | null, persist = true) => {
      const next = id !== null && valid(id) ? id : fallback
      if (value === next) return
      value = next
      if (persist) {
        try { window.localStorage.setItem(key, next) } catch { /* Keep the choice in this tab. */ }
      }
      listeners.forEach(listener => listener())
    },
  }
}

const paletteStore = appearancePreference(PALETTE_STORAGE_KEY, DEFAULT_PALETTE_ID, validPalette)
const styleStore = appearancePreference(STYLE_STORAGE_KEY, 'beam', id => id === 'beam' || id === 'particles')

function currentModel(state: ModelDirectoryState) {
  if (state.current === null) return undefined
  const group = state.groups.find((candidate) => candidate.id === state.current?.provider)
  return group?.models.find((candidate) => candidate.id === state.current?.model)
}

function clampIndex(value: number, count: number): number {
  return Math.max(0, Math.min(count - 1, Math.round(value)))
}

// Mount only at maximum depth. Leaving this style or the menu stops the renderer.
function ParticleTrack({ color }: { color: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const field = new PixelField(canvas, motion)
    field.setColor(color)
    field.setActive(true)
    const resize = new ResizeObserver(() => field.resize())
    resize.observe(canvas)
    const sync = () => field.sync()
    document.addEventListener('visibilitychange', sync)
    motion.addEventListener('change', sync)
    return () => {
      resize.disconnect()
      document.removeEventListener('visibilitychange', sync)
      motion.removeEventListener('change', sync)
      field.setActive(false)
    }
  }, [color])
  return <canvas ref={canvasRef} className="re-depth-canvas" aria-hidden="true" />
}

interface EffortSliderProps {
  readonly palette: string
  readonly particles: boolean
  readonly levels: readonly EffortStop[]
  readonly selectedPosition: number
  readonly selectedName: string
  readonly mappedEffort?: string
  readonly invalidEffort?: string
  readonly busy: boolean
  readonly error: string | null
  readonly onSelect: (stop: EffortStop, position: number) => void
  readonly onTopChange?: (top: boolean | null) => void
  readonly t: ReasoningEffortTranslate
}

function EffortSlider({ palette, particles, levels, selectedPosition, selectedName, mappedEffort, invalidEffort, busy, error, onSelect, onTopChange, t }: EffortSliderProps) {
  const [dragPreview, setPreview] = useState(selectedPosition)
  const [dragging, setDragging] = useState(false)
  const fillId = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const thumbRef = useRef<HTMLSpanElement>(null)
  const grabOffset = useRef(0)
  const previewFrameRef = useRef<number | null>(null)
  const previewRef = useRef(selectedPosition)
  const lastPointerXRef = useRef(0)
  const pointerActiveRef = useRef(false)
  const activePointerIdRef = useRef<number | null>(null)
  const globalPointerMoveRef = useRef<((event: PointerEvent) => void) | null>(null)
  const globalPointerEndRef = useRef<((event: PointerEvent) => void) | null>(null)
  const globalPointerCancelRef = useRef<((event: PointerEvent) => void) | null>(null)
  const count = levels.length
  const raw = dragging ? dragPreview : selectedPosition
  const index = clampIndex(raw, count)
  // Keep the stored fractional position. A committed top stop fills the capsule.
  const isTop = (invalidEffort === undefined || dragging) && index === count - 1
    && (!dragging || raw >= count - 1)
  const preview = isTop ? count - 1 : raw
  const empty = dragging ? preview === 0 : invalidEffort !== undefined || index === 0

  const draggingTop = dragging ? isTop : null
  useLayoutEffect(() => { onTopChange?.(draggingTop) }, [onTopChange, draggingTop])
  useLayoutEffect(() => () => onTopChange?.(null), [onTopChange])

  const commit = (raw: number) => {
    const stop = levels[clampIndex(raw, count)]
    if (!busy && stop !== undefined) onSelect(stop, raw)
  }

  const rawFromPointer = (input: HTMLInputElement, clientX: number) => {
    // The dot has a 4px margin. The classic thumb travels flush to the ends.
    const bounds = input.parentElement?.getBoundingClientRect()
    if (!bounds) return previewRef.current
    const span = particles && thumbRef.current ? thumbRef.current.offsetWidth : bounds.height
    const travel = bounds.width - span
    if (travel <= 0 || levels.length < 2) return previewRef.current
    const offset = clientX - bounds.left - grabOffset.current - span / 2
    return Math.max(0, Math.min(1, offset / travel)) * (levels.length - 1)
  }

  const queuePointerPreview = (raw: number) => {
    previewRef.current = raw
    if (previewFrameRef.current !== null) return
    previewFrameRef.current = requestAnimationFrame(() => {
      previewFrameRef.current = null
      setPreview(previewRef.current)
    })
  }

  const beginDragging = (input: HTMLInputElement, pointerId: number, clientX: number) => {
    if (pointerActiveRef.current) return
    // Keep the grabbed point under the pointer, including at both end stops.
    const thumb = thumbRef.current?.getBoundingClientRect()
    grabOffset.current = thumb && clientX >= thumb.left && clientX <= thumb.right
      ? clientX - (thumb.left + thumb.width / 2) : 0
    pointerActiveRef.current = true
    activePointerIdRef.current = pointerId
    setDragging(true)
    lastPointerXRef.current = clientX
    previewRef.current = rawFromPointer(input, clientX)
    setPreview(previewRef.current)
    try {
      if (!input.hasPointerCapture(pointerId)) input.setPointerCapture(pointerId)
    } catch {
      // The window-level pointer listeners below remain the reliable fallback.
    }
  }

  const moveDragging = (input: HTMLInputElement, pointerId: number, clientX: number) => {
    if (!pointerActiveRef.current || activePointerIdRef.current !== pointerId) return
    lastPointerXRef.current = clientX
    queuePointerPreview(rawFromPointer(input, clientX))
  }

  const endDrag = (input: HTMLInputElement | null, pointerId?: number) => {
    if (pointerId !== undefined && activePointerIdRef.current !== pointerId) return
    if (previewFrameRef.current !== null) cancelAnimationFrame(previewFrameRef.current)
    previewFrameRef.current = null
    pointerActiveRef.current = false
    activePointerIdRef.current = null
    setDragging(false)
    if (input !== null && pointerId !== undefined && input.hasPointerCapture(pointerId)) {
      input.releasePointerCapture(pointerId)
    }
  }

  const stopDragging = (input: HTMLInputElement, pointerId?: number, clientX?: number) => {
    if (!pointerActiveRef.current) return
    if (pointerId !== undefined && activePointerIdRef.current !== pointerId) return
    // The anchor may reflow between the last pointer move and release.
    const raw = clientX === undefined || clientX === lastPointerXRef.current ? previewRef.current : rawFromPointer(input, clientX)
    endDrag(input, pointerId)
    commit(raw)
  }

  globalPointerMoveRef.current = (event) => {
    const input = inputRef.current
    if (input !== null) moveDragging(input, event.pointerId, event.clientX)
  }
  globalPointerEndRef.current = (event) => {
    const input = inputRef.current
    if (input !== null) stopDragging(input, event.pointerId, event.clientX)
  }
  globalPointerCancelRef.current = (event) => {
    endDrag(inputRef.current, event.pointerId)
  }

  useEffect(() => {
    const move = (event: PointerEvent) => globalPointerMoveRef.current?.(event)
    const end = (event: PointerEvent) => globalPointerEndRef.current?.(event)
    const cancel = (event: PointerEvent) => globalPointerCancelRef.current?.(event)
    window.addEventListener('pointermove', move, true)
    window.addEventListener('pointerup', end, true)
    window.addEventListener('pointercancel', cancel, true)
    return () => {
      if (previewFrameRef.current !== null) cancelAnimationFrame(previewFrameRef.current)
      window.removeEventListener('pointermove', move, true)
      window.removeEventListener('pointerup', end, true)
      window.removeEventListener('pointercancel', cancel, true)
    }
  }, [])

  const onKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    const current = clampIndex(Number(event.currentTarget.value), levels.length)
    let target: number | undefined
    if (event.key === 'ArrowLeft' || event.key === 'ArrowDown' || event.key === 'PageDown') {
      target = Math.max(0, current - 1)
    } else if (event.key === 'ArrowRight' || event.key === 'ArrowUp' || event.key === 'PageUp') {
      target = Math.min(levels.length - 1, current + 1)
    } else if (event.key === 'Home') {
      target = 0
    } else if (event.key === 'End') {
      target = levels.length - 1
    }
    if (target === undefined) return
    event.preventDefault()
    commit(target)
  }

  const style = { '--re-ratio': preview / (count - 1) } as CSSProperties

  const previewStop = levels[index]
  const previewName = dragging ? displayLevelName(previewStop.rung, t) : selectedName
  const mapped = dragging ? previewStop.send : mappedEffort
  const actualLabel = mapped === undefined ? undefined : t('effort.actual', { effort: mapped })
  const valueText = actualLabel === undefined ? previewName : `${previewName} · ${actualLabel}`
  const title = error !== null ? t('effort.failed', { error })
    : invalidEffort !== undefined && !dragging ? t('effort.reselect', { effort: invalidEffort })
    : t('effort.title', { effort: valueText })

  return (
    <div
      className={`re-effort re-depth has-readout${dragging ? ' is-dragging' : ''}${busy ? ' is-busy' : ''}${error === null ? '' : ' is-error'}`}
      data-palette={palette}
      data-top={isTop ? 'true' : undefined}
      title={title}
    >
      {/* Visual duplicate of the range input's aria-valuetext, so it is hidden
          from assistive tech rather than announced twice. */}
      <div className="re-depth-header" aria-hidden="true">
        <span className="re-depth-label">{t('effort.label')}</span>
        <span className="re-depth-value" title={previewName}>{previewName}</span>
        {mapped !== undefined && (
          <span className="re-depth-mapping" title={actualLabel}>→ {mapped}</span>
        )}
      </div>
      <div className="re-depth-speed" aria-hidden="true"><span>{t('effort.faster')}</span><span>{t('effort.smarter')}</span></div>
      <div
        className="re-depth-slider"
        data-particles={particles || undefined}
        data-top={isTop ? 'true' : undefined}
        data-empty={empty ? 'true' : undefined}
        style={style}
      >
        <svg className="re-depth-track" aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id={fillId}>
              <stop offset="0%" stopOpacity="var(--re-tint-low)" />
              <stop offset="50%" stopOpacity="var(--re-tint-mid)" />
              <stop offset="100%" />
            </linearGradient>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${fillId})`} />
        </svg>
        {particles && isTop && <ParticleTrack color={paletteColor(palette)} />}
        <input
          ref={inputRef}
          className="re-depth-input"
          type="range"
          min="0"
          max={count - 1}
          step="0.01"
          value={preview}
          disabled={busy}
          aria-label={t('effort.label')}
          aria-valuetext={valueText}
          onChange={(event) => {
            if (!pointerActiveRef.current) commit(Number(event.currentTarget.value))
          }}
          onPointerDown={(event) => {
            event.preventDefault()
            event.currentTarget.focus()
            beginDragging(event.currentTarget, event.pointerId, event.clientX)
          }}
          onBlur={(event) => {
            stopDragging(event.currentTarget)
          }}
          onKeyDown={onKeyDown}
        />
        <span ref={thumbRef} className="re-depth-thumb" aria-hidden="true" />
      </div>
      {error === null ? null : <span className="re-effort-sr" role="status">{error}</span>}
    </div>
  )
}

interface VisualChoice {
  readonly rung: string
  readonly position?: number
  readonly effort?: string
}

function visualChoiceKey(sessionId: SessionId, provider?: string, model?: string): string {
  return 'dsh-reasoning-effort.rung.' + JSON.stringify([sessionId, provider, model])
}

function readVisualChoice(key: string): VisualChoice | null {
  let raw: string | null = null
  try {
    raw = window.localStorage.getItem(key)
    if (raw?.startsWith('{')) {
      const value = JSON.parse(raw)
      if (typeof value?.rung === 'string') {
        return {
          rung: value.rung,
          position: Number.isFinite(value.position) ? value.position : undefined,
          effort: typeof value.effort === 'string' ? value.effort : undefined,
        }
      }
    }
  } catch { /* Storage is optional. Earlier versions saved a plain rung ID. */ }
  return raw === null ? null : { rung: raw }
}

interface EffortRequest {
  readonly directory: ModelDirectory
  readonly provider: string
  readonly model: string
  readonly choice: VisualChoice
  readonly send: string
  readonly previous: string | undefined
  readonly saving: boolean
  readonly error?: string
}

function ModelSeat(props: ModelSeatProps) {
  const runtime = props as ModelSeatProps & Partial<TeamSessionHooks>
  if (!props.setTeamEnabled || !HostSwitch || !HostModal || typeof runtime.useProjection !== 'function'
    || typeof runtime.useSession !== 'function' || typeof runtime.useSessions !== 'function') {
    return <AdvancedModelSelect {...props} />
  }
  return <ModelSeatWithTeam key={props.sessionId} {...runtime as ModelSeatProps & TeamSessionHooks}
    Switch={HostSwitch} Modal={HostModal} setTeamEnabled={props.setTeamEnabled} />
}

/** Read and update the same session mode as DSH's own model menu. */
function ModelSeatWithTeam({
  useProjection, useSession, useSessions, setTeamEnabled, Switch, Modal, ...props
}: ModelSeatProps & TeamSessionHooks & {
  setTeamEnabled: (enabled: boolean) => Promise<void>
  Switch: ComponentType<SwitchProps>
  Modal: ComponentType<ModalProps>
}) {
  const team = useProjection('agentTeam')
  const selection = useProjection('modelSelection')
  const addressedChild = useSession(snapshot => Boolean(snapshot.subagent))
  const listedChild = useSessions(state => state.byId[props.sessionId]?.origin === 'subagent')
  const [pending, setPending] = useState(false)
  const [confirming, setConfirming] = useState(false)
  const [failure, setFailure] = useState<string | null>(null)
  const { t } = props
  if (typeof team?.enabled !== 'boolean' || addressedChild || listedChild) return <AdvancedModelSelect {...props} />

  const save = async (enabled: boolean) => {
    if (pending) return
    setPending(true)
    setFailure(null)
    try {
      await setTeamEnabled(enabled)
      setConfirming(false)
    } catch (error) {
      setFailure(t('team.failed', { message: error instanceof Error ? error.message : String(error) }))
    } finally {
      setPending(false)
    }
  }
  const cancel = () => {
    if (pending) return
    setConfirming(false)
    setFailure(null)
  }
  return <>
    <AdvancedModelSelect {...props} teamOption={(locked, dismiss) => <>
      <div className="re-team-row">
        <span className="re-team-full">{t('team.toggle')}</span>
        <span className="re-team-short" title={t('team.toggle')}>{t('team.short')}</span>
        <Switch checked={team.enabled} label={t('team.toggle')} title={t('team.help')}
          disabled={locked || pending || selection === undefined} onChange={enabled => {
            if (!enabled && selection?.lastUsed != null) {
              dismiss()
              setFailure(null)
              setConfirming(true)
            } else void save(enabled)
          }} />
      </div>
      {failure ? <div className="re-model-error" role="status">{failure}</div> : null}
    </>} />
    {confirming ? <Modal open tone="warning" title={t('team.disableTitle')} closeLabel={t('team.close')} onClose={cancel}
      footer={<>
        <GuidanceButton variant="outline" disabled={pending} data-modal-autofocus onClick={cancel}>{t('team.cancel')}</GuidanceButton>
        <GuidanceButton variant="primary" disabled={pending} onClick={() => void save(false)}>{t('team.disable')}</GuidanceButton>
      </>}>
      <p>{t('team.disableNotice')}</p>
      {failure ? <p role="alert" className="re-model-error">{failure}</p> : null}
    </Modal> : null}
  </>
}

function AdvancedModelSelect({
  sessionId,
  locked,
  available,
  controller,
  directory,
  load,
  select,
  adapt,
  agentTutorial,
  teamOption,
  contextBudgetRpc,
  t,
}: ModelSeatProps & { teamOption?: TeamOption }) {
  const state = useSyncExternalStore(
    (notify) => directory.subscribe(notify),
    () => directory.getSnapshot(),
  )
  const [open, setOpen] = useState(false)
  const [modelsOpen, setModelsOpen] = useState(false)
  const [guidanceResult, setGuidanceResult] = useState<AdaptGuidance | null>(null)
  const [guidanceBusy, setGuidanceBusy] = useState(false)
  const [guidanceFailed, setGuidanceFailed] = useState(false)
  const [panelOpen, setPanelOpen] = useState(false)
  const palette = useSyncExternalStore(paletteStore.subscribe, paletteStore.getSnapshot)
  const particles = useSyncExternalStore(styleStore.subscribe, styleStore.getSnapshot) === 'particles'
  const [draggingTop, setDraggingTop] = useState<boolean | null>(null)
  const [dshTheme, setDshTheme] = useState<'dark' | 'light'>('light')
  const [reducedMotion, setReducedMotion] = useState(false)
  useLayoutEffect(() => {
    if (!open) return
    const body = document.body
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => {
      setDshTheme(body.hasAttribute('data-ds-dark-theme') ? 'dark' : 'light')
      setReducedMotion(motion.matches)
    }
    sync()
    const observer = new MutationObserver(sync)
    observer.observe(body, { attributes: true, attributeFilter: ['data-ds-dark-theme'] })
    motion.addEventListener('change', sync)
    return () => {
      observer.disconnect()
      motion.removeEventListener('change', sync)
    }
  }, [open])
  const [effortRequest, setEffortRequest] = useState<EffortRequest | null>(null)
  const activeRequest = effortRequest?.directory === controller
    && effortRequest.provider === state.current?.provider && effortRequest.model === state.current.model
    ? effortRequest : null
  const busy = activeRequest?.saving === true || state.status === 'loading' || state.status === 'selecting'
  const guideWasOpen = useRef(false)
  const listWasOpen = useRef(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    if (!open || rootRef.current === null || menuRef.current === null) return
    return positionModelMenu(rootRef.current, menuRef.current)
  }, [open, modelsOpen])
  useLayoutEffect(() => {
    const menu = menuRef.current
    if (open && menu) {
      if (panelOpen !== guideWasOpen.current) {
        menu.querySelector<HTMLButtonElement>(panelOpen ? '.re-adapt-cancel' : '.re-adapt-open')?.focus()
      }
      const active = document.activeElement
      const lostFocus = active === document.body || (menu.contains(active) && active?.matches(':disabled'))
      if (modelsOpen && (!listWasOpen.current || lostFocus)) {
        const selected = menu.querySelector<HTMLButtonElement>('[role="radio"][aria-checked="true"]:enabled')
        const first = menu.querySelector<HTMLButtonElement>('[role="radio"]:enabled')
        const target = selected ?? first ?? menu.querySelector<HTMLButtonElement>('.re-model-back')
        target?.focus()
      } else if (!modelsOpen && listWasOpen.current) {
        const row = menu.querySelector<HTMLButtonElement>('.re-model-row:enabled')
        const target = row ?? triggerRef.current
        target?.focus()
      }
    }
    listWasOpen.current = open && modelsOpen
    guideWasOpen.current = open && panelOpen
  }, [open, modelsOpen, busy, panelOpen])
  const choice = currentModel(state)
  const offered = choice?.reasoning?.efforts.map(level => level.id) ?? []
  const levels = effortStops(offered)
  const preferenceKey = visualChoiceKey(sessionId, state.current?.provider, state.current?.model)
  const visualPreference = useRef<{ key: string; choice: VisualChoice | null } | null>(null)
  if (visualPreference.current?.key !== preferenceKey) {
    visualPreference.current = { key: preferenceKey, choice: readVisualChoice(preferenceKey) }
  }
  const projected = state.current?.reasoningEffort ?? choice?.reasoning?.defaultEffort
  // A successful select RPC can precede the session event that updates current.
  const awaitingProjection = activeRequest !== null && activeRequest.error === undefined && state.status !== 'error'
    && projected === activeRequest.previous && projected !== activeRequest.send && offered.includes(activeRequest.send)
  const selectedEffort = awaitingProjection ? activeRequest.send : state.current?.reasoningEffort
  useEffect(() => {
    if (effortRequest && (!activeRequest || (!effortRequest.saving && !awaitingProjection
      && (effortRequest.error === undefined || projected !== effortRequest.previous)))) {
      setEffortRequest(null)
    }
  }, [effortRequest, activeRequest, awaitingProjection, projected])
  const invalidEffort = choice === undefined ? undefined : unsupportedEffort(selectedEffort, choice.reasoning?.efforts)
  const effective = selectedEffort ?? choice?.reasoning?.defaultEffort
  const preferredChoice = activeRequest && activeRequest.error === undefined ? activeRequest.choice : visualPreference.current.choice
  const preferred = levels.findIndex(stop => stop.rung === preferredChoice?.rung && stop.send === effective
    && (preferredChoice.effort === undefined || preferredChoice.effort === stop.send))
  const selectedIndex = preferred >= 0 ? preferred : Math.max(0, levels.findIndex(stop => stop.rung === effective))
  const position = preferredChoice?.position
  const selectedPosition = position !== undefined && position >= 0 && position <= levels.length - 1
    && Math.round(position) === preferred ? position : selectedIndex
  const settledTop = levels.length >= 2 && invalidEffort === undefined && selectedPosition === levels.length - 1
  const beamActive = !particles && !modelsOpen && !panelOpen && levels.length >= 2 && (draggingTop ?? settledTop)
  const visualId = preferred >= 0 ? preferredChoice?.rung : effective
  const effortName = invalidEffort !== undefined ? t('effort.invalid', { effort: invalidEffort })
    : visualId == null ? t('model.defaultEffort') : displayLevelName(visualId, t)
  const modelLabel = choice?.name ?? state.current?.model ?? t('model.select')
  const provider = state.current?.provider
  const modelId = state.current?.model
  // Hide a previous model's result during the render before the effect clears it.
  const guidance = guidanceResult?.provider === provider && guidanceResult?.model === modelId
    ? guidanceResult
    : null
  const localizedNote = guidance === null ? '' : guidanceNote(guidance, t)
  const localizedWarning = guidance === null ? null : guidanceWarning(guidance, t)
  const localizedSnippet = guidance === null ? '' : guidanceSnippet(guidance, t)

  useEffect(() => {
    if (!available) return
    load()
  }, [available, load])

  useEffect(() => {
    if (!open) return
    const closeOutside = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false)
        setPanelOpen(false)
        setModelsOpen(false)
      }
    }
    document.addEventListener('mousedown', closeOutside)
    return () => document.removeEventListener('mousedown', closeOutside)
  }, [open])

  useEffect(() => {
    // A brief belongs to the model it describes; never let a stale one be copied.
    setGuidanceResult(null)
    setPanelOpen(false)
    if (provider === undefined || modelId === undefined) {
      setGuidanceBusy(false)
      setGuidanceFailed(false)
      return
    }
    // Without a channel the diagnosis cannot run at all; saying so beats
    // rendering nothing, which reads as "this model needs no guidance".
    if (adapt === null) {
      setGuidanceBusy(false)
      setGuidanceFailed(true)
      return
    }
    let cancelled = false
    setGuidanceBusy(true)
    setGuidanceFailed(false)
    adapt.diagnose(provider, modelId).then((result) => {
      if (cancelled) return
      setGuidanceResult(result)
      setGuidanceFailed(result === null)
      setGuidanceBusy(false)
      if (result === null || !result.needsGuide) setPanelOpen(false)
    }, () => {
      if (cancelled) return
      setGuidanceResult(null)
      setGuidanceFailed(true)
      setGuidanceBusy(false)
    })
    return () => {
      cancelled = true
    }
  }, [adapt, provider, modelId])

  if (!available) return null

  const close = (restoreFocus = false) => {
    setOpen(false)
    setPanelOpen(false)
    setModelsOpen(false)
    if (restoreFocus) queueMicrotask(() => triggerRef.current?.focus())
  }

  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Escape' || !open) return
    event.preventDefault()
    event.stopPropagation()
    if (modelsOpen) setModelsOpen(false)
    else if (panelOpen) setPanelOpen(false)
    else close(true)
  }

  const chooseEffort = async (stop: EffortStop, position: number) => {
    const current = state.current
    if (!current || busy || awaitingProjection) return
    const request: EffortRequest = {
      directory: controller, provider: current.provider, model: current.model,
      choice: { rung: stop.rung, position, effort: stop.send }, send: stop.send,
      previous: projected, saving: true,
    }
    setEffortRequest(request)
    try {
      const fresh = await controller.load()
      const freshStops = effortStops(currentModel(fresh)?.reasoning?.efforts.map(level => level.id) ?? [])
      if (fresh.current?.provider !== request.provider || fresh.current.model !== request.model
        || !freshStops.some(candidate => candidate.rung === stop.rung && candidate.send === stop.send)) {
        throw new Error(t('effort.choicesChanged'))
      }
      requireAcceptedSelection(await controller.select({
        provider: request.provider, model: request.model, reasoningEffort: stop.send,
      }))
      if (visualPreference.current?.key === preferenceKey) visualPreference.current.choice = request.choice
      try { window.localStorage.setItem(preferenceKey, JSON.stringify(request.choice)) } catch { /* Keep the in-memory position. */ }
      setEffortRequest(latest => latest === request ? { ...request, saving: false } : latest)
    } catch (cause) {
      const error = cause instanceof Error ? cause.message : String(cause)
      setEffortRequest(latest => latest === request ? { ...request, saving: false, error } : latest)
    }
  }

  const chooseModel = async (provider: string, model: ModelDirectoryState['groups'][number]['models'][number]) => {
    if (state.current?.provider === provider && state.current.model === model.id) {
      setModelsOpen(false)
      return
    }
    const saved = readVisualChoice(visualChoiceKey(sessionId, provider, model.id))
    const restored = saved === null ? undefined : effortStops(model.reasoning?.efforts.map(level => level.id) ?? [])
      .find(stop => stop.rung === saved.rung && (saved.effort === undefined || saved.effort === stop.send))
    const reasoningEffort = restored?.send ?? model.reasoning?.defaultEffort
    const accepted = await select({
      provider,
      model: model.id,
      ...(reasoningEffort === undefined ? {} : { reasoningEffort }),
    })
    if (accepted) setModelsOpen(false)
  }

  const recoveryEffort = choice?.reasoning?.defaultEffort ?? choice?.reasoning?.efforts[0]?.id
  const invalidEffortNotice = invalidEffort === undefined ? null : (
    <div className="re-model-error" role="alert">
      {t('effort.reselect', { effort: invalidEffort })}
      <button type="button" disabled={busy} onClick={() => {
        if (state.current === null) return
        void select({
          provider: state.current.provider,
          model: state.current.model,
          ...(recoveryEffort === undefined ? {} : { reasoningEffort: recoveryEffort }),
        })
      }}>{t('effort.use', { effort: recoveryEffort ?? t('model.defaultEffort') })}</button>
    </div>
  )

  return (
    <div
      ref={rootRef}
      className="re-model-root"
      data-palette={palette}
      style={palette === DEFAULT_PALETTE_ID || palette.startsWith('#') ? { '--re-accent': paletteColor(palette) } as CSSProperties : undefined}
      onKeyDown={onKeyDown}
    >
      <button
        ref={triggerRef}
        type="button"
        className="re-model-trigger"
        aria-label={t('model.aria', { model: modelLabel, effort: effortName })}
        aria-haspopup="dialog"
        aria-expanded={open}
        title={`${modelLabel} · ${effortName}`}
        disabled={locked}
        onClick={() => {
          if (open) close()
          else {
            setOpen(true)
            setModelsOpen(false)
            load()
          }
        }}
      >
        <span className="re-model-name">{modelLabel}</span>
        <span className="re-model-effort">{effortName}</span>
        <Chevron />
      </button>

      {open ? (
        <div ref={menuRef} className="re-model-menu-shell">
          <BorderBeam
            size="pulse-inner"
            colorVariant="colorful"
            strength={0.7}
            borderRadius={16}
            theme={dshTheme}
            active={beamActive}
            data-re-lit={beamActive ? '' : undefined}
            duration={reducedMotion ? 0 : undefined}
            css={BEAM_CSS}
            className="re-model-menu-beam"
          >
            <div
              className="re-model-menu"
              data-guidance-card={!modelsOpen && guidance?.needsGuide ? 'true' : undefined}
              data-guidance-expanded={!modelsOpen && guidance?.needsGuide && panelOpen ? 'true' : undefined}
              data-depth-card={!modelsOpen && levels.length >= 2 && !guidance?.needsGuide ? 'true' : undefined}
              role="dialog"
              aria-label={t('model.menuAria')}
              aria-busy={busy}
            >
              {modelsOpen ? (
                <div className="re-model-pane">
                  <div className="re-subhead">
                    <Back t={t} onClick={() => setModelsOpen(false)} />
                    <span>{t('model.select')}</span>
                  </div>
                  <Choices label={t('model.select')} t={t} busy={busy} className="re-model-list"
                    search={t('model.search')}
                    empty={state.status === 'loading' ? t('model.loading') : state.groups.some(g => g.models.length) ? t('model.empty') : t('model.none')}
                    items={state.groups.flatMap(group => group.models.map(model => ({
                      id: JSON.stringify([group.id, model.id]), label: model.name, detail: group.name,
                      title: [model.name, group.name, model.description].filter(Boolean).join('\n'),
                      selected: state.current?.provider === group.id && state.current.model === model.id,
                      onChoose: () => void chooseModel(group.id, model),
                    })))} />
                  {invalidEffortNotice}
                  {state.error === null ? null : <div className="re-model-error">{state.error}</div>}
                </div>
              ) : (
                <ContextBudgetMenu key={preferenceKey} rpc={contextBudgetRpc} hideTrigger={panelOpen}
                  route={provider && modelId ? { sessionId, provider, model: modelId } : undefined}
                  locked={locked || busy || awaitingProjection} t={t}>
                  {guidance?.needsGuide && !panelOpen ? (
                    <div className="re-adapt-heading">
                      <div className="re-adapt-title" title={guidance.reason === 'missing' ? t('effort.unavailable') : t('guidance.mismatch')}>
                        {guidance.reason === 'missing' ? t('guidance.noLevels') : t('guidance.levelMismatch')}
                      </div>
                    </div>
                  ) : null}
                  <div className="re-model-content">
                    {!panelOpen && <div className="re-model-body">
                      {levels.length >= 2 ? (
                        <EffortSlider key={JSON.stringify([provider, modelId, ...offered])}
                          palette={palette} particles={particles} levels={levels} selectedPosition={selectedPosition} selectedName={effortName}
                          mappedEffort={effective !== undefined && offered.includes(effective) ? effective : undefined}
                          invalidEffort={invalidEffort} busy={busy || awaitingProjection} error={activeRequest?.error ?? state.error}
                          onSelect={chooseEffort} onTopChange={setDraggingTop} t={t} />
                      ) : !guidance?.needsGuide ? (
                        <div className="re-model-status">{t('effort.unavailable')}</div>
                      ) : null}
                      {teamOption?.(locked || busy || awaitingProjection, () => {
                        close()
                        triggerRef.current?.focus()
                      })}
                      {guidanceFailed ? <div className="re-model-status" role="status">{t('guidance.unavailable')}</div> : null}
                    </div>}
                    {guidance?.needsGuide && panelOpen && (
                      <GuidePages t={t} back={() => setPanelOpen(false)}>
                        <div className="re-adapt">
                          <div className="re-adapt-copy">
                            <div className="re-adapt-desc">
                              {guidance.matched
                                ? t('guidance.matched', {
                                    expected: levelsText(guidance.expected, t),
                                    current: levelsText(guidance.current, t),
                                    note: localizedNote,
                                  })
                                : t('guidance.unmatched', {
                                    current: levelsText(guidance.current, t),
                                    note: localizedNote,
                                  })}
                            </div>
                          </div>
                          {guidance.matched ? (
                            <div className="re-adapt-panel-line">
                              <span className="re-adapt-arrow">{levelsText(guidance.current, t)}</span>
                              <span aria-hidden="true">→</span>
                              <span className="re-adapt-arrow">{levelsText(guidance.expected, t)}</span>
                            </div>
                          ) : null}
                          <div className="re-adapt-howto">{t('guidance.howto')}</div>
                          <div className="re-adapt-switch-intro">{t('guidance.switch.intro')}</div>
                          <ul className="re-adapt-switches">
                            <li>{t('guidance.switch.thinkingFormat')}</li>
                            <li>{t('guidance.switch.reasoningEffort')}</li>
                            <li>{t('guidance.switch.developerRole')}</li>
                            <li>{t('guidance.switch.replay')}</li>
                          </ul>
                          {localizedWarning === null ? null : (
                            <div className="re-adapt-warning">{localizedWarning}</div>
                          )}
                          <div className="re-adapt-label">{t('guidance.paste')}</div>
                          <pre className="re-adapt-yaml">{localizedSnippet}</pre>
                          <div className="re-adapt-steps">
                            <span>
                              {t('guidance.step1.open')}<code>{configDocumentName(guidance.settingsPath)}</code>
                              {guidance.settingsPath === null ? '' : t('guidance.step1.path', { path: guidance.settingsPath })}
                              {t('guidance.step1.find')}<code>{guidance.entryPath}</code>
                              {t('guidance.step1.list')}<code>{guidance.entryLine}</code>{t('guidance.step1.end')}
                            </span>
                            {guidance.mode === 'replace' ? (
                              <span>
                                {t('guidance.step2.replacePrefix')}<code>{guidance.entryLine}</code>
                                {t('guidance.step2.replaceSuffix')}
                              </span>
                            ) : (
                              <span>
                                {t('guidance.step2.insertPrefix')}<code>id</code>
                                {t('guidance.step2.insertSuffix')}
                              </span>
                            )}
                            <span>{t('guidance.step3')}</span>
                          </div>
                        </div>
                      </GuidePages>
                    )}
                    {guidance?.needsGuide ? (panelOpen ? (
                      <div className="re-adapt-actions">
                        <CopyButton className="re-adapt-apply" variant="primary" label={t('guidance.copy')}
                          disabled={busy || guidanceBusy} text={() => localizedSnippet} t={t} />
                        <CopyButton className="re-adapt-agent" variant="outline" label={t('agent.copy')}
                          disabled={busy || guidanceBusy} text={() => agentBrief(guidance, localizedSnippet, agentTutorial(), localizedWarning, t)} t={t} />
                      </div>
                    ) : (
                      <div className="re-adapt-open-row">
                        <GuidanceButton variant="primary" className="re-adapt-open" onClick={() => setPanelOpen(true)}>
                          {guidanceBusy ? t('guidance.checking') : t('guidance.open')}
                        </GuidanceButton>
                        <CopyButton className="re-adapt-agent" variant="outline" label={t('agent.copy')}
                          disabled={busy || guidanceBusy} text={() => agentBrief(guidance, localizedSnippet, agentTutorial(), localizedWarning, t)} t={t} />
                      </div>
                    )) : null}
                    {!panelOpen && <button
                      type="button"
                      className="re-model-row"
                      disabled={busy}
                      onClick={() => setModelsOpen(true)}
                    >
                      <span className="re-model-row-name">{modelLabel}</span>
                      <span className="re-model-row-effort">{effortName}</span>
                      <Chevron />
                    </button>}
                    {invalidEffortNotice}
                    {state.error !== null ? <div className="re-model-error">{state.error}</div> : null}
                  </div>
                </ContextBudgetMenu>
              )}
            </div>
          </BorderBeam>
        </div>
      ) : null}
    </div>
  )
}

function CopyButton({ text, label, t, ...button }: ButtonProps & {
  text: () => string; label: string; t: ReasoningEffortTranslate
}) {
  const [feedback, setFeedback] = useState<{ ok: boolean } | null>(null)
  const attempt = useRef(0)
  useEffect(() => {
    if (!feedback) return
    const timer = window.setTimeout(() => setFeedback(null), 2400)
    return () => window.clearTimeout(timer)
  }, [feedback])
  const copy = async () => {
    const current = ++attempt.current
    const ok = await copyText(text())
    if (current === attempt.current) setFeedback({ ok })
  }
  return <GuidanceButton {...button} aria-label={label} onClick={() => void copy()}>
    <span aria-live="polite" aria-atomic="true">
      {feedback === null ? label : t(feedback.ok ? 'guidance.copied' : 'guidance.copyFailed')}
    </span>
  </GuidanceButton>
}

function ReasoningEffortSetting({ t }: PropsLocale<typeof NS>) {
  const enabled = useSyncExternalStore(enabledStore.subscribe, enabledStore.getSnapshot)

  return (
    <div className="re-setting-row">
      <div className="re-setting-copy">
        <div className="re-setting-title">{t('settings.effort.title')}</div>
        <div className="re-setting-description">{t('settings.effort.description')}</div>
      </div>
      <div className="re-setting-control">
        {HostSwitch ? <HostSwitch checked={enabled} label={t('settings.effort.aria')} onChange={value => enabledStore.set(value)} /> : <button
          type="button"
          role="switch"
          aria-label={t('settings.effort.aria')}
          aria-checked={enabled}
          className={`re-setting-switch${enabled ? ' is-on' : ''}`}
          onClick={() => enabledStore.set(!enabled)}
        >
          <span className="re-setting-switch-knob" aria-hidden="true" />
        </button>}
      </div>
    </div>
  )
}

function SliderStyleSetting({ t }: PropsLocale<typeof NS>) {
  const enabled = useSyncExternalStore(enabledStore.subscribe, enabledStore.getSnapshot)
  const selected = useSyncExternalStore(styleStore.subscribe, styleStore.getSnapshot)
  const label = t('settings.style.title')
  return <div className="re-setting-row re-slider-style">
    <span className="re-setting-title">{label}</span>
    <Choices t={t} label={label} segmented busy={!enabled} items={[
      { id: 'beam', label: t('settings.style.beam'), selected: selected === 'beam', onChoose: () => styleStore.set('beam') },
      { id: 'particles', label: t('settings.style.particles'), selected: selected === 'particles', onChoose: () => styleStore.set('particles') },
    ]} />
  </div>
}

function PaletteSetting({ t }: PropsLocale<typeof NS>) {
  const enabled = useSyncExternalStore(enabledStore.subscribe, enabledStore.getSnapshot)
  const selected = useSyncExternalStore(paletteStore.subscribe, paletteStore.getSnapshot)
  const [expanded, setExpanded] = useState(false)
  const open = expanded && enabled
  const trigger = useRef<HTMLButtonElement>(null)
  const tray = useRef<HTMLDivElement>(null)
  const picker = useRef<HTMLInputElement>(null)
  const custom = selected.startsWith('#')
  const restoreFocus = useRef(false)
  const close = () => {
    restoreFocus.current = true
    setExpanded(false)
  }

  useLayoutEffect(() => {
    if (!open) {
      if (restoreFocus.current) trigger.current?.focus({ preventScroll: true })
      restoreFocus.current = false
      setExpanded(false)
      return
    }
    const node = tray.current!
    const colour = picker.current!
    node.querySelector<HTMLButtonElement>('[aria-checked="true"]')?.focus({ preventScroll: true })
    const outside = (event: Event) => {
      if (!node.contains(event.target as Node)) setExpanded(false)
    }
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      event.preventDefault()
      event.stopPropagation()
      close()
    }
    // Native change is the commit event. Live input from the OS picker can fire many times.
    const commit = () => {
      paletteStore.set(colour.value.toLowerCase())
      close()
    }
    document.addEventListener('pointerdown', outside, true)
    document.addEventListener('focusin', outside, true)
    document.addEventListener('keydown', escape, true)
    colour.addEventListener('change', commit)
    return () => {
      document.removeEventListener('pointerdown', outside, true)
      document.removeEventListener('focusin', outside, true)
      document.removeEventListener('keydown', escape, true)
      colour.removeEventListener('change', commit)
    }
  }, [open])
  const navigate = (event: ReactKeyboardEvent) => {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return
    const buttons = Array.from(tray.current!.querySelectorAll<HTMLButtonElement>('[role=radio]'))
    const current = buttons.indexOf(event.target as HTMLButtonElement)
    if (current < 0) return
    event.preventDefault()
    const step = ['ArrowLeft', 'ArrowUp'].includes(event.key) ? -1 : 1
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1
      : (current + step + buttons.length) % buttons.length
    buttons[next].focus()
  }

  return <div className="re-setting-row re-colours" data-open={open}>
    <span className="re-setting-title">{t('settings.palette.title')}</span>
    <div className="re-palette" style={{ '--re-colour': paletteColor(selected) } as CSSProperties}>
      <button type="button" ref={trigger} className="re-palette-trigger" aria-expanded={open}
        aria-label={t('settings.palette.aria')} disabled={!enabled} onClick={() => setExpanded(true)}>
        <span className="re-bars" aria-hidden="true"><i /><i /><i /></span>
        {t('settings.palette.label')}
      </button>
      <div className="re-palette-picker" hidden={!open} ref={tray} onKeyDown={navigate}>
        <div role="radiogroup" aria-label={t('settings.palette.aria')}>
          {PALETTES.map(palette => (
            <button key={palette.id} type="button" role="radio" className="re-palette-swatch"
              aria-checked={palette.id === selected} tabIndex={palette.id === selected ? 0 : -1}
              aria-label={t(palette.labelKey)} title={t(palette.labelKey)} disabled={!enabled}
              style={{ '--re-dot': palette.accent } as CSSProperties}
              onClick={() => { paletteStore.set(palette.id); close() }} />
          ))}
          <span className="re-tray-divider" aria-hidden="true" />
          <button type="button" role="radio" aria-checked={custom} tabIndex={custom ? 0 : -1}
            className="re-custom-palette" disabled={!enabled} aria-label={t('settings.palette.custom')}
            title={t('settings.palette.custom')} onClick={() => picker.current?.click()}>
            {!custom && <svg viewBox="0 0 16 16" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M3 8h10M8 3v10" /></svg>}
          </button>
        </div>
        <input ref={picker} type="color" hidden value={paletteColor(selected)} readOnly disabled={!enabled}
          aria-label={t('settings.palette.custom')} />
        <button type="button" className="re-tray-close" aria-label={t('settings.palette.close')} onClick={close}>
          <svg viewBox="0 0 16 16" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m4 4 8 8m0-8-8 8" /></svg>
        </button>
      </div>
    </div>
  </div>
}

/**
 * Diagnostics already printed in this page. `apply` runs once per boot, but an
 * HMR reload re-runs it, and a capability gap is a fact about the build rather
 * than something to repeat per reload.
 */
const reportedCapabilities = new Set<string>()

function reportOnce(message: string, method: 'info' | 'error'): void {
  if (reportedCapabilities.has(message)) return
  reportedCapabilities.add(message)
  console[method](`${LOG_PREFIX} ${message}`)
}

export function apply(ctx: ClientContext) {
  const slots = ctx.get('slots') as ClientSlotsLike | undefined
  const modelDirectories = ctx.get('modelDirectories') as ModelDirectoryResolver | undefined
  const connection = ctx.get('connection') as { rpc?: HostRpc } | undefined
  const locale = ctx.get('locale') as LocaleRuntimeLike | undefined

  /* Measure the services this build actually provided before registering
     anything: a missing member must read as an incomplete interface, never as a
     model that advertises no reasoning levels. */
  const capabilities = clientCapabilities({ slots, modelDirectories, locale, connection })
  if (!capabilities.seat || modelDirectories === undefined) {
    reportOnce(unsupportedMessage(capabilities), 'error')
    return
  }
  for (const note of capabilities.degraded) reportOnce(note, 'info')

  const rpc = connection?.rpc
  const adapt = makeAdaptationService(rpc)

  ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'reasoning-effort: dictionaries')

  ctx.effect(() => {
    const style = document.createElement('style')
    style.dataset.plugin = '@missher/dsh-reasoning-effort'
    style.textContent = CSS + SLIDER_CSS
    document.head.appendChild(style)
    return () => style.remove()
  }, 'reasoning-effort: styles')

  ctx.effect(() => {
    const syncStorage = (event: StorageEvent) => {
      if (event.key === ENABLED_STORAGE_KEY) {
        enabledStore.set(event.newValue !== 'false', false)
      } else if (event.key === PALETTE_STORAGE_KEY) {
        paletteStore.set(event.newValue, false)
      } else if (event.key === STYLE_STORAGE_KEY) {
        styleStore.set(event.newValue, false)
      }
    }
    window.addEventListener('storage', syncStorage)
    return () => window.removeEventListener('storage', syncStorage)
  }, 'reasoning-effort: preference sync')

  registerModelSettings(ctx)

  ctx.slots.inject(SETTINGS_SLOT, () =>
    ctx.slots.register(
      { name: SETTINGS_SLOT, id: 'reasoning-effort-enabled', order: 15, locale: NS },
      (props: PropsLocale<typeof NS>) => <div className="re-settings"><div className="re-group">
        <ReasoningEffortSetting {...props} />
        <SliderStyleSetting {...props} />
        <PaletteSetting {...props} />
      </div></div>,
    ),
  )

  ctx.slots.inject(SLOT, () => {
    let disposeModelSeat: (() => void) | undefined
    const syncModelSeat = () => {
      if (!enabledStore.getSnapshot()) {
        disposeModelSeat?.()
        disposeModelSeat = undefined
        return
      }
      if (disposeModelSeat !== undefined) return
      disposeModelSeat = ctx.slots.register(
        {
          name: SLOT,
          priority: -100,
          locale: NS,
          inject: (sessionId: SessionId) => {
            const controller = modelDirectories.directoryFor(sessionId)
            return {
              sessionId,
              available: true,
              controller,
              directory: controller.store,
              load: () => controller.load().then(() => undefined, () => undefined),
              select: (selection: ModelSelection) => controller.select(selection).then(result => { requireAcceptedSelection(result); return true }).catch(() => false),
              adapt,
              contextBudgetRpc: rpc,
              setTeamEnabled: typeof rpc?.call === 'function' ? async (enabled: boolean) => {
                const result = await rpc.call('/api', 'agentTeams/setEnabled', { args: { agentId: sessionId, enabled } }) as ReRpcResult<unknown>
                if (result?.ok !== true) throw new Error(result?.error?.message ?? 'Invalid Host response')
              } : undefined,
              // Read at copy time: a language switch must change the next copy,
              // not require the seat to remount.
              agentTutorial: () => (locale?.getLocale().active === 'zh' ? agentTutorialZh : agentTutorialEn),
            }
          },
        },
        ModelSeat,
      )
    }

    const unsubscribe = enabledStore.subscribe(syncModelSeat)
    syncModelSeat()
    return () => {
      unsubscribe()
      disposeModelSeat?.()
    }
  })
}
