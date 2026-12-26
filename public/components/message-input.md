# MessageInput

Write or speak. The microphone turns into a send button as soon as there are words.

- Level: molecules
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4147-31754 ("Text inputs", 44 variants)
- Source: https://whatsapp-babel.vercel.app/native/MessageInput.tsx
- Needs: Icon, theme, tokens

## Use it

At the bottom of a chat.

## Avoid

Do not show both buttons at once.

## Why it is like this

29 of 33 people prefer sending a voice message in some situations, a good reason to keep the microphone as the resting state.

## Example

```tsx
<MessageInput onSend={send} onRecord={record} />
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| placeholder | `string` | `'Message'` |  |
| onSend | `(text: string) => void` |  |  |
| onRecord | `() => void` |  |  |

## Tokens

- `theme.icon.defaultOtherMain` is Mapped / Icon/Default/other-main in Figma
- `theme.surface.inputInside` is Mapped / Surface/input-Inside in Figma
- `theme.text.defaultOtherMain` is Mapped / Text/Default/other-main in Figma
- `theme.text.defaultMainText` is Mapped / Text/Default/Main-Text in Figma
- `theme.surface.primaryDefault` is Mapped / Surface/Primary/Defult in Figma
- `theme.icon.onColorDisplay` is Mapped / Icon/On-Color/Display in Figma
- `type.paragraphSm` is Font/Paragraph/Paragraph/Sm in Figma
- `shadow.xSmall` is Shadow/XSmall in Figma
- `radius.1100` is Alias / Border-Radius / 1100 in Figma

## Source

```tsx
import { useState } from 'react'
import { Pressable, TextInput, View } from 'react-native'
import { Icon, type IconName } from './Icon'
import { useTheme } from './theme'
import { radius, shadow, space, type } from './tokens'

export type MessageInputProps = {
  placeholder?: string
  onSend?: (text: string) => void
  onRecord?: () => void
}

export function MessageInput({ placeholder = 'Message', onSend, onRecord }: MessageInputProps) {
  const theme = useTheme()
  const [text, setText] = useState('')
  const ready = text.trim().length > 0
  const send = () => {
    if (!ready) return onRecord?.()
    onSend?.(text.trim())
    setText('')
  }
  const tool = (icon: IconName, label: string) => (
    <Pressable role="button" aria-label={label} hitSlop={12}><Icon name={icon} size={20} color={theme.icon.defaultOtherMain} /></Pressable>
  )
  return (
    <View style={{ width: '100%', flexDirection: 'row', alignItems: 'flex-end', gap: space[150] }}>
      <View style={{ flex: 1, minWidth: 0, minHeight: 40, flexDirection: 'row', alignItems: 'center', gap: space[250], paddingHorizontal: space[300], borderRadius: radius[1100], backgroundColor: theme.surface.inputInside, boxShadow: shadow.xSmall }}>
        {tool('sticker-smile-outline', 'Stickers and emoji')}
        <TextInput aria-label={placeholder} value={text} onChangeText={setText} onSubmitEditing={send} placeholder={placeholder} placeholderTextColor={theme.text.defaultOtherMain} style={[type.paragraphSm, { flex: 1, minWidth: 0, height: 40, padding: 0, color: theme.text.defaultMainText }]} />
        {tool('paper-clip-outline', 'Attach')}
        {!ready && tool('camera-outline', 'Camera')}
      </View>
      <Pressable role="button" aria-label={ready ? 'Send' : 'Record a voice message'} onPress={send} hitSlop={4} style={({ pressed }) => ({ width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.surface.primaryDefault, transform: [{ scale: pressed ? 0.92 : 1 }] })}>
        <Icon name={ready ? 'paper-plane-filled' : 'microphone-filled'} size={22} color={theme.icon.onColorDisplay} />
      </Pressable>
    </View>
  )
}
```
