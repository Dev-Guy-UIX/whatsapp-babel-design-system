# MessageInput

Write or speak. The microphone turns into a send button as soon as there are words.

- Level: molecules
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4147-31754 ("Text inputs", 44 variants)
- Source: https://whatsapp-babel.vercel.app/native/MessageInput.tsx
- Needs: Icon, motion, ReplyPreview, Text, theme, VoiceRecorder, tokens

## Use it

At the bottom of a chat.

## Avoid

Do not show both buttons at once.

## Why it is like this

29 of 33 people prefer sending a voice message in some situations, a good reason to keep the microphone as the resting state.

## Example

```tsx
<MessageInput onSend={send} onSendVoice={sendVoice} reply={reply} onCancelReply={cancel} />
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| placeholder | `string` | `'Message'` |  |
| value | `string` |  | Leave it out and the field keeps its own text. |
| onChangeText | `(text: string) => void` |  |  |
| onSend | `(text: string) => void` |  |  |
| onRecord | `() => void` |  | The microphone was pressed and the recorder opens. |
| onSendVoice | `(seconds: number) => void` |  | A voice message is ready. You get its length in seconds. |
| reply | `ReplyTo` |  | The message being answered. It opens above the text. |
| onCancelReply | `() => void` |  |  |

## Tokens

- `theme.icon.defaultSecondary` is Mapped / Icon/Default/Secondary in Figma
- `theme.surface.otherInputReplyBorders` is Mapped / Surface/Other-input-reply-borders in Figma
- `theme.surface.inputInside` is Mapped / Surface/input-Inside in Figma
- `theme.border.defaultMain` is Mapped / Borders/Default/Main in Figma
- `theme.text.defaultMain` is Mapped / Text/Default/Main in Figma
- `theme.icon.primaryDefault` is Mapped / Icon/Primary/Default in Figma
- `theme.text.defaultMainText` is Mapped / Text/Default/Main-Text in Figma
- `theme.surface.primaryDefault` is Mapped / Surface/Primary/Defult in Figma
- `theme.icon.onColorDisplay` is Mapped / Icon/On-Color/Display in Figma
- `type.paragraphXs` is Font/Paragraph/Paragraph/Xs in Figma
- `type.paragraphSm` is Font/Paragraph/Paragraph/Sm in Figma
- `radius.1200` is Alias / Border-Radius / 1200 in Figma
- `radius.1100` is Alias / Border-Radius / 1100 in Figma
- `radius.1050` is Alias / Border-Radius / 1050 in Figma

## Source

```tsx
import { useEffect, useRef, useState, type ComponentRef } from 'react'
import { Animated, Platform, Pressable, TextInput, View } from 'react-native'
import { Icon, type IconName } from './Icon'
import { duration, easing, useReducedMotion } from './motion'
import { ReplyPreview, type ReplyTo } from './ReplyPreview'
import { Text } from './Text'
import { useTheme } from './theme'
import { VoiceRecorder } from './VoiceRecorder'
import { borderWidth, radius, space, type } from './tokens'

export type MessageInputProps = {
  placeholder?: string
  /** Leave it out and the field keeps its own text. */
  value?: string
  onChangeText?: (text: string) => void
  onSend?: (text: string) => void
  /** The microphone was pressed and the recorder opens. */
  onRecord?: () => void
  /** A voice message is ready. You get its length in seconds. */
  onSendVoice?: (seconds: number) => void
  /** The message being answered. It opens above the text. */
  reply?: ReplyTo
  onCancelReply?: () => void
}

/* In Figma a line is 16 high. The field grows line by line up to 88, which shows five lines. After that the text scrolls inside. */
const line = 16, most = 80

export function MessageInput({ placeholder = 'Message', value, onChangeText, onSend, onRecord, onSendVoice, reply, onCancelReply }: MessageInputProps) {
  const theme = useTheme()
  const reduced = useReducedMotion()
  const [own, setOwn] = useState('')
  const [recording, setRecording] = useState(false)
  const [full, setFull] = useState(line)
  const [top, setTop] = useState(0)
  const input = useRef<ComponentRef<typeof TextInput>>(null)
  const text = value ?? own
  const written = text.length > 0, ready = text.trim().length > 0
  const change = (next: string) => { setOwn(next); onChangeText?.(next) }

  const shown = written ? Math.max(line, Math.min(most, full)) : line
  const rows = Math.round(shown / line)
  const target = rows === 1 ? 40 : Math.min(88, shown + 20)
  const height = useRef(new Animated.Value(target)).current
  useEffect(() => {
    const grow = Animated.timing(height, { toValue: target, duration: reduced ? 0 : duration.quick, easing: easing.out, useNativeDriver: false })
    grow.start()
    return () => grow.stop()
  }, [target, height, reduced])

  const button = useRef(new Animated.Value(1)).current
  const first = useRef(true)
  useEffect(() => {
    if (first.current) { first.current = false; return }
    if (reduced) return
    button.setValue(0.5)
    Animated.spring(button, { toValue: 1, speed: 28, bounciness: 8, useNativeDriver: false }).start()
  }, [ready, button, reduced])

  const answering = reply?.id
  useEffect(() => { if (answering) input.current?.focus() }, [answering])

  const send = () => {
    if (ready) { onSend?.(text.trim()); change('') }
    else { onRecord?.(); setRecording(true) }
  }
  const tool = (icon: IconName, label: string, size: number) => (
    <Pressable role="button" aria-label={label} hitSlop={12} style={{ height: 24, justifyContent: 'center' }}><Icon name={icon} size={size} color={theme.icon.defaultSecondary} /></Pressable>
  )
  if (recording) return <VoiceRecorder reply={reply} onCancelReply={onCancelReply} onCancel={() => setRecording(false)} onSend={seconds => { setRecording(false); onSendVoice?.(seconds) }} />

  const scrolls = full > most
  const round = reply ? radius[1200] : rows === 1 ? radius[1100] : rows === 2 ? radius[1050] : radius[1100]
  const field = { ...type.paragraphXs, padding: 0, letterSpacing: 0 } as const
  return (
    <View style={{ width: '100%', flexDirection: 'row', alignItems: 'flex-end', gap: space[150] }}>
      <View style={{ flex: 1, minWidth: 0, borderRadius: round, overflow: 'hidden', backgroundColor: reply ? theme.surface.otherInputReplyBorders : theme.surface.inputInside, borderTopWidth: borderWidth[50], borderColor: theme.border.defaultMain }}>
        {reply && <ReplyPreview reply={reply} onClose={onCancelReply} />}
        <Animated.View style={{ height, flexDirection: 'row', alignItems: 'flex-end', gap: space[150], paddingHorizontal: space[200] }}>
          <View style={{ paddingBottom: 8 }}>{tool('sticker-smile-outline', 'Stickers and emoji', 20)}</View>
          <View style={{ flex: 1, minWidth: 0, height: '100%', justifyContent: rows === 1 ? 'center' : 'flex-end', paddingBottom: rows === 1 ? 0 : rows >= 5 ? 4 : 10 }}>
            {/* An invisible copy of the text. Its height tells the field how far to grow, on every platform. */}
            <View aria-hidden style={{ position: 'absolute', top: 0, left: 0, right: 6, opacity: 0, pointerEvents: 'none' }}>
              <Text style={field} onLayout={event => setFull(event.nativeEvent.layout.height)}>{written ? text.replace(/\n$/, '\n ') : ' '}</Text>
            </View>
            <TextInput
              ref={input}
              aria-label={placeholder}
              multiline
              value={text}
              onChangeText={change}
              placeholder={placeholder}
              placeholderTextColor={theme.text.defaultMain}
              cursorColor={theme.icon.primaryDefault}
              selectionColor={theme.icon.primaryDefault}
              scrollEnabled={scrolls}
              textAlignVertical="top"
              onScroll={event => { const e = event.nativeEvent as { contentOffset?: { y: number } }, box = event.target as unknown as { scrollTop?: number }; setTop(e.contentOffset?.y ?? box?.scrollTop ?? 0) }}
              onKeyPress={event => {
                /* With a real keyboard, Enter sends and Shift with Enter starts a line. On a phone, Enter always starts a line. */
                const key = event.nativeEvent as { key: string; shiftKey?: boolean; isComposing?: boolean }
                if (Platform.OS !== 'web' || key.key !== 'Enter' || key.shiftKey || key.isComposing || !matchMedia('(pointer: fine)').matches) return
                event.preventDefault()
                if (ready) send()
              }}
              style={[written ? field : { ...type.paragraphSm, padding: 0 }, { width: '100%', height: shown, paddingRight: 6, color: theme.text.defaultMainText, ...(Platform.OS === 'web' ? { outlineStyle: 'none', overflow: scrolls ? 'auto' : 'hidden', overflowWrap: 'anywhere', caretColor: theme.icon.primaryDefault } as object : null) }]}
            />
            {scrolls && <View aria-hidden style={{ position: 'absolute', right: 0, bottom: 4 + (most - most * most / full) * (1 - Math.min(1, top / (full - most))), width: 1.5, height: most * most / full, borderRadius: 1, backgroundColor: theme.icon.defaultSecondary, pointerEvents: 'none' }} />}
          </View>
          <View style={{ flexDirection: 'row', gap: space[400], paddingBottom: 8, paddingLeft: written ? 0 : space[250] }}>
            {tool('paper-clip-outline', 'Attach', 18)}
            {!written && tool('camera-outline', 'Camera', 18)}
          </View>
        </Animated.View>
      </View>
      <Pressable role="button" aria-label={ready ? 'Send' : 'Record a voice message'} onPress={send} hitSlop={4} style={({ pressed }) => ({ width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.surface.primaryDefault, transform: [{ scale: pressed ? 0.92 : 1 }] })}>
        <Animated.View style={{ transform: [{ scale: button }] }}><Icon name={ready ? 'paper-plane-filled' : 'microphone-filled'} size={24} color={theme.icon.onColorDisplay} /></Animated.View>
      </Pressable>
    </View>
  )
}
```
