'use client'
import Link from 'next/link'
import { useState, type ReactNode } from 'react'
import * as B from '@/native'
import { demos, type Value, type Values } from './demos'
import { paint } from './paint'

/** A real, working component with a link beside it. */
export function Sample({ slug, name, summary }: { slug: string; name: string; summary: string }) {
  const demo = demos[slug]
  const [values, setValues] = useState<Values>(() => Object.fromEntries(demo.controls.map(c => [c.prop, slug === 'icon' && c.prop === 'size' ? 44 : c.value])))
  return (
    <li className={`sample-card ${demo.stage ?? 'plain'}`}>
      <div className="sample-live">{demo.stage === 'chat' && <B.Wallpaper />}{demo.stage === 'phone' ? <div className="mini">{demo.render(values, () => {})}</div> : demo.render(values, (p: string, v: Value) => setValues(old => ({ ...old, [p]: v })))}</div>
      <h3><Link href={`/components/${slug}`}>{name}</Link></h3><p>{summary}</p>
    </li>
  )
}

/** One bubble, taken apart. */
export function Assembly() {
  const [on, setOn] = useState({ reply: true, translated: true, reaction: true, mine: false })
  const flip = (key: keyof typeof on) => setOn(old => ({ ...old, [key]: !old[key] }))
  const part = (key: keyof typeof on, label: string): ReactNode => <button type="button" aria-pressed={on[key]} onClick={() => flip(key)}><B.Icon name={on[key] ? 'check-outline' : 'plus-outline'} size={16} color="currentColor" />{label}</button>
  return (
    <div className="assembly">
      <div className="assembly-parts" role="group" aria-label="Parts of the bubble">{part('reply', 'ReplyQuote')}{part('translated', 'TranslatedText')}{part('reaction', 'Reaction')}{part('mine', 'From me')}</div>
      <div className="assembly-stage">
        <B.Wallpaper />
        <B.Bubble from={on.mine ? 'me' : 'friend'} reaction={on.reaction ? '👍' : undefined}>
          {on.reply && <B.ReplyQuote name={on.mine ? 'Marcos' : 'You'} text="Can you do CIF Lagos?" />}
          {on.translated ? <B.TranslatedText original="Sim, sem problema. Envio o contrato hoje." translation="Yes, no problem. I’ll send the contract today." language="Portuguese" time="10:21" /> : <><B.BubbleText>Yes, no problem. I’ll send the contract today.</B.BubbleText><B.BubbleFooter time="10:21" status={on.mine ? 'read' : undefined} /></>}
        </B.Bubble>
      </div>
      <pre aria-label="The code of this bubble"><code>{paint(`<Bubble${on.mine ? ' from="me"' : ''}${on.reaction ? ' reaction="👍"' : ''}>\n${on.reply ? '  <ReplyQuote … />\n' : ''}${on.translated ? '  <TranslatedText … />' : '  <BubbleText>…</BubbleText>\n  <BubbleFooter … />'}\n</Bubble>`)}</code></pre>
    </div>
  )
}
