'use client'
import { useMemo, useState, type ReactNode } from 'react'
import { Wallpaper } from '@/native/Wallpaper'
import { figmaLink } from '@/src/data/components'
import { Copy } from './copy'
import { codeFor, demos, type Control, type Value, type Values } from './demos'
import { useBrand, useMode } from './theme-switch'

/** Colors for the short JSX that changes while you play. Longer files are highlighted when the site is built. */
function paint(code: string) {
  const parts: ReactNode[] = []
  let last = 0
  for (const m of code.matchAll(/("[^"]*"|'[^']*')|(<\/?[A-Z]\w*|\/?>)|(\b[a-zA-Z]+)(?==)|(\b\d+(?:\.\d+)?\b|\btrue\b|\bfalse\b)/g)) {
    if (m.index > last) parts.push(code.slice(last, m.index))
    parts.push(<span key={m.index} className={m[1] ? 'c-string' : m[2] ? 'c-tag' : m[3] ? 'c-prop' : 'c-value'}>{m[0]}</span>)
    last = m.index + m[0].length
  }
  parts.push(code.slice(last))
  return parts
}

function Field({ control, value, onChange }: { control: Control; value: Value; onChange: (value: Value) => void }) {
  const label = control.label ?? control.prop, id = 'field-' + control.prop
  if (typeof control.value === 'boolean') return <label className="field check"><span>{label}</span><input type="checkbox" role="switch" checked={value as boolean} onChange={event => onChange(event.target.checked)} /></label>
  if (control.options && control.options.length <= 4) return (
    <fieldset className="field"><legend>{label}</legend><div className="segments">{control.options.map(option => <label key={String(option)}><input type="radio" name={id} checked={option === value} onChange={() => onChange(option)} /><span>{option === '' ? 'none' : String(option)}</span></label>)}</div></fieldset>
  )
  return (
    <label className="field" htmlFor={id}><span>{label}{control.max ? <output>{String(value)}</output> : null}</span>
      {control.options
        ? <select id={id} value={String(value)} onChange={event => onChange(event.target.value)}>{control.options.map(option => <option key={String(option)} value={String(option)}>{option === '' ? 'none' : String(option)}</option>)}</select>
        : control.max
          ? <input id={id} type="range" min={control.prop === 'size' ? 12 : 0} max={control.max} value={Number(value)} onChange={event => onChange(Number(event.target.value))} />
          : <input id={id} type="text" value={String(value)} onChange={event => onChange(event.target.value)} />}
    </label>
  )
}

export function Playground({ slug, name, node, figmaName, variants, source, sourceText, usage }: { slug: string; name: string; node: string; figmaName: string; variants: number; source: ReactNode; sourceText: string; usage: string }) {
  const demo = demos[slug]
  const start = useMemo(() => Object.fromEntries(demo.controls.map(c => [c.prop, c.value])) as Values, [demo])
  const [values, setValues] = useState(start)
  const [tab, setTab] = useState<'use' | 'source' | 'figma'>('use')
  const siteBrand = useBrand(), siteMode = useMode()
  const [brand, setBrand] = useState<'main' | 'rose'>(), [mode, setMode] = useState<'light' | 'dark'>()
  const set = (prop: string, value: Value) => setValues(old => ({ ...old, [prop]: value }))
  const code = demo.controls.length ? codeFor(slug, name, values) : usage
  const b = brand ?? siteBrand, m = mode ?? siteMode
  const tabs = [['use', 'React Native'], ['source', 'Source'], ['figma', 'Figma']] as const
  return (
    <section className="play" aria-label={`Try ${name}`}>
      <div className="play-top">
        <div className={`stage ${demo.stage === 'phone' ? 'screen' : demo.stage ?? 'plain'}`} data-brand={b} data-mode={m}>
          {demo.stage === 'chat' && <Wallpaper />}
          <div className="stage-tools">
            <div className="segments" role="group" aria-label="Mapped mode of the preview">{(['light', 'dark'] as const).map(x => <button key={x} type="button" aria-pressed={m === x} onClick={() => setMode(x)}>{x === 'light' ? 'Light' : 'Dark'}</button>)}</div>
            <div className="segments" role="group" aria-label="Alias theme of the preview">{(['main', 'rose'] as const).map(x => <button key={x} type="button" aria-pressed={b === x} onClick={() => setBrand(x)}>{x === 'main' ? 'Main' : 'Theme 2'}</button>)}</div>
          </div>
          <div className="stage-in">{demo.render(values, set)}</div>
        </div>
        {demo.controls.length > 0 && (
          <form className="props" onSubmit={event => event.preventDefault()} aria-label="Properties">
            <header><h2>Properties</h2><button type="button" onClick={() => setValues(start)}>Reset</button></header>
            {demo.controls.map(control => <Field key={control.prop} control={control} value={values[control.prop]} onChange={value => set(control.prop, value)} />)}
          </form>
        )}
      </div>
      <div className="tabs" role="tablist" aria-label="Get this component" onKeyDown={event => {
        const at = tabs.findIndex(t => t[0] === tab), step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
        if (step) { const next = tabs[(at + step + tabs.length) % tabs.length][0]; setTab(next); document.getElementById('tab-' + next)?.focus() }
      }}>
        {tabs.map(([id, label]) => <button key={id} id={'tab-' + id} type="button" role="tab" aria-selected={tab === id} aria-controls="panel" tabIndex={tab === id ? 0 : -1} onClick={() => setTab(id)}>{label}</button>)}
        <span />
        {tab === 'use' && <Copy text={code} />}
        {tab === 'source' && <Copy text={sourceText} label="Copy file" />}
        {tab === 'figma' && <Copy text={figmaLink(node)} label="Copy link" />}
      </div>
      <div id="panel" role="tabpanel" aria-labelledby={'tab-' + tab} className="panel">
        {tab === 'use' && <pre tabIndex={0}><code>{paint(code)}</code></pre>}
        {tab === 'source' && source}
        {tab === 'figma' && (
          <div className="figma">
            <iframe title={`${figmaName} in Figma`} loading="lazy" allowFullScreen src={`https://embed.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=${node.replace(':', '-')}&embed-host=whatsapp-babel&footer=false`} />
            <p>In the file it is called <strong>{figmaName}</strong>, with {variants === 1 ? 'one version' : `${variants} variants`}. <a href={figmaLink(node)} target="_blank" rel="noreferrer">Open it in Figma</a> to copy it into your own file, or give the link to an AI tool that is connected to Figma.</p>
          </div>
        )}
      </div>
    </section>
  )
}
