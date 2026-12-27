import type { Metadata } from 'next'
import { Head } from '@/components/head'
import { radius, space } from '@/native/tokens'
import { tokens } from '@/src/tokens'

export const metadata: Metadata = { title: 'Shape and depth', description: 'The corners, spacing, shadows and gradients of WhatsApp Babel, from the tail of a message bubble to the depth of a menu.', alternates: { canonical: '/foundations/shape' } }
const depth = ['xSmall', 'poll', 'bubble', 'small', 'regular', 'medium', 'large', 'xLarge', 'xXLarge', 'xXXLarge']
const used: Record<string, string> = { bubble: 'Message bubbles', poll: 'Date tags, notices', regular: 'Round buttons, reactions', medium: 'Menus', xSmall: 'Message input' }
const byName = Object.fromEntries(tokens.shadow.map(s => [s.code, s]))
export default function Page() {
  return (
    <article>
      <Head title="Shape and depth" trail="Foundations" icon="shapes-outline"><p>The bubble corner is 16 with a tail of 7. Most of the feeling of WhatsApp sits in details of that size.</p></Head>
      <section>
        <h2>Corners</h2><p>From the Alias collection. The step is the name in Figma, the number under it is the size.</p>
        <ul className="corners">{Object.entries(radius).filter(([, v]) => v > 0 && v <= 32).sort((a, b) => a[1] - b[1]).map(([k, v]) => <li key={k}><i style={{ borderTopLeftRadius: v }} /><code>radius[{k}]</code><small>{v}</small></li>)}</ul>
      </section>
      <section>
        <h2>Spacing</h2><p>One scale for every gap and padding. 100 is 4, so 400 is 16.</p>
        <ul className="spaces">{Object.entries(space).filter(([, v]) => v >= 1 && v <= 64 && Number.isInteger(v)).map(([k, v]) => <li key={k}><code>space[{k}]</code><i style={{ width: v }} /><small>{v}</small></li>)}</ul>
      </section>
      <section>
        <h2>Shadows</h2><p>React Native 0.76 and later reads the same shadow as the web, so the text you copy is the text Figma holds.</p>
        <ul className="shadows">{depth.map(d => <li key={d}><i style={{ boxShadow: byName[d].css }} /><code>shadow.{d}</code><small>{used[d] ?? 'Not used by a component yet'}</small></li>)}</ul>
      </section>
      <section>
        <h2>Gradients</h2>
        <ul className="shadows">{tokens.gradients.map(g => <li key={g.code}><i style={{ background: `linear-gradient(${g.code.includes('Overlay') ? '180deg' : '135deg'}, ${g.stops.map(s => `${s.color} ${s.at * 100}%`).join(', ')})` }} /><strong>{g.name.split('/').pop()!.replaceAll('-', ' ')}</strong><small>{g.stops.some(s => s.token) ? 'Reads Mapped, follows dark mode' : 'Fixed, the colors of Meta AI'}</small></li>)}</ul>
      </section>
    </article>
  )
}
