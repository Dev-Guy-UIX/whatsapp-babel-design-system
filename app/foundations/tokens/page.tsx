import type { Metadata } from 'next'
import { Head } from '@/components/head'
import { Tracer } from '@/components/tracer'
import facts from '@/src/data/facts.json'
import { colors, mapped } from '@/src/tokens'

export const metadata: Metadata = { title: 'Tokens', description: 'Four collections, one direction: Brand, Alias, Mapped, Responsive. Follow any color from the palette to the code.', alternates: { canonical: '/foundations/tokens' } }
const collections = [
  { name: 'Brand', count: facts.brand, modes: 'One mode', job: 'What exists', text: 'Every raw value: color ramps, one number scale, the Roboto family and its weights. Nothing here says what it is for.' },
  { name: 'Alias', count: facts.alias, modes: 'Main theme, Theme 2, Theme 3', job: 'What it means here', text: 'Gives raw values a role: Primary, Neutral, Warning. This is where a theme changes. Point Primary at Pink or Blue and your bubbles, buttons and tabs follow.' },
  { name: 'Mapped', count: facts.mapped, modes: 'Light, Dark', job: 'Where it goes', text: 'Names a place in the interface: my bubble, the chat background, main text. Light and dark are decided here, once. Components only read this one.' },
  { name: 'Responsive', count: facts.responsive, modes: 'Mobile', job: 'How big it is', text: 'Sizes and line heights for text and icons, plus larger spacing. Only a mobile mode exists today. A tablet would be a new mode, not a new set of components.' }
]
export default function Page() {
  return (
    <article>
      <Head title="Tokens" trail="Foundations" icon="shapes-4-outline"><p>{facts.variables} variables in four collections. Each one answers a single question, so a change has a single place to go.</p></Head>
      <section>
        <h2>Follow a color</h2>
        <p>Pick a color, then change the theme and the mode. Watch which step moves: the theme moves Alias, the mode moves Mapped. The whole site changes with it, because it wears the same tokens.</p>
        <Tracer tokens={colors} start="surface.primaryMessageBubbleMeBg" />
      </section>
      <section>
        <h2>Four questions</h2>
        <div className="scroll" tabIndex={0} role="region" aria-label="Collections"><table className="airy">
          <thead><tr><th scope="col">Collection</th><th scope="col">Answers</th><th scope="col">Variables</th><th scope="col">Modes</th><th scope="col">What is in it</th></tr></thead>
          <tbody>{collections.map(c => <tr key={c.name}><th scope="row">{c.name}</th><td>{c.job}</td><td>{c.count}</td><td>{c.modes}</td><td>{c.text}</td></tr>)}</tbody>
        </table></div>
      </section>
      <section>
        <h2>How styles use them</h2>
        <div className="split three">
          <div><h3>Text styles</h3><p>Size and line height come from Responsive, family and weight from Alias, paragraph spacing from Brand.</p></div>
          <div><h3>Shadows</h3><p>The larger ones take their distance and softness from the Brand number scale. Their colors are fixed.</p></div>
          <div><h3>Gradients</h3><p>The two that fade content under a bar read Mapped, so they follow dark mode. The two Meta AI ones are fixed.</p></div>
        </div>
      </section>
      <section>
        <h2>All Mapped tokens</h2>
        <p>The name on the left is what you write in code. <a href="/tokens.json">Download all {facts.variables} variables as JSON</a>.</p>
        <div className="scroll tall" tabIndex={0} role="region" aria-label="All Mapped tokens"><table>
          <thead><tr><th scope="col">In code</th><th scope="col">In Figma</th><th scope="col">Light</th><th scope="col">Dark</th></tr></thead>
          <tbody>{mapped.map(t => <tr key={t.code}><th scope="row"><code>theme.{t.code}</code></th><td>{t.name}</td>{['main.light', 'main.dark'].map(m => <td key={m}>{t.group !== 'effect' || String(t.values[m]).startsWith('#') ? <i className="dot" style={{ background: String(t.values[m]) }} /> : null}<code>{t.values[m]}</code></td>)}</tr>)}</tbody>
        </table></div>
      </section>
    </article>
  )
}
