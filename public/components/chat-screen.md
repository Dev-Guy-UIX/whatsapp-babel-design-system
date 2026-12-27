# ChatScreen

The chat of the prototype. The button above the send button turns Babel on and off.

- Level: templates
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4829-310826 ("Chat screen, translated", 1 variant)
- Source: https://whatsapp-babel.vercel.app/native/ChatScreen.tsx
- Needs: Bubble, DateTag, Dialog, Fab, Fade, MessageInput, Notice, people, ReplyQuote, theme, TopBar, TranslatedText, VoiceMessage, Wallpaper, tokens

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

- `theme.surface.chatsBg` is Mapped / Surface/Chats-BG in Figma
- `theme.surface.darkOverlayBg` is Mapped / Surface/Dark-Overlay-bg in Figma

## Source

```tsx
import { useEffect, useRef, useState, type ComponentRef } from 'react'
import { ScrollView, View } from 'react-native'
import { Bubble, BubbleFooter, BubbleForwarded, BubbleHint, BubbleText } from './Bubble'
import { DateTag } from './DateTag'
import { Dialog } from './Dialog'
import { Fab } from './Fab'
import { Fade } from './Fade'
import { MessageInput } from './MessageInput'
import { Notice } from './Notice'
import { people } from './people'
import { ReplyQuote } from './ReplyQuote'
import { useTheme } from './theme'
import { TopBar } from './TopBar'
import { TranslatedText } from './TranslatedText'
import { VoiceMessage } from './VoiceMessage'
import { Wallpaper } from './Wallpaper'
import { space } from './tokens'

const marcos = 'Marcos Enrique @Tesla AI'

/** The chat of the prototype. The button above the send button asks before it turns Babel on for this chat. */
export function ChatScreen({ translating = true }: { translating?: boolean }) {
  const theme = useTheme()
  const [babel, setBabel] = useState<'off' | 'asking' | 'loading' | 'on'>(translating ? 'on' : 'off')
  const [sent, setSent] = useState<string[]>([])
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null)
  useEffect(() => { if (sent.length) scroll.current?.scrollToEnd({ animated: true }) }, [sent])
  /* Stands in for your translator: replace it with the moment the first translation arrives. */
  useEffect(() => {
    if (babel !== 'loading') return
    const timer = setTimeout(() => setBabel('on'), 1800)
    return () => clearTimeout(timer)
  }, [babel])
  const loading = babel === 'loading', on = loading || babel === 'on'
  const incoming = (original: string, translation: string, time: string) => on
    ? <TranslatedText original={original} translation={translation} language="Spanish" time={time} loading={loading} />
    : <><BubbleText>{original}</BubbleText><BubbleFooter time={time} /></>
  const learn = { label: 'Learn more' }
  return (
    <View style={{ flex: 1 }}>
      <Wallpaper />
      <TopBar
        title={marcos}
        subtitle="Business Account"
        source={people.marcos}
        babel={on}
        actions={[{ icon: 'phone-outline', label: 'Call', choice: true }, { icon: 'menu-line-vertical-outline', label: 'More' }]}
      />
      <ScrollView ref={scroll} style={{ flex: 1 }} contentContainerStyle={{ gap: space[200], paddingTop: space[800], paddingBottom: 80, paddingHorizontal: space[200] }}>
        <DateTag>June 1, 2026</DateTag>
        {on && <Notice action={learn}>This chat is now using secure service from Meta to translate text and voice notes.</Notice>}
        {on && <Notice tone="warning" icon="padlock-plus-filled" action={learn}>Message and calls are end-to-end encrypted. Only people in the chat can read, listen to, or share them.</Notice>}
        <Bubble from="me">
          <BubbleText>{'Hello Marcos,\nHope you are doing great'}</BubbleText>
          <BubbleFooter time="6:37" status="read" />
        </Bubble>
        {on && <Notice tone="neutral" icon="chevron-double-right-outline" action={learn}>Translation quality improves using anonymized patterns never your message content.</Notice>}
        <Bubble>{incoming('¡Estoy bien, gracias! ¿Y tú?', 'I’m good man thanks!\nWhat about you?', '7:12')}</Bubble>
        <Bubble from="me">
          <ReplyQuote name={marcos} text={babel === 'on' ? 'I’m good man thanks!\nWhat about you?' : '¡Estoy bien, gracias! ¿Y tú?'} />
          <BubbleText>{'I found something totally crazy\nBro check this out 🤣'}</BubbleText>
          <BubbleFooter time="7:18" status="read" />
        </Bubble>
        <Bubble from="me" grouped reaction="🤣"><BubbleHint icon="view-once-open-outline" time="7:20" status="read">Opened</BubbleHint></Bubble>
        <Bubble reaction="😂">
          <ReplyQuote name="You" text="Open" icon="view-once-open-outline" hint />
          {incoming('¿Qué demonios es esto? 🤣🤣🤣', 'What the hell is this? 🤣🤣🤣', '7:25')}
        </Bubble>
        <Bubble grouped><BubbleHint icon="delete-outline" time="7:28">This message was deleted.</BubbleHint></Bubble>
        <Bubble grouped>
          <BubbleForwarded />
          {incoming('¿Ulrich ya terminó con el trabajo?', 'Is Ulrich done with the work?', '7:30')}
        </Bubble>
        <Bubble grouped reaction="👍🏽">
          <VoiceMessage name={marcos} source={people.marcos} length={90} time="7:37" heard state={loading ? 'loading' : on ? 'ready' : 'none'} language="Spanish" transcript="Espero que entiendas lo importante que es todo esto. Por favor, termínalo todo." translation="Hope you are understanding how important this whole thing is. Please do finish with everything." />
        </Bubble>
        {sent.map((text, i) => (
          <Bubble key={i} from="me" grouped={i > 0}>
            <BubbleText>{text}</BubbleText>
            <BubbleFooter time="8:00" status="delivered" />
          </Bubble>
        ))}
      </ScrollView>
      <View style={{ position: 'absolute', right: 0, bottom: 0, left: 0, pointerEvents: 'box-none' }}>
        <Fade color={theme.surface.chatsBg} height={129} from={0.25} to={0.81} />
        <View style={{ paddingHorizontal: space[150], paddingBottom: space[400] }}><MessageInput onSend={text => setSent(list => [...list, text])} /></View>
        <View style={{ position: 'absolute', right: 14, bottom: 64 }}>
          <Fab tone="babel" active={babel === 'asking'} label={on ? 'Turn off translation for this chat' : 'Translate this chat'} onPress={() => setBabel(on ? 'off' : 'asking')} />
        </View>
      </View>
      {babel === 'asking' && (
        <View style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.surface.darkOverlayBg }}>
          <Dialog title="Turn on Translate with Babel?" cancel={{ label: 'Cancel', onPress: () => setBabel('off') }} confirm={{ label: 'Turn on', onPress: () => setBabel('loading') }}>All messages both text and voice notes will be automatically translated to English in this chat.</Dialog>
        </View>
      )}
    </View>
  )
}
```
