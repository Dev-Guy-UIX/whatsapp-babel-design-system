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

- `theme.icon.defaultSecondary` is Mapped / Icon/Default/Secondary in Figma
- `theme.surface.inputInside` is Mapped / Surface/input-Inside in Figma
- `theme.border.defaultMain` is Mapped / Borders/Default/Main in Figma
- `theme.text.defaultMain` is Mapped / Text/Default/Main in Figma
- `theme.text.defaultMainText` is Mapped / Text/Default/Main-Text in Figma
- `theme.surface.primaryDefault` is Mapped / Surface/Primary/Defult in Figma
- `theme.icon.onColorDisplay` is Mapped / Icon/On-Color/Display in Figma
- `type.paragraphXs` is Font/Paragraph/Paragraph/Xs in Figma
- `type.paragraphSm` is Font/Paragraph/Paragraph/Sm in Figma
- `radius.1100` is Alias / Border-Radius / 1100 in Figma

## Source

```tsx
import { useState } from 'react'
import { Pressable, TextInput, View } from 'react-native'
import { Icon, type IconName } from './Icon'
import { useTheme } from './theme'
import { borderWidth, radius, space, type } from './tokens'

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
  const tool = (icon: IconName, label: string, size: number) => (
    <Pressable role="button" aria-label={label} hitSlop={12}><Icon name={icon} size={size} color={theme.icon.defaultSecondary} /></Pressable>
  )
  return (
    <View style={{ width: '100%', flexDirection: 'row', alignItems: 'flex-end', gap: space[150] }}>
      <View style={{ flex: 1, minWidth: 0, minHeight: 40, flexDirection: 'row', alignItems: 'center', gap: space[400], paddingHorizontal: space[200], borderRadius: radius[1100], backgroundColor: theme.surface.inputInside, borderTopWidth: borderWidth[50], borderColor: theme.border.defaultMain }}>
        <View style={{ flex: 1, minWidth: 0, flexDirection: 'row', alignItems: 'center', gap: space[250] }}>
          {tool('sticker-smile-outline', 'Stickers and emoji', 20)}
          <TextInput aria-label={placeholder} value={text} onChangeText={setText} onSubmitEditing={send} placeholder={placeholder} placeholderTextColor={theme.text.defaultMain} style={[ready ? type.paragraphXs : type.paragraphSm, { flex: 1, minWidth: 0, height: 40, padding: 0, color: theme.text.defaultMainText }]} />
        </View>
        {tool('paper-clip-outline', 'Attach', 18)}
        {!ready && tool('camera-outline', 'Camera', 18)}
      </View>
      <Pressable role="button" aria-label={ready ? 'Send' : 'Record a voice message'} onPress={send} hitSlop={4} style={({ pressed }) => ({ width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.surface.primaryDefault, transform: [{ scale: pressed ? 0.92 : 1 }] })}>
        <Icon name={ready ? 'paper-plane-filled' : 'microphone-filled'} size={24} color={theme.icon.onColorDisplay} />
      </Pressable>
    </View>
  )
}
```
