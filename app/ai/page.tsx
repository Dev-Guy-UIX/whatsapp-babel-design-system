import type { Metadata } from 'next'
import { Code } from '@/components/code'
import { Head } from '@/components/head'

export const metadata: Metadata = { title: 'For AI', description: 'Skills on request, markdown pages, machine-readable tokens and Figma links, so an assistant builds with the system instead of guessing.', alternates: { canonical: '/ai' } }
const request = 'mailto:ulrichuix@gmail.com?subject=' + encodeURIComponent('Request: WhatsApp Babel AI skills') + '&body=' + encodeURIComponent('Hello Ulrich,\n\nI would like to try the WhatsApp Babel skills.\n\nWhat I am building: \nThe assistant I use (Claude, Cursor, ChatGPT, other): \n\nThank you')

export default function Page() {
  return (
    <article>
      <Head title="For AI" trail="Start" icon="ai-magic-outline"><p>An assistant guesses when a design only has shapes. This one also carries names, rules and reasons, written where a machine will look for them.</p></Head>
      <section>
        <h2>Ask for the skills</h2>
        <p>Two skills teach any assistant to work like this system does. They are shared by hand, so write me a line about what you are building.</p>
        <div className="split">
          <div><h3>Design with Babel</h3><ul><li>When Babel should speak, ask or stay silent</li><li>Spacing, tone, color and motion, with their reasons</li><li>Every message state, from loading to unavailable</li></ul></div>
          <div><h3>Build with Babel</h3><ul><li>Each component, its props and its Figma twin</li><li>Exact timings for long press, reactions and recording</li><li>A checklist that compares the result with the design</li></ul></div>
        </div>
        <a className="main-button" href={request}>Request the skills by email</a>
        <p>The button opens your own mail app with the message started. If nothing opens, write to <a href="mailto:ulrichuix@gmail.com">ulrichuix@gmail.com</a>.</p>
      </section>
      <section>
        <h2>Then ask for a screen</h2>
        <Code lang="markdown" title="Prompt">{`Use the WhatsApp Babel design system to build a group chat screen in React Native.
Three people write in French, Arabic and English. I read English.
Show one voice message that is still being transcribed, and one translation Babel is unsure about.
Use only components from the catalog. If something is missing, tell me before you make it.`}</Code>
        <Code lang="markdown" title="Prompt, starting from Figma">{`Here is my frame: <paste the Figma link>
Match every instance to a component in the WhatsApp Babel catalog by its name.
Read the variables on each layer and use the token with the same name. Do not write a color or a size by hand.
List anything you could not match.`}</Code>
      </section>
      <section>
        <h2>What makes it readable</h2>
        <div className="split">
          <div><h3>In Figma</h3><ul><li>Layers and components are named for what they are.</li><li>Fills, strokes, corners, spacing and text are bound to variables. In the seven most complex components, 2,833 of 2,932 solid colors are.</li><li>Choices are properties in the right panel, so an assistant reads <code>Who?=Friend</code> instead of guessing from a color.</li><li>Auto layout says what stretches and what stays.</li></ul></div>
          <div><h3>Here</h3><ul><li><a href="/llms.txt">llms.txt</a> tells an assistant what exists and where.</li><li>Every component page has a markdown twin. Add <code>.md</code> to its address.</li><li><a href="/tokens.json">tokens.json</a> holds all variables and their modes in the W3C format.</li><li>Each part says when not to use it, and which finding shaped it.</li></ul></div>
        </div>
      </section>
      <section>
        <h2>What still needs a person</h2>
        <p>An assistant can put the parts together. It cannot know whether someone will trust a translated voice message from their mother. Test with people.</p>
      </section>
    </article>
  )
}
