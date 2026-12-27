import type { Metadata } from 'next'
import { Head } from '@/components/head'
import { Sample } from '@/components/samples'
import { components, levels } from '@/src/data/components'

export const metadata: Metadata = { title: 'Components', description: `${components.length} React Native components, from a single icon to a whole chat. All of them work on this page.`, alternates: { canonical: '/components' } }
export default function Page() {
  return (
    <article>
      <Head title="Components" trail="From small to large" icon="shapes-4-outline"><p>{components.length} parts, sorted the way Brad Frost sorts them in Atomic Design. They all work right here. Press them.</p></Head>
      {levels.map(l => <section key={l.id} id={l.id}><h2>{l.title}</h2><p>{l.text}</p><ul className="samples">{components.filter(c => c.level === l.id).map(c => <Sample key={c.slug} slug={c.slug} name={c.name} summary={c.summary} />)}</ul></section>)}
    </article>
  )
}
