'use client'
import { useMemo, useState } from 'react'
import { setTheme, useBrand, useMode } from './theme-switch'

export type Traced = { code: string; name: string; values: Record<string, string | number>; chains: Record<string, string[]> }
const short = (step: string) => step.split(':')[1].replace('Colors/', '').replace('/', ' ')

export function Tracer({ tokens, start, compact }: { tokens: Traced[]; start: string; compact?: boolean }) {
  const brand = useBrand(), mode = useMode()
  const [code, setCode] = useState(start)
  const token = tokens.find(t => t.code === code)!
  const key = `${brand}.${mode}`, value = String(token.values[key]), chain = token.chains[key]
  const alias = chain.find(s => s.startsWith('Alias:')), base = chain.find(s => s.startsWith('Brand:'))
  const groups = useMemo(() => Object.groupBy(tokens, t => t.code.split('.')[0]), [tokens])
  const steps = [
    { title: 'Brand', text: base ? short(base) : 'Not used', note: base ? value : 'This one skips the palette' },
    { title: 'Alias', text: alias ? short(alias) : 'Not used', note: alias ? brand === 'main' ? 'Main theme' : 'Theme 2' : 'Written straight into the next step' },
    { title: 'Mapped', text: token.name.split('/').slice(1).join(' / '), note: mode === 'light' ? 'Light mode' : 'Dark mode' },
    { title: 'Your code', text: `theme.${token.code}`, note: value }
  ]
  return (
    <div className={compact ? 'tracer compact' : 'tracer'}>
      <div className="tracer-tools">
        <label className="field"><span>Color to follow</span>
          <select value={code} onChange={event => setCode(event.target.value)}>{Object.entries(groups).map(([group, list]) => <optgroup key={group} label={group}>{list!.map(t => <option key={t.code} value={t.code}>{t.code.split('.')[1]}</option>)}</optgroup>)}</select>
        </label>
        <div className="segments" role="group" aria-label="Alias theme">{(['main', 'rose'] as const).map(x => <button key={x} type="button" aria-pressed={brand === x} onClick={() => setTheme('brand', x)}>{x === 'main' ? 'Main theme' : 'Theme 2'}</button>)}</div>
        <div className="segments" role="group" aria-label="Mapped mode">{(['light', 'dark'] as const).map(x => <button key={x} type="button" aria-pressed={mode === x} onClick={() => setTheme('mode', x)}>{x === 'light' ? 'Light' : 'Dark'}</button>)}</div>
      </div>
      <ol className="chain" aria-live="polite">
        {steps.map((step, i) => <li key={step.title}><small>{step.title}</small><i style={{ background: value }} key={value + i} /><strong>{step.text}</strong><span>{step.note}</span></li>)}
      </ol>
    </div>
  )
}
