import { useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import type { ReasoningEffortTranslate as Translate } from './locales.js'

export function Chevron({ back = false }: { back?: boolean }) {
  return <svg className="re-chevron" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d={back ? 'M10 3.5L5.5 8 10 12.5' : 'M6 3.5L10.5 8 6 12.5'} />
  </svg>
}

export function Back({ t, onClick, label, title, className = '' }: {
  t: Translate; onClick: () => void; label?: string; title?: string; className?: string
}) {
  return <button type="button" className={'re-model-back ' + className} aria-label={label} title={title} onClick={onClick}>
    <Chevron back />{t('nav.back')}
  </button>
}

function Pager({ page, total, go, t }: { page: number; total: number; go: (page: number) => void; t: Translate }) {
  if (total < 2) return null
  return <div className="re-pager">
    <button type="button" aria-label={t('nav.prev')} aria-disabled={page === 0}
      onClick={() => page > 0 && go(page - 1)}><Chevron back /></button>
    <span aria-live="polite">{page + 1} / {total}</span>
    <button type="button" aria-label={t('nav.next')} aria-disabled={page === total - 1}
      onClick={() => page < total - 1 && go(page + 1)}><Chevron /></button>
  </div>
}

interface ChoiceItem {
  id: string
  label: string
  detail?: string
  title?: string
  selected: boolean
  disabled?: boolean
  onChoose: () => void
}

/** Only the composer model picker uses a continuous list. Settings retain their existing paging. */
export function Choices({ items, t, label, className, busy, search, empty, segmented = false, continuous = false }: {
  items: ChoiceItem[]; t: Translate; label: string; className?: string; busy?: boolean
  search?: string; empty?: string; segmented?: boolean; continuous?: boolean
}) {
  const [filter, setFilter] = useState('')
  const [start, setStart] = useState(() => Math.max(0, items.findIndex(item => item.selected)))
  const group = useRef<HTMLDivElement>(null)
  const pendingFocus = useRef<number | null>(null)
  const searchable = search && items.length > 12
  const term = searchable ? filter.trim().toLowerCase() : ''
  const options = term ? items.filter(item => [item.label, item.detail, item.id]
    .some(value => value?.toLowerCase().includes(term))) : items
  const size = 5
  const total = continuous ? 1 : Math.ceil(options.length / size)
  const page = Math.max(0, Math.min(Math.floor(start / size), total - 1))
  const offset = page * size
  const visible = continuous ? options : options.slice(offset, offset + size)
  const active = visible.find(item => item.selected && !item.disabled) ?? visible.find(item => !item.disabled)
  useLayoutEffect(() => {
    if (pendingFocus.current === null) return
    group.current?.querySelectorAll<HTMLButtonElement>('[role=radio]')[pendingFocus.current]?.focus()
    pendingFocus.current = null
  })
  const navigate = (event: KeyboardEvent, index: number) => {
    if (continuous && (event.key === 'PageUp' || event.key === 'PageDown')) {
      event.preventDefault()
      event.stopPropagation()
      const list = group.current
      if (!list || busy) return
      const rows = list.querySelectorAll<HTMLButtonElement>('[role=radio]')
      const step = Math.max(1, Math.floor(list.clientHeight / rows[index].offsetHeight))
      const next = Math.max(0, Math.min(options.length - 1, index + (event.key === 'PageUp' ? -step : step)))
      rows[next]?.focus()
      return
    }
    if (!['ArrowUp', 'ArrowDown', 'ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return
    if (!segmented && event.key === 'ArrowLeft') return
    event.preventDefault()
    event.stopPropagation()
    if (busy || !options.some(item => !item.disabled)) return
    const step = ['ArrowUp', 'ArrowLeft', 'End'].includes(event.key) ? -1 : 1
    let next = event.key === 'Home' ? -1 : event.key === 'End' ? 0 : index
    do { next = (next + step + options.length) % options.length } while (options[next].disabled)
    if (continuous) {
      group.current?.querySelectorAll<HTMLButtonElement>('[role=radio]')[next]?.focus()
      return
    }
    if (Math.floor(next / size) === page) {
      group.current?.querySelectorAll<HTMLButtonElement>('[role=radio]')[next % size]?.focus()
    } else pendingFocus.current = next % size
    setStart(next)
    if (segmented && !options[next].selected) options[next].onChoose()
  }
  return <>
    {searchable && <input className="re-search" aria-label={search} placeholder={search}
      value={filter} onChange={e => {
        setFilter(e.target.value)
        setStart(0)
        if (continuous && group.current) group.current.scrollTop = 0
      }}
      onKeyDown={e => {
        if (!continuous || e.key !== 'ArrowDown' || e.nativeEvent.isComposing) return
        e.preventDefault()
        group.current?.querySelector<HTMLButtonElement>('[role=radio]:enabled')?.focus()
      }} />}
    <div ref={group} className={segmented ? 're-segment' : className} role="radiogroup" aria-label={label}>
      {visible.map((item, i) => (
        <button type="button" key={item.id} className={segmented ? 're-segment-item' : 're-model-option'}
          role="radio" title={item.title ?? item.label} aria-checked={item.selected}
          tabIndex={item === active ? 0 : -1} disabled={busy || item.disabled}
          onKeyDown={event => navigate(event, offset + i)}
          onClick={() => { if (!segmented || !item.selected) item.onChoose() }}>
          <span className="re-model-option-copy">
            <span className="re-model-option-name">{item.label}</span>
            {item.detail && <span className="re-model-provider">{item.detail}</span>}
          </span>
          {!segmented && item.selected && <span className="re-model-check" aria-hidden="true">✓</span>}
        </button>
      ))}
    </div>
    {!visible.length && empty && <div role="status" className="re-model-status">{empty}</div>}
    <Pager page={page} total={total} go={n => setStart(n * size)} t={t} />
  </>
}

/** The browser breaks the text at line boundaries. All copy actions use the original source. */
export function GuidePages({ t, children, back }: { t: Translate; children: ReactNode; back: () => void }) {
  const text = useRef<HTMLDivElement>(null)
  const [page, setPage] = useState(0)
  const [total, setTotal] = useState(1)
  useLayoutEffect(() => {
    const node = text.current
    if (!node) return
    const measure = () => {
      const count = Math.max(1, Math.round(node.scrollWidth / Math.max(1, node.clientWidth)))
      setTotal(count)
      setPage(p => Math.min(p, count - 1))
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    return () => observer.disconnect()
  }, [children])
  return <div className="re-guide" onKeyDown={event => {
    const step = ['ArrowRight', 'PageDown'].includes(event.key) ? 1 : ['ArrowLeft', 'PageUp'].includes(event.key) ? -1 : 0
    if (step) {
      event.preventDefault()
      event.stopPropagation()
      setPage(p => Math.max(0, Math.min(total - 1, p + step)))
    }
  }}>
    <div className="re-guide-nav">
      <Back t={t} onClick={back} className="re-adapt-cancel" label={t('guidance.collapse')} />
      <Pager t={t} page={page} total={total} go={setPage} />
    </div>
    <div className="re-guide-page">
      <div className="re-guide-text" ref={text} style={{ transform: 'translateX(' + (-100 * page) + '%)' }}>{children}</div>
    </div>
  </div>
}
