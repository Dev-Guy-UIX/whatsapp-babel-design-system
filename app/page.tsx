import type { Metadata } from 'next'
import Link from 'next/link'
import { Phone, Wordmark } from '@/components/hero'
import { Assembly, Sample } from '@/components/samples'
import { Tracer } from '@/components/tracer'
import { Icon, type IconName } from '@/components/icon'
import { components, figmaFile, site } from '@/src/data/components'
import { list as scenarios } from '@/src/try/list'
import facts from '@/src/data/facts.json'
import list from '@/src/data/icons.json'
import { colors } from '@/src/tokens'

export const metadata: Metadata = { alternates: { canonical: '/' } }
const shown = ['voice-message', 'poll', 'reaction-bar', 'message-input', 'notice', 'toggle']
const start = ['surface.primaryMessageBubbleMeBg', 'surface.messageBubbleFriendBg', 'surface.primaryDefault', 'surface.chatsBg', 'surface.outsideBg', 'text.defaultMainText', 'text.primaryDefault', 'icon.primaryBlue', 'icon.secondaryReplyFriend']
const about = JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebSite', name: 'WhatsApp Babel Design System', url: site + '/', inLanguage: 'en', image: site + '/og.jpg', description: 'React Native components, tokens and icons for a chat app where everyone writes in their own language. An independent design study, not affiliated with WhatsApp or Meta.', author: { '@type': 'Person', name: 'Emambou Ulrich', alternateName: 'Ulrich UiX', url: 'https://ulrich-uix.dev' } })
export default function Home() {
  return (
    <article className="landing">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: about }} />
      <header className="hero">
        <div>
          <h1><Wordmark /><span className="sr">WhatsApp Babel </span><span className="hero-sub">Design System</span></h1>
          <p>The parts of a chat app where everyone writes in their own language. Take any of them as a Figma design or as React Native code for Android.</p>
          <div className="hero-links"><Link className="main-button" href="/try">Try Babel in real time</Link><Link className="quiet-button" href="/components">See the components</Link></div>
          <ul className="numbers"><li><strong>{components.length}</strong> components</li><li><strong>{facts.icons}</strong> icons</li><li><strong>{facts.variables}</strong> variables</li></ul>
        </div>
        <div className="hero-phone"><Phone /><p>This chat is the React Native code, running. Write to Marcos, record a voice note, or press and hold a message.</p></div>
      </header>
      <section className="try-band">
        <div><h2>Feel it before you build it</h2><p>Eight real situations, from a love story to a supply run. You get a chat, a goal, and people who answer in their own language.</p><Link className="main-button" href="/try">Choose a chat</Link></div>
        <ul>{scenarios.map(s => <li key={s.id}><Link href={`/try#${s.id}`}><img src={s.picture} width={56} height={56} alt="" loading="lazy" /><span>{s.title}<small>{s.languages}</small></span></Link></li>)}</ul>
      </section>
      <section>
        <h2>Change the theme once, everywhere</h2>
        <p>Every color passes through four steps. Going from green to pink or blue moves one of them, dark mode moves another. Try them and look around: this page is wearing the tokens too.</p>
        <Tracer compact tokens={colors.filter(t => start.includes(t.code))} start={start[0]} />
        <p><Link className="more" href="/foundations/tokens">How the tokens work</Link></p>
      </section>
      <section>
        <h2>One bubble, many messages</h2>
        <p>In Figma, the message bubble grew to {facts.bubbleVariants} variants. In code it is one shell that takes parts. Add and remove them.</p>
        <Assembly />
        <p><Link className="more" href="/components/bubble">Open the bubble</Link></p>
      </section>
      <section>
        <h2>Press everything</h2>
        <ul className="samples">{shown.map(slug => { const c = components.find(x => x.slug === slug)!; return <Sample key={slug} slug={slug} name={c.name} summary={c.summary} /> })}</ul>
        <p><Link className="more" href="/components">All {components.length} components</Link></p>
      </section>
      <section className="icon-wall">
        <h2>{facts.icons} icons, drawn by hand</h2>
        <p>On one 24 grid, to match the ones people already know from the app.</p>
        <Link href="/foundations/icons" aria-label="Open the icon library">{list.slice(0, 164).map(i => <Icon key={i.id} name={i.id as IconName} size={24} color="currentColor" cutout="var(--soft)" />)}</Link>
      </section>
      <section>
        <h2>Pick up where you work</h2>
        <div className="split three doors">
          <div><h3>In Figma</h3><p>Every component page opens the real component. Its choices sit in the right panel, under the same names as in code.</p><a className="more" href={figmaFile} target="_blank" rel="noreferrer">Open the file</a></div>
          <div><h3>In React Native</h3><p>Plain TypeScript files with one dependency. Copy a file, or take the whole folder.</p><Link className="more" href="/develop">Set it up</Link></div>
          <div><h3>With AI</h3><p>A skill, a markdown page for every component, and tokens a machine can read. Your assistant gets the reasons too, not only the shapes.</p><Link className="more" href="/ai">Connect your assistant</Link></div>
        </div>
      </section>
    </article>
  )
}
