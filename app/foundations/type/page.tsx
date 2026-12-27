import type { Metadata } from 'next'
import { Head } from '@/components/head'
import { tokens } from '@/src/tokens'

export const metadata: Metadata = { title: 'Type', description: '75 text styles in Roboto, the typeface Android already speaks, for messages, names, headings and labels.', alternates: { canonical: '/foundations/type' } }
const groups = [
  ['Paragraph', 'paragraph', 'What people read: messages, previews, help.'], ['Text', 'text', 'Names, titles in rows, anything that needs a little weight.'],
  ['Heading', 'heading', 'Presentation pages and large moments.'], ['Label', 'label', 'Capitals with open spacing, for small signs above content.']
] as const
export default function Page() {
  return (
    <article>
      <Head title="Type" trail="Foundations" icon="text-size-outline"><p>Roboto in {tokens.type.length} styles. It is the typeface of Android, so a message looks like it belongs to the phone.</p></Head>
      {groups.map(([title, prefix, text]) => (
        <section key={title}>
          <h2>{title}</h2><p>{text}</p>
          <div className="scroll" tabIndex={0} role="region" aria-label={title}><table className="types"><tbody>
            {tokens.type.filter(t => t.code.startsWith(prefix) && !t.name.includes('-U')).sort((a, b) => b.fontSize - a.fontSize || +b.fontWeight - +a.fontWeight).map(t => (
              <tr key={t.code}><td style={{ fontSize: t.fontSize, lineHeight: `${t.lineHeight}px`, fontWeight: +t.fontWeight, letterSpacing: t.letterSpacing, textTransform: prefix === 'label' ? 'uppercase' : undefined }}>{t.fontSize > 40 ? 'Bonjour' : 'Bonjour, à dimanche'}</td><th scope="row"><code>{t.code}</code></th><td>{t.fontSize} / {t.lineHeight}</td><td>{t.fontWeight}</td></tr>
            ))}
          </tbody></table></div>
        </section>
      ))}
      <p>Every style also exists with an underline. Add U after the family: <code>paragraphUXs</code>.</p>
    </article>
  )
}
