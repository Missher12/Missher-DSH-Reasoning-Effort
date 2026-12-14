import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import type { ReasoningEffortTranslate } from './locales.js'

type Tokens = number | null
type Choice = Tokens | 'max'
type View = {
  available: boolean
  selected: Choice
  supportsMax?: boolean
  effective: Tokens
  presets?: number[]
  automatic?: Tokens
  maximum?: Tokens
}
const legacyPresets = [262144, 512000]

export interface ContextBudgetRpc {
  call(channel: string, endpoint: string, payload: unknown): Promise<unknown>
}

interface Route {
  sessionId: string
  provider: string
  model: string
}

const validCount = (n: Tokens) => n === null || (Number.isSafeInteger(n) && n >= 0)

async function configure(rpc: ContextBudgetRpc, route: Route, tokens?: Choice): Promise<View> {
  const query = tokens === undefined ? route : { ...route, tokens }
  const result = await rpc.call('/api', 'contextBudget/configure', { args: { query } }) as { ok?: boolean; value?: View }
  const view = result?.value
  const presets = view?.presets ?? legacyPresets
  if (!result?.ok || !view || typeof view.available !== 'boolean'
    || !Array.isArray(presets) || presets.length > 10
    || (view.supportsMax !== undefined && typeof view.supportsMax !== 'boolean')
    || !presets.every((n, i) => Number.isSafeInteger(n) && n > (presets[i - 1] ?? 0))
    || (view.selected === 'max' ? !view.supportsMax : !validCount(view.selected) || view.selected === 0)
    || !validCount(view.effective)
    || !validCount(view.maximum ?? null) || !validCount(view.automatic ?? null)) {
    throw new Error('Invalid session context budget response')
  }
  return view
}

// A quick reopen or a model switch must wait for the last write to this session.
const pending = new Map<string, Promise<View>>()
function request(rpc: ContextBudgetRpc, route: Route, tokens?: Choice): Promise<View> {
  const previous = pending.get(route.sessionId)
  const run = () => configure(rpc, route, tokens)
  const task = previous ? previous.then(run, run) : run()
  if (tokens !== undefined) {
    pending.set(route.sessionId, task)
    const done = () => { if (pending.get(route.sessionId) === task) pending.delete(route.sessionId) }
    void task.then(done, done)
  }
  return task
}

const compact = (tokens: number) => tokens < 1000 ? String(tokens)
  : `${(tokens / 1000).toLocaleString(undefined, { maximumFractionDigits: 1 })}K`

/** Reuse the model popover so no nested floating panel can clip at a window edge. */
export function ContextBudgetMenu({ rpc, route, locked, t, children }: {
  rpc?: ContextBudgetRpc; route?: Route; locked: boolean; t: ReasoningEffortTranslate; children: ReactNode
}) {
  const { sessionId, provider, model } = route ?? {}
  const [view, setView] = useState<View | null>(null)
  const [open, setOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const [failed, setFailed] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const wasOpen = useRef(false)
  useEffect(() => {
    if (!rpc || !sessionId || !provider || !model) return
    let current = true
    void request(rpc, { sessionId, provider, model }).then(value => {
      if (current) setView(value)
    }).catch(() => {
      // An older or disabled Context Manager has no budget endpoint.
      if (current) setView(null)
    })
    return () => { current = false }
  }, [rpc, sessionId, provider, model])

  useLayoutEffect(() => {
    if (open) {
      const selected = list.current?.querySelector<HTMLButtonElement>('[aria-checked="true"]:enabled')
      const target = selected ?? list.current?.querySelector<HTMLButtonElement>('button:enabled')
      target?.focus()
    } else if (wasOpen.current) {
      trigger.current?.focus()
    }
    wasOpen.current = open
  }, [open])

  const label = (tokens: Choice) => tokens === null ? t('budget.auto') : tokens === 'max' ? t('budget.max')
    : `${Math.round(tokens / 1000)}K`
  const describe = (tokens: Choice, actual?: Tokens) => {
    const value = label(tokens)
    if (actual === null) return `${value} · ${t('budget.unknown')}`
    return actual !== undefined && actual !== tokens ? `${value} → ${compact(actual)}` : value
  }
  if (!open || !view?.available) {
    const mode = view && typeof view.selected !== 'number' ? label(view.selected) : ''
    const amount = view?.effective == null ? '—'
      : view.selected === view.effective ? label(view.selected) : compact(view.effective)
    const title = view?.available ? `${t('budget.label')} · ${describe(view.selected, view.effective)}` : ''
    return <>
      {view?.available && <button type="button" className="re-budget-trigger" ref={trigger}
        data-extended={mode || amount.length > 5 ? true : undefined}
        title={title} aria-label={title} aria-haspopup="menu" disabled={locked}
        onClick={() => { setFailed(false); setOpen(true) }}>
        <span className="re-budget-current" aria-hidden="true">
          {mode && `${mode} `}{amount}
        </span>
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor"
          strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
          <path d="M3 5h14M3 10h14M3 15h14" />
        </svg>
      </button>}
      {children}
    </>
  }

  const canSet = (view.maximum ?? view.effective ?? 0) > 0
  const manual = (view.presets ?? legacyPresets).filter(n => view.maximum == null || n <= view.maximum)
  const choices: Choice[] = [null, ...manual]
  if (view.supportsMax && canSet) choices.push('max')
  const limited = !choices.includes(view.selected)
  const change = async (tokens: Choice) => {
    if (locked || saving || !rpc || !route || (tokens !== null && !canSet)) return
    if (tokens === view.selected) { setOpen(false); return }
    setSaving(true)
    setFailed(false)
    try {
      const updated = await request(rpc, route, tokens)
      if (!updated.available || updated.selected !== tokens) throw new Error('Budget was not applied')
      setView(updated)
      setOpen(false)
    } catch {
      setFailed(true)
    } finally {
      setSaving(false)
    }
  }
  const navigate = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape' || event.key === 'ArrowLeft') {
      event.preventDefault()
      event.stopPropagation()
      setOpen(false)
      return
    }
    if (!['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return
    const buttons = Array.from(list.current?.querySelectorAll<HTMLButtonElement>('button:enabled') ?? [])
    if (!buttons.length) return
    event.preventDefault()
    event.stopPropagation()
    const i = buttons.findIndex(button => button === document.activeElement)
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1
      : event.key === 'ArrowDown' ? (i + 1) % buttons.length : (i <= 0 ? buttons.length : i) - 1
    buttons[next].focus()
  }
  return <div className="re-model-pane re-budget-pane" onKeyDown={navigate} aria-busy={saving}>
    <button type="button" className="re-model-back" onClick={() => setOpen(false)}
      aria-label={t('budget.back')} title={t('budget.help')}>
      <span aria-hidden="true">‹</span>
      <span>{t('budget.label')}</span>
    </button>
    <div ref={list} className="re-budget-list" role="menu" aria-label={t('budget.label')}>
      {limited && <button type="button" className="re-model-option" role="menuitemradio" disabled aria-checked="true">
        <span className="re-budget-choice">{view.effective === null ? t('budget.unknown')
          : t('budget.limited', { tokens: compact(view.effective) })}</span>
        <span className="re-model-check" aria-hidden="true">✓</span>
      </button>}
      {choices.map(tokens => {
        const selected = tokens === view.selected
        const actual = selected ? view.effective : tokens === null ? view.automatic
          : tokens === 'max' ? view.maximum : tokens
        return <button key={tokens ?? 'auto'} type="button" role="menuitemradio"
          className="re-model-option" aria-checked={selected} aria-disabled={saving || locked}
          disabled={tokens !== null && !canSet} onClick={() => void change(tokens)}
          title={actual == null ? t('budget.help') : t('budget.effective', { tokens: actual.toLocaleString() })}>
          <span className="re-budget-choice">{describe(tokens, actual)}</span>
          <span className="re-model-check" aria-hidden="true">{selected ? '✓' : ''}</span>
        </button>
      })}
    </div>
    {failed && <div className="re-model-error" role="alert">{t('budget.failed')}</div>}
  </div>
}
