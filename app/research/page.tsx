import type { Metadata } from 'next'
import Link from 'next/link'
import { Head } from '@/components/head'
import { components } from '@/src/data/components'

export const metadata: Metadata = { title: 'From research to parts', description: 'What people said in 33 interviews and in testing with 24 people, and which component of WhatsApp Babel each finding changed.', alternates: { canonical: '/research' } }
export default function Page() {
  const list = components.filter(c => c.finding)
  return (
    <article>
      <Head title="From research to parts" trail="Start" icon="user-groups-outline"><p>33 interviews and 24 people in testing over 10 weeks. A finding is only finished once it lives in a component, because then every screen gets it.</p></Head>
      <section><ol className="findings">{list.map(c => <li key={c.slug}><p>{c.finding}</p><Link href={`/components/${c.slug}`}>{c.name}</Link></li>)}</ol></section>
      <section>
        <h2>How a new finding gets in</h2>
        <div className="split three">
          <div><h3>It is about how something looks</h3><p>Change the token. No component is touched, and every screen follows.</p></div>
          <div><h3>It is about one moment</h3><p>Change the part that holds that moment. The badge that says “Translation may differ” sits in one file and shows up in every translated message.</p></div>
          <div><h3>It is about something new</h3><p>Add a part and put it inside a shell that already exists. The parts that people know stay as they are.</p></div>
        </div>
        <p>The full story of the research is in the <a href="https://ulrich-uix.dev/projects/whatsapp-babel/">case study</a>.</p>
      </section>
    </article>
  )
}
