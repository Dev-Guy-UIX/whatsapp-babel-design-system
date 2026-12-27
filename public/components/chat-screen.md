# ChatScreen

The chat of the prototype. The button above the send button turns Babel on and off.

- Level: templates
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4829-310826 ("Chat screen, translated", 1 variant)
- Source: https://whatsapp-babel.vercel.app/native/ChatScreen.tsx
- Needs: Conversation, people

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
import { useEffect, useRef, useState } from 'react'
import { Conversation, type BabelState, type ChatMessage } from './Conversation'
import { people } from './people'

const marcos = 'Marcos Enrique @Tesla AI'

/* The chat of the prototype, word for word. */
export const marcosChat: ChatMessage[] = [
  { id: 'date', date: 'June 1, 2026' },
  { id: 'secure', notice: { text: 'This chat is now using secure service from Meta to translate text and voice notes.', action: 'Learn more' } },
  { id: 'encrypted', notice: { tone: 'warning', icon: 'padlock-plus-filled', text: 'Message and calls are end-to-end encrypted. Only people in the chat can read, listen to, or share them.', action: 'Learn more' } },
  { id: 'hello', from: 'me', text: 'Hello Marcos,\nHope you are doing great', time: '6:37', status: 'read' },
  { id: 'quality', notice: { tone: 'neutral', icon: 'chevron-double-right-outline', text: 'Translation quality improves using anonymized patterns never your message content.', action: 'Learn more' } },
  { id: 'good', from: 'marcos', original: '¡Estoy bien, gracias! ¿Y tú?', text: 'I’m good man thanks!\nWhat about you?', language: 'Spanish', time: '7:12' },
  { id: 'crazy', from: 'me', reply: { name: marcos, text: 'I’m good man thanks!\nWhat about you?', original: '¡Estoy bien, gracias! ¿Y tú?' }, text: 'I found something totally crazy\nBro check this out 🤣', time: '7:18', status: 'read' },
  { id: 'opened', from: 'me', hint: { icon: 'view-once-open-outline', text: 'Opened' }, time: '7:20', status: 'read', reaction: '🤣' },
  { id: 'what', from: 'marcos', reply: { name: 'You', text: 'Open', icon: 'view-once-open-outline', hint: true }, original: '¿Qué demonios es esto? 🤣🤣🤣', text: 'What the hell is this? 🤣🤣🤣', language: 'Spanish', time: '7:25', reaction: '😂' },
  { id: 'deleted', from: 'marcos', hint: { icon: 'delete-outline', text: 'This message was deleted.' }, time: '7:28' },
  { id: 'done', from: 'marcos', forwarded: true, original: '¿Ulrich ya terminó con el trabajo?', text: 'Is Ulrich done with the work?', language: 'Spanish', time: '7:30' },
  { id: 'voice', from: 'marcos', voice: { length: 90, heard: true }, original: 'Espero que entiendas lo importante que es todo esto. Por favor, termínalo todo.', text: 'Hope you are understanding how important this whole thing is. Please do finish with everything.', language: 'Spanish', time: '7:37', reaction: '👍🏽' }
]
const hidden = ['secure', 'quality']

/** The chat of the prototype, ready to press. The button above the send button asks before it turns Babel on for this chat. */
export function ChatScreen({ translating = true }: { translating?: boolean }) {
  const [babel, setBabel] = useState<BabelState>(translating ? 'on' : 'off')
  const [messages, setMessages] = useState(marcosChat)
  const next = useRef(0)
  const change = (id: string, part: Partial<ChatMessage>) => setMessages(list => list.map(message => message.id === id ? { ...message, ...part } : message))
  const send = (message: Omit<ChatMessage, 'id'>) => setMessages(list => [...list, { id: `sent-${next.current++}`, from: 'me', time: '8:00', status: 'delivered', ...message }])
  /* Stands in for your translator: replace it with the moment the first translation arrives. */
  useEffect(() => {
    if (babel !== 'loading') return
    const timer = setTimeout(() => setBabel('on'), 1800)
    return () => clearTimeout(timer)
  }, [babel])
  const on = babel === 'on' || babel === 'loading'
  return (
    <Conversation
      start="top"
      bar={{ title: marcos, subtitle: 'Business Account', source: people.marcos, actions: [{ icon: 'phone-outline', label: 'Call', choice: true }, { icon: 'menu-line-vertical-outline', label: 'More' }] }}
      people={{ marcos: { name: marcos, source: people.marcos }, me: { name: 'You', source: people.ulrich } }}
      messages={on ? messages : messages.filter(message => !hidden.includes(message.id))}
      babel={babel}
      onBabel={setBabel}
      onSend={(text, reply) => send({ text, reply: reply && { name: reply.name, text: reply.text, icon: reply.voice ? 'microphone-outline' : undefined } })}
      onSendVoice={(seconds, reply) => send({ voice: { length: seconds }, reply: reply && { name: reply.name, text: reply.text, icon: reply.voice ? 'microphone-outline' : undefined } })}
      onReact={(id, reaction) => change(id, { reaction: messages.find(message => message.id === id)?.reaction === reaction ? undefined : reaction })}
      onAction={(id, action) => { if (action === 'delete') change(id, { hint: { icon: 'delete-outline', text: 'This message was deleted.' }, reaction: undefined }) }}
    />
  )
}
```
