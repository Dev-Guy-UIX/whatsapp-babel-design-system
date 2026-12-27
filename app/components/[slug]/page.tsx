import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Copy } from '@/components/copy'
import { highlight } from '@/components/code'
import { Head } from '@/components/head'
import { Playground } from '@/components/playground'
import { TokenTable, type UsedToken } from '@/components/token-table'
import { components, figmaLink, levels, site } from '@/src/data/components'
import docs from '@/src/data/docs.json'

type Doc = { source: string; props: { name: string; type: string; required: boolean; default: string | null; text: string }[]; tokens: UsedToken[]; needs: string[] }
const all = docs as unknown as Record<string, Doc>
const icons = { atoms: 'circle-dot-filled', molecules: 'shapes-outline', organisms: 'shapes-4-outline', templates: 'phone-smart-outline' } as const

export const dynamicParams = false
export const generateStaticParams = () => components.map(c => ({ slug: c.slug }))
type Props = { params: Promise<{ slug: string }> }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params, c = components.find(x => x.slug === slug)
  /* A short summary says too little in a list of search results. */
  const description = c && (c.summary.length < 90 ? `${c.summary} ${c.name} is a React Native component for chat apps, with a live preview and code.` : c.summary)
  return c ? { title: c.name, description, alternates: { canonical: `/components/${slug}`, types: { 'text/markdown': `/components/${slug}.md` } } } : {}
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  const at = components.findIndex(x => x.slug === slug), c = components[at]
  if (!c) notFound()
  const doc = all[slug], next = components[at + 1] ?? components[0]
  const prompt = `Read ${site}/components/${slug}.md, then use ${c.name} from the WhatsApp Babel design system in my React Native app. The design is at ${figmaLink(c.figma.node)}. Keep the token names, and do not write any color by hand.`
  return (
    <article>
      <Head title={c.name} trail={levels.find(l => l.id === c.level)!.title} icon={icons[c.level]}><p>{c.summary}</p></Head>
      <Playground key={slug} slug={slug} name={c.name} node={c.figma.node} figmaName={c.figma.name} variants={c.figma.variants} usage={c.usage} sourceText={doc.source}
        source={<div className="scroll tall" tabIndex={0} role="region" aria-label={`${c.file}.tsx`} dangerouslySetInnerHTML={{ __html: await highlight(doc.source) }} />} />
      <section className="split">
        <div><h2>Use it</h2><p>{c.use}</p></div>
        <div><h2>Avoid</h2><p>{c.avoid}</p></div>
      </section>
      {c.finding && <aside className="finding"><h2>Why it is like this</h2><p>{c.finding}</p></aside>}
      <section>
        <h2>Props</h2>
        <div className="scroll" tabIndex={0} role="region" aria-label="Props"><table>
          <thead><tr><th scope="col">Prop</th><th scope="col">Type</th><th scope="col">Default</th><th scope="col">What it does</th></tr></thead>
          <tbody>{doc.props.map(p => <tr key={p.name}><th scope="row"><code>{p.name}</code>{p.required && <small>required</small>}</th><td><code>{p.type}</code></td><td>{p.default ? <code>{p.default}</code> : null}</td><td>{p.text}</td></tr>)}</tbody>
        </table></div>
      </section>
      {doc.tokens.length > 0 && <section><h2>Tokens</h2><p>Read from the source of the component each time the site is built.</p><TokenTable tokens={doc.tokens} /></section>}
      <section>
        <h2>Take it with you</h2>
        <div className="takes">
          <a href={`/native/${c.file}.tsx`} download>Download {c.file}.tsx</a>
          <a href={`/components/${slug}.md`}>Read as markdown</a>
          <a href={figmaLink(c.figma.node)} target="_blank" rel="noreferrer">Open in Figma</a>
          <Copy text={prompt} label="Copy a prompt for your AI" className="take" />
        </div>
        {doc.needs.length > 0 && <p className="needs">It imports {doc.needs.map((n, i) => { const other = components.find(x => x.file === n); return <span key={n}>{i ? i === doc.needs.length - 1 ? ' and ' : ', ' : ''}{other ? <Link href={`/components/${other.slug}`}>{n}</Link> : <a href={`/native/${n}.${['tokens', 'motion', 'people', 'pictures', 'icon-data'].includes(n) ? 'ts' : 'tsx'}`}>{n}</a>}</span> })}.</p>}
      </section>
      <Link className="next" href={`/components/${next.slug}`}><small>Next</small>{next.name}</Link>
    </article>
  )
}
