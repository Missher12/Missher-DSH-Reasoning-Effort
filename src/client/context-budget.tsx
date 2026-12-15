import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Back, Choices } from './controls.js'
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
export function ContextBudgetMenu({ rpc, route, locked, t, children, hideTrigger }: {
  rpc?: ContextBudgetRpc; route?: Route; locked: boolean; hideTrigger?: boolean; t: ReasoningEffortTranslate; children: ReactNode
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
      const target = selected ?? list.current?.querySelector<HTMLButtonElement>('[role=radio]:enabled')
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
      {!hideTrigger && view?.available && <button type="button" className="re-budget-trigger" ref={trigger}
        data-extended={mode || amount.length > 5 ? true : undefined}
        title={title} aria-label={title} disabled={locked}
        onClick={() => { setFailed(false); setOpen(true) }}>
        <span className="re-budget-current" aria-hidden="true">
          {mode && `${mode} `}{amount}
        </span>
        <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor"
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
  const items = choices.map(tokens => {
    const selected = tokens === view.selected
    const actual = selected ? view.effective : tokens === null ? view.automatic
      : tokens === 'max' ? view.maximum : tokens
    return {
      id: String(tokens), label: describe(tokens, actual), selected,
      disabled: tokens !== null && !canSet,
      onChoose: () => void change(tokens),
      title: actual == null ? t('budget.help') : t('budget.effective', { tokens: actual.toLocaleString() }),
    }
  })
  if (limited) items.unshift({
    id: 'limited', selected: true, disabled: true, title: t('budget.help'), onChoose: () => {},
    label: view.effective === null ? t('budget.unknown') : t('budget.limited', { tokens: compact(view.effective) }),
  })
  return <div className="re-model-pane re-budget-pane" ref={list} aria-busy={saving}
    onKeyDown={event => {
      if (event.key !== 'Escape' && event.key !== 'ArrowLeft') return
      event.preventDefault()
      event.stopPropagation()
      setOpen(false)
    }}>
    <div className="re-subhead">
      <Back t={t} onClick={() => setOpen(false)} label={t('budget.back')} title={t('budget.help')} />
      <span>{t('budget.label')}</span>
    </div>
    <Choices items={items} className="re-budget-list" label={t('budget.label')} t={t} busy={saving || locked} />
    {failed && <div className="re-model-error" role="alert">{t('budget.failed')}</div>}
  </div>
}
