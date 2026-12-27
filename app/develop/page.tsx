import type { Metadata } from 'next'
import Link from 'next/link'
import { Code } from '@/components/code'
import { Head } from '@/components/head'
import facts from '@/src/data/facts.json'

export const metadata: Metadata = { title: 'For developers', description: 'Install the React Native files, change theme, and follow a design from Figma to code.', alternates: { canonical: '/develop' } }
const names = [['Surface / Message-Bubble-fried-bg', 'surface.messageBubbleFriendBg'], ['Surface / Primary / Defult', 'surface.primaryDefault'], ['Text / Default / Tetiary', 'text.defaultTertiary'], ['Message-bubble, Type=Pool', 'Poll'], ['Lauding bar', 'Skeleton'], ['Message-bubble, Type=Link-large, Document, Event, Call…', 'Attachment']]
export default function Page() {
  return (
    <article>
      <Head title="For developers" trail="Start" icon="phone-smart-check-outline"><p>TypeScript files you own. No package to wait for, and nothing hidden behind a build step.</p></Head>
      <section>
        <h2>Set it up</h2>
        <p>You need React Native 0.77 or later, because shadows use <code>boxShadow</code>. The only dependency is the one that draws icons.</p>
        <Code lang="bash" title="Terminal">npm install react-native-svg</Code>
        <div className="takes"><a className="strong" href="/whatsapp-babel-native.zip" download>Download the React Native files (.zip)</a><a href="/tokens.json" download>Tokens (.json)</a></div>
        <p>The code is free to use, change and share under the <a href="https://github.com/Dev-Guy-UIX/whatsapp-babel-design-system/blob/main/LICENSE">MIT License</a>. It’s <a href="https://github.com/Dev-Guy-UIX/whatsapp-babel-design-system">on GitHub</a> too.</p>
        <p>Unzip the folder in your project and put the provider at the top of your app.</p>
        <Code title="App.tsx">{`import { useColorScheme } from 'react-native'
import { ChatScreen, ThemeProvider } from './whatsapp-babel'

export default function App() {
  const mode = useColorScheme() === 'dark' ? 'dark' : 'light'
  return (
    <ThemeProvider brand="main" mode={mode}>
      <ChatScreen />
    </ThemeProvider>
  )
}`}</Code>
        <p>Android already has Roboto. On iOS, load it yourself or the system font takes its place.</p>
      </section>
      <section>
        <h2>Build your own screen</h2>
        <Code title="Conversation.tsx">{`import { Bubble, ReplyQuote, TranslatedText, useTheme } from './whatsapp-babel'

export function Conversation() {
  const theme = useTheme()
  return (
    <View style={{ flex: 1, backgroundColor: theme.surface.chatsBg }}>
      <Bubble>
        <ReplyQuote name="You" text="How much for 1000 kg?" />
        <TranslatedText
          original="R$180 por quilo."
          translation="R$180 per kilo."
          language="Portuguese"
          time="10:17"
        />
      </Bubble>
    </View>
  )
}`}</Code>
        <p>Connect <Link href="/components/translated-text">TranslatedText</Link> and <Link href="/components/voice-message">VoiceMessage</Link> to your own translation and audio. They draw every state, but they do not translate or play sound by themselves.</p>
      </section>
      <section>
        <h2>From Figma to this site</h2>
        <ol className="steps">
          <li><strong>Figma holds the decisions.</strong> {facts.variables} variables, {facts.textStyles} text styles, {facts.shadows} shadows and {facts.icons} icons are exported from the file.</li>
          <li><strong>A script writes the code.</strong> It follows every alias to its value and writes <a href="/native/tokens.ts">tokens.ts</a> and <a href="/native/icon-data.ts">icon-data.ts</a>. Nobody copies a hex by hand.</li>
          <li><strong>Components read names.</strong> A token that does not exist stops the build.</li>
          <li><strong>The docs read the components.</strong> Props, tokens used and markdown come out of the source, so they are never a version behind.</li>
        </ol>
      </section>
      <section>
        <h2>Names that differ</h2>
        <p>A few names in the Figma file carry typing mistakes. Code uses the corrected word, and each component page shows the Figma name beside it, so you can always find your way back.</p>
        <div className="scroll" tabIndex={0} role="region" aria-label="Names that differ"><table><thead><tr><th scope="col">In Figma</th><th scope="col">In code</th></tr></thead><tbody>{names.map(([a, b]) => <tr key={a}><td>{a}</td><th scope="row"><code>{b}</code></th></tr>)}</tbody></table></div>
      </section>
      <section>
        <h2>What has been checked</h2>
        <p>The files are type-checked against React Native 0.89 and run in the browser on every page of this site. They have not been released in a production app. Test on your own devices, with TalkBack, before you ship.</p>
      </section>
    </article>
  )
}
