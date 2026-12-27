import type { Metadata } from 'next'
import { Head } from '@/components/head'
import { readable, visible } from '@/src/data/readable'
import { contrast, mapped, tokens } from '@/src/tokens'

export const metadata: Metadata = { title: 'Color', description: 'The palette, the colors with a job, and how readable they are in every theme.', alternates: { canonical: '/foundations/color' } }
const spelled: Record<string, string> = { 'Lemom-Green': 'Lemon green', Fussia: 'Fuchsia', 'Slate-Secondary': 'Slate secondary', 'Yellow-Light': 'Yellow light', 'Dark-1': 'Dark 1', 'Dark-2': 'Dark 2' }
const ramps = Object.entries(Object.groupBy(tokens.brand.filter(t => t.name.startsWith('Colors/') && !t.name.includes('Foundation')), t => t.name.split('/')[1])).map(([name, list]) => ({ name: spelled[name] ?? name, steps: list!.map(t => ({ step: t.name.split('/')[2], value: t.value })).sort((a, b) => +a.step - +b.step) }))
const inUse = ['Green', 'Pink', 'Blue', 'Slate', 'Slate secondary', 'Purple', 'Cyan', 'Red', 'Orange', 'Yellow']
ramps.sort((a, b) => (inUse.indexOf(a.name) + 99) % 99 - (inUse.indexOf(b.name) + 99) % 99)
const themes = [['main.light', 'Green (Main), light'], ['main.dark', 'Green (Main), dark'], ['rose.light', 'Pink (Theme 2), light'], ['rose.dark', 'Pink (Theme 2), dark'], ['blue.light', 'Blue (Theme 3), light'], ['blue.dark', 'Blue (Theme 3), dark']] as const
const value = (code: string, theme: string) => String(mapped.find(t => t.code === code)!.values[theme])

export default function Page() {
  return (
    <article>
      <Head title="Color" trail="Foundations" icon="paint-board-outline"><p>One palette, three themes, two modes. A component never knows which one it is wearing.</p></Head>
      <section>
        <h2>Six looks from one set of names</h2>
        <div className="looks">{themes.map(([id, label]) => { const [brand, mode] = id.split('.'); return (
          <figure key={id} data-brand={brand} data-mode={mode}><div aria-hidden><i /><i /><b /><b /></div><figcaption>{label}</figcaption></figure>) })}</div>
      </section>
      <section>
        <h2>Can everyone read it?</h2>
        <p>Measured on the real tokens with the WCAG 2 formula, in every theme and mode. Small text needs 4.5. Icons need 3. A check runs through this list before a release, so a color that breaks it does not ship.</p>
        <p>WhatsApp’s green is made for buttons, not for small words. So it stays on buttons, and small green text uses a darker step of the same green.</p>
        <div className="scroll" tabIndex={0} role="region" aria-label="Contrast"><table>
          <thead><tr><th scope="col">What people see</th>{themes.map(([id, label]) => <th scope="col" key={id}>{label}</th>)}</tr></thead>
          <tbody>{[...readable.map(p => [...p, 4.5] as const), ...visible.map(p => [...p, 3] as const)].map(([label, text, surface, need]) => <tr key={label}><th scope="row">{label}</th>{themes.map(([id]) => { const ratio = contrast(value(text, id), value(surface, id)); return <td key={id}><span className="sample" style={{ color: value(text, id), background: value(surface, id) }}>{need === 3 ? <b aria-hidden>●</b> : 'Aa'}</span>{ratio.toFixed(1)}<small className={ratio >= need ? 'pass' : 'low'}>{ratio >= need ? 'passes' : 'too low'}</small></td> })}</tr>)}</tbody>
        </table></div>
      </section>
      <section>
        <h2>The palette</h2>
        <p>This is the Brand collection. Components never touch it. Only Alias does.</p>
        <div className="ramps">{ramps.map(r => <div key={r.name}><h3>{r.name}</h3><ul>{r.steps.map(s => <li key={s.step} style={{ background: s.value, color: contrast(s.value, '#ffffff') > 4.5 ? '#fff' : '#0b1014' }}><span>{s.step}</span><code>{s.value}</code></li>)}</ul></div>)}</div>
      </section>
    </article>
  )
}
