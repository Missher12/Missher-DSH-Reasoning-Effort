/** Reasoning controls inside the model row, sharing its draft and save action. */
import { useLayoutEffect, useRef, useState } from 'react'
import type { Context } from '@deepseek-ai/cordis'
import type {} from '@deepseek-ai/dsh-client-ui-settings-models/client'
import type { ModelFieldsOwnerProps } from './model-fields-slot.js'
import type { ReasoningEffortTranslate } from './locales.js'
import { Back, Chevron, Choices } from './controls.js'
import { NS } from './locales.js'
import { capabilityLevels, capabilityMap, validCapability, withCapability } from './model-capabilities.js'
import type { CapabilityDeclaration } from './model-capabilities.js'

/** Register when the Models module declares the row extension; disposal follows that module. */
export function registerModelSettings(ctx: Context): void {
  ctx.slots.inject('settings.models.model-fields', () => ctx.slots.register({
    name: 'settings.models.model-fields', key: 'llm-pi-ai', locale: NS,
  }, ModelReasoningSettings))
}

/** Edit one model; only its owner writes settings and enforces the revision. */
export function ModelReasoningSettings({ model, inherited, position, disabled, onChange, t }:
  ModelFieldsOwnerProps & { t: ReasoningEffortTranslate }) {
  const value = model.reasoningEfforts
  const mode = value === undefined ? 'inherit' : value === false ? 'disabled' : 'custom'
  const map = capabilityMap(value)
  const [confirmed, setConfirmed] = useState(() => capabilityMap(value))
  const lastCustom = useRef<CapabilityDeclaration>(undefined)
  const supported = { ...capabilityMap(inherited.reasoningEfforts), ...confirmed, ...map }
  const canCustomize = validCapability(supported)
  const maximum = capabilityLevels.filter(level => level !== 'off' && Object.hasOwn(map, level)).at(-1) ?? ''
  const change = (next: CapabilityDeclaration) => onChange(withCapability(model, next))
  const changeSupported = (next: Record<string, string | null>, cap = maximum) => {
    setConfirmed(next)
    const index = cap === '' ? capabilityLevels.length : capabilityLevels.indexOf(cap as typeof capabilityLevels[number])
    change(Object.fromEntries(Object.entries(next).filter(([level]) => capabilityLevels.indexOf(level as typeof capabilityLevels[number]) <= index)))
  }

  const [open, setOpen] = useState(false)
  const root = useRef<HTMLFieldSetElement>(null)
  const wasOpen = useRef(false)
  const editing = open && mode === 'custom' && !disabled
  useLayoutEffect(() => {
    if (editing) root.current?.querySelector<HTMLButtonElement>('[role=radio][tabindex="0"]')?.focus()
    else if (wasOpen.current) root.current?.querySelector<HTMLButtonElement>('.re-cap-open')?.focus()
    wasOpen.current = editing
  }, [editing])
  const modes = (['inherit', 'disabled', 'custom'] as const).map(next => ({
    id: next, selected: mode === next, disabled: next === 'custom' && !canCustomize,
    label: t(next === 'inherit' ? 'models.inherit' : next === 'disabled' ? 'models.disabled' : 'models.custom'),
    onChoose: () => {
      if (mode === 'custom') lastCustom.current = map
      if (next === 'custom') {
        const restored = capabilityMap(lastCustom.current ?? inherited.reasoningEfforts)
        if (!validCapability(restored)) return
        setConfirmed(restored)
        change(restored)
      } else change(next === 'inherit' ? undefined : false)
    },
  }))
  const caps = capabilityLevels.filter(level => level !== 'off' && Object.hasOwn(supported, level)).map(level => ({
    id: level, label: level, selected: maximum === level,
    onChoose: () => { changeSupported(supported, level); setOpen(false) },
  }))
  const capLabel = t('models.maximum') + ' ' + position
  const modeLabel = t('models.mode') + ' ' + position
  return <fieldset ref={root} className="re-model-reasoning" disabled={disabled} aria-label={modeLabel}
    onKeyDown={event => {
      if (editing && event.key === 'Escape') {
        event.preventDefault()
        event.stopPropagation()
        setOpen(false)
      }
    }}>
    <legend className="re-model-heading">{t('models.title')}</legend>
    {editing ? <>
      <Back t={t} onClick={() => setOpen(false)} />
      <div className="re-group">
        <Choices items={caps} t={t} label={capLabel} className="re-cap-list" />
      </div>
    </> : <div className="re-group">
      <div className="re-setting-row">
        <span className="re-setting-title">{t('models.mode')}</span>
        <Choices t={t} items={modes} label={modeLabel} segmented />
      </div>
      <div className="re-setting-row">
        <span className="re-setting-title">{t('models.maximum')}</span>
        {mode === 'custom' && maximum && caps.length > 1 && caps.length <= 4
          ? <Choices t={t} items={caps} label={capLabel} segmented />
          : <button type="button" className="re-cap-open" aria-label={capLabel}
              disabled={mode !== 'custom' || !caps.length || (caps.length === 1 && !!maximum)} onClick={() => setOpen(true)}>
              {mode === 'disabled' ? '—' : maximum || t('models.automatic')}
              {mode === 'custom' && caps.length > 1 && <Chevron />}
            </button>}
      </div>
    </div>}
    {!validCapability(value) ? <p role="alert">{t('models.invalid')}</p> : null}
  </fieldset>
}
