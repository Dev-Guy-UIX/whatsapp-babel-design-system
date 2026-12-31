'use client'
import { useDeferredValue, useMemo, useState } from 'react'
import { iconData, type IconName } from '@/native/icon-data'
import { Icon, isMetaAi, metaAi } from '@/native/Icon'
import list from '@/src/data/icons.json'
import { figmaLink } from '@/src/data/components'
import { Copy } from './copy'

type Entry = { id: IconName; name: string; kind: string; node: string }
const icons = list as Entry[]
const also: Record<string, string> = { bin: 'delete trash', cross: 'close x', 'paper-plane': 'send', microphone: 'mic voice record', padlock: 'lock secure encrypted', bell: 'notification', eye: 'view show hide', translate: 'language babel', user: 'person contact', phone: 'call', checks: 'read delivered', 'paper-clip': 'attach file', 'web-globe': 'language world', pencil: 'edit write' }
const terms = (e: Entry) => `${e.id} ${e.name} ${Object.entries(also).filter(([k]) => e.id.startsWith(k) || e.id.includes('-' + k)).map(([, v]) => v).join(' ')}`.toLowerCase()

export function svgOf(name: IconName) {
  const parts = iconData[name], brand = isMetaAi(name), ink = brand ? 'url(#meta-ai)' : 'currentColor'
  const own = brand ? `<linearGradient id="meta-ai" gradientUnits="userSpaceOnUse" x1="12" y1="${metaAi.from}" x2="12" y2="${metaAi.to}">${metaAi.stops.map(([at, color]) => `<stop offset="${at}" stop-color="${color}"/>`).join('')}</linearGradient>` : ''
  return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">${own}${parts.map((p, i) => `${p.clip ? `<clipPath id="${name}-${i}"><path d="${p.clip}"/></clipPath>` : ''}<path d="${p.d}"${p.fill ? ` fill="${p.fill === 'color' ? ink : '#fff'}"` : ''}${p.rule ? ' fill-rule="evenodd"' : ''}${p.stroke ? ` stroke="${ink}" stroke-width="${p.width}"` : ''}${p.cap ? ` stroke-linecap="${p.cap}"` : ''}${p.join ? ` stroke-linejoin="${p.join}"` : ''}${p.clip ? ` clip-path="url(#${name}-${i})"` : ''}/>`).join('')}</svg>`
}

export function IconGrid({ name, outline }: { name: IconName; outline?: boolean }) {
  const lines = Array.from({ length: 23 }, (_, i) => i + 1), brand = isMetaAi(name), ink = brand ? 'url(#grid-meta-ai)' : 'var(--ink)'
  return (
    <svg className="icon-grid" viewBox="0 0 24 24" role="img" aria-label={`${name} on its 24 by 24 grid`}>
      {brand && <linearGradient id="grid-meta-ai" gradientUnits="userSpaceOnUse" x1="12" y1={metaAi.from} x2="12" y2={metaAi.to}>{metaAi.stops.map(([at, color]) => <stop key={at} offset={at} stopColor={color} />)}</linearGradient>}
      <g className="fine">{lines.map(n => <path key={n} d={`M${n} 0V24M0 ${n}H24`} />)}</g>
      <g className="keys"><rect x="2" y="2" width="20" height="20" rx="2" /><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="5" /><path d="M12 0V24M0 12H24M0 0L24 24M24 0L0 24" /></g>
      <g className={outline ? 'ink outline' : 'ink'}>{iconData[name].map((p, i) => <g key={i}>{p.clip && <clipPath id={`grid-${name}-${i}`}><path d={p.clip} /></clipPath>}<path d={p.d} clipPath={p.clip && !outline ? `url(#grid-${name}-${i})` : undefined} fillRule={p.rule} strokeLinecap={p.cap} strokeLinejoin={p.join} style={outline ? undefined : { fill: p.fill ? p.fill === 'color' ? ink : 'var(--panel)' : 'none', stroke: p.stroke ? ink : 'none', strokeWidth: p.width }} /></g>)}</g>
    </svg>
  )
}

export function IconLibrary() {
  const [query, setQuery] = useState(''), [kind, setKind] = useState('All')
  const [picked, setPicked] = useState<Entry>(icons.find(i => i.id === 'ai-translate-outline')!)
  const [outline, setOutline] = useState(false)
  const search = useDeferredValue(query)
  const shown = useMemo(() => { const words = search.toLowerCase().split(/\s+/).filter(Boolean); return icons.filter(i => (kind === 'All' || i.kind === kind) && words.every(w => terms(i).includes(w))) }, [search, kind])
  const drawn = iconData[picked.id], widths = drawn.some(p => p.fill) ? [] : [...new Set(drawn.map(p => p.width))]
  return (
    <div className="library">
      <div className="library-tools">
        <label className="field"><span>Find an icon</span><input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="send, lock, voice…" /></label>
        <div className="segments" role="group" aria-label="Style">{['All', 'Outline', 'Filled'].map(k => <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)}>{k}</button>)}</div>
        <output aria-live="polite">{shown.length} icons</output>
      </div>
      <div className="library-body">
        <ul>{shown.map(i => <li key={i.id}><button type="button" aria-pressed={i.id === picked.id} aria-label={i.id} title={i.id} onClick={() => setPicked(i)}><Icon name={i.id} size={24} color="currentColor" cutout="var(--panel)" /></button></li>)}</ul>
        {!shown.length && <p className="empty">No icon has that name. Try the thing it shows, such as phone or star.</p>}
        <aside aria-label="The icon you picked">
          <IconGrid name={picked.id} outline={outline} />
          <h3>{picked.id}</h3>
          <p>{picked.kind}, drawn on 24 by 24{widths.length ? `, with a stroke of ${widths.map(w => Number(w!.toFixed(1))).join(' and ')}` : ''}.</p>
          <label className="field check"><span>Show the construction</span><input type="checkbox" role="switch" checked={outline} onChange={event => setOutline(event.target.checked)} /></label>
          <div className="takes">
            <Copy className="take" label="Copy React Native" text={`<Icon name="${picked.id}" size={24} />`} />
            <Copy className="take" label="Copy SVG" text={svgOf(picked.id)} />
            <a href={figmaLink(picked.node)} target="_blank" rel="noreferrer">Open in Figma</a>
          </div>
        </aside>
      </div>
    </div>
  )
}
