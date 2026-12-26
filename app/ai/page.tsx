import type { Metadata } from 'next'
import { Code } from '@/components/code'
import { Head } from '@/components/head'
import { site } from '@/src/data/components'

export const metadata: Metadata = { title: 'For AI', description: 'A skill, markdown pages, machine-readable tokens and Figma links, so an assistant builds with the system instead of guessing.' }
export default function Page() {
  return (
    <article>
      <Head title="For AI" trail="Start" icon="ai-magic-outline"><p>An assistant guesses when a design only has shapes. This one also carries names, rules and reasons, written where a machine will look for them.</p></Head>
      <section>
        <h2>Give your assistant the skill</h2>
        <p>One file with the rules, the token map and the whole catalog. In Claude Code, put it where skills live:</p>
        <Code lang="bash" title="Terminal, inside your project">{`mkdir -p .claude/skills/whatsapp-babel-design-system
curl -o .claude/skills/whatsapp-babel-design-system/SKILL.md ${site}/skill/SKILL.md`}</Code>
        <p>For another assistant, give it <a href="/skill/SKILL.md">the same file</a> as project instructions.</p>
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
