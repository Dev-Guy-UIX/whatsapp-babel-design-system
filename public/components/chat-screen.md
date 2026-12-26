# ChatScreen

A full chat between Lagos and Brazil, with Babel on.

- Level: templates
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=5460-564164 ("babel-on", 1 variant)
- Source: https://whatsapp-babel.vercel.app/native/ChatScreen.tsx
- Needs: Bubble, DateTag, MessageInput, Notice, ReplyQuote, TopBar, TranslatedText, VoiceMessage, Wallpaper, tokens

## Use it

As a starting point, and as the test that every part works beside the others.

## Avoid

Do not ship the sample messages.

## Example

```tsx
<ThemeProvider mode="light">
  <ChatScreen />
</ThemeProvider>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| translating | `boolean` | `true` |  |

## Tokens

None of its own.

## Source

```tsx
import { useEffect, useRef, useState, type ComponentRef } from 'react'
import { ScrollView, View } from 'react-native'
import { Bubble, BubbleFooter, BubbleText } from './Bubble'
import { DateTag } from './DateTag'
import { MessageInput } from './MessageInput'
import { Notice } from './Notice'
import { ReplyQuote } from './ReplyQuote'
import { TopBar } from './TopBar'
import { TranslatedText } from './TranslatedText'
import { VoiceMessage } from './VoiceMessage'
import { Wallpaper } from './Wallpaper'
import { space } from './tokens'

/** A trade between Lagos and Brazil. Neither side writes the other one's language. */
export function ChatScreen({ translating: startOn = true }: { translating?: boolean }) {
  const [translating, setTranslating] = useState(startOn)
  const [sent, setSent] = useState<string[]>([])
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null)
  useEffect(() => { if (sent.length) scroll.current?.scrollToEnd({ animated: true }) }, [sent])
  const incoming = (original: string, translation: string, time: string) => translating
    ? <TranslatedText original={original} translation={translation} language="Portuguese" time={time} />
    : <><BubbleText>{original}</BubbleText><BubbleFooter time={time} /></>
  return (
    <View style={{ flex: 1 }}>
      <Wallpaper />
      <TopBar
        title="Marcos"
        subtitle={translating ? 'Babel is translating this chat' : 'online'}
        translating={translating}
        actions={[
          { icon: translating ? 'translate-outline' : 'ai-translate-outline', label: translating ? 'Turn Babel off for this chat' : 'Turn Babel on for this chat', onPress: () => setTranslating(value => !value) },
          { icon: 'video-outline', label: 'Video call' },
          { icon: 'phone-outline', label: 'Call' }
        ]}
      />
      <ScrollView ref={scroll} style={{ flex: 1 }} contentContainerStyle={{ gap: space[250], paddingVertical: space[300], paddingHorizontal: space[100] }}>
        <DateTag>September 28, 2026</DateTag>
        {translating && <Notice action={{ label: 'Turn off', onPress: () => setTranslating(false) }}>Babel translates this chat for you. Marcos still sees what you wrote.</Notice>}
        <Bubble>{incoming('Olá! Obrigado pelo interesse em nossos produtos. Como posso ajudar?', 'Hello! Thank you for your interest in our products. How can I help?', '10:14')}</Bubble>
        <Bubble from="me">
          <BubbleText>Hi Marcos, I’m Chidi from Lagos. I’m interested in buying green propolis in bulk.</BubbleText>
          <BubbleFooter time="10:15" status="read" />
        </Bubble>
        <Bubble reaction="👍">
          <ReplyQuote name="You" text="I’m interested in buying green propolis in bulk." />
          {incoming('Temos lotes de 500 kg, 1000 kg e 2000 kg. O preço atual é R$180/kg acima de 1000 kg.', 'We have batches of 500 kg, 1000 kg and 2000 kg. The current price is R$180/kg above 1000 kg.', '10:17')}
        </Bubble>
        <Bubble>
          <VoiceMessage name="Marcos" length={9} time="10:18" state={translating ? 'ready' : 'none'} language="Portuguese" transcript="Se quiser, posso mandar uma amostra ainda esta semana." translation="If you like, I can send a sample this week." />
        </Bubble>
        {sent.map((text, i) => (
          <Bubble key={i} from="me" grouped={i > 0}>
            <BubbleText>{text}</BubbleText>
            <BubbleFooter time="10:19" status="delivered" />
          </Bubble>
        ))}
      </ScrollView>
      <View style={{ padding: space[150] }}><MessageInput onSend={text => setSent(list => [...list, text])} /></View>
    </View>
  )
}
```
