# VoiceRecorder

Record, pause, listen, go on, send. The bars follow the voice.

- Level: molecules
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4147-31754 ("Text inputs, Voice", 44 variants)
- Source: https://whatsapp-babel.vercel.app/native/VoiceRecorder.tsx
- Needs: Icon, motion, ReplyPreview, Text, theme, tokens

## Use it

MessageInput opens it for you when the microphone is pressed.

## Avoid

Do not send when recording stops. People want to listen first.

## Why it is like this

29 of 33 people prefer sending a voice message in some situations.

## Example

```tsx
<VoiceRecorder onSend={seconds => sendVoice(seconds)} onCancel={close} />
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| reply | `ReplyTo` |  | The message being answered. |
| onCancelReply | `() => void` |  |  |
| onCancel (required) | `() => void` |  | The bin was pressed. |
| onSend (required) | `(seconds: number) => void` |  | You get the length in seconds. |

## Tokens

- `theme.icon.errorDefault` is Mapped / Icon/Error/Default in Figma
- `theme.surface.otherInputReplyBorders` is Mapped / Surface/Other-input-reply-borders in Figma
- `theme.border.defaultMain` is Mapped / Borders/Default/Main in Figma
- `theme.text.defaultOtherMainSecondary` is Mapped / Text/Default/other-main-Secondary in Figma
- `theme.icon.defaultMain` is Mapped / Icon/Default/Main in Figma
- `theme.icon.defaultClose` is Mapped / Icon/Default/close in Figma
- `theme.icon.defaultOtherMainSecondary` is Mapped / Icon/Default/other-main-Secondary in Figma
- `theme.icon.primaryDefault` is Mapped / Icon/Primary/Default in Figma
- `theme.surface.primaryDefault` is Mapped / Surface/Primary/Defult in Figma
- `theme.icon.onColorDisplay` is Mapped / Icon/On-Color/Display in Figma
- `type.paragraphSm` is Font/Paragraph/Paragraph/Sm in Figma
- `radius.1200` is Alias / Border-Radius / 1200 in Figma

## Source

```tsx
import { useEffect, useRef, useState } from 'react'
import { Animated, Pressable, View } from 'react-native'
import Svg, { Path, Rect } from 'react-native-svg'
import { Icon } from './Icon'
import { duration, easing, useReducedMotion } from './motion'
import { ReplyPreview, type ReplyTo } from './ReplyPreview'
import { Text } from './Text'
import { useTheme } from './theme'
import { borderWidth, radius, space } from './tokens'

export type VoiceRecorderProps = {
  /** The message being answered. */
  reply?: ReplyTo
  onCancelReply?: () => void
  /** The bin was pressed. */
  onCancel: () => void
  /** You get the length in seconds. */
  onSend: (seconds: number) => void
}

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`
const bars = 56, tick = 100

/** Records, pauses, plays back what you have, then sends. The sound here is a stand-in: connect your own recorder and pass its levels. */
export function VoiceRecorder({ reply, onCancelReply, onCancel, onSend }: VoiceRecorderProps) {
  const theme = useTheme()
  const reduced = useReducedMotion()
  const [state, setState] = useState<'recording' | 'paused' | 'playing'>('recording')
  const [levels, setLevels] = useState<number[]>([])
  const [at, setAt] = useState(0)
  const [once, setOnce] = useState(false)
  const seconds = levels.length * tick / 1000
  useEffect(() => {
    if (state !== 'recording') return
    /* Speech comes in phrases: loud, soft, a short breath. */
    const timer = setInterval(() => setLevels(list => {
      const t = list.length, phrase = Math.max(0, Math.sin(t / 7) + 0.55)
      return [...list, 2 + Math.round(18 * Math.min(1, phrase * (0.35 + Math.random() * 0.6)))]
    }), tick)
    return () => clearInterval(timer)
  }, [state])
  useEffect(() => {
    if (state !== 'playing') return
    const timer = setInterval(() => setAt(value => value + tick / 1000), tick)
    return () => clearInterval(timer)
  }, [state])
  useEffect(() => { if (state === 'playing' && at >= seconds) { setState('paused'); setAt(0) } }, [at, seconds, state])

  const open = useRef(new Animated.Value(0)).current
  useEffect(() => { Animated.timing(open, { toValue: 1, duration: reduced ? 0 : duration.base, easing: easing.out, useNativeDriver: false }).start() }, [open, reduced])

  const live = state === 'recording'
  /* While recording the newest sound enters on the right. Paused, the whole recording fits the same space. */
  const wave = live ? levels.slice(-bars) : Array.from({ length: Math.min(bars, levels.length) }, (_, i, all = Math.min(bars, levels.length)) => levels[Math.floor(i * levels.length / all)])
  const progress = seconds ? at / seconds : 0
  const red = theme.icon.errorDefault
  return (
    <Animated.View role="group" aria-label="Voice recorder" style={{ width: '100%', borderRadius: radius[1200], overflow: 'hidden', backgroundColor: theme.surface.otherInputReplyBorders, borderTopWidth: borderWidth[50], borderColor: theme.border.defaultMain, opacity: open, transform: [{ translateY: open.interpolate({ inputRange: [0, 1], outputRange: [24, 0] }) }] }}>
      {reply && <ReplyPreview reply={reply} onClose={onCancelReply} />}
      <View style={{ gap: space[350], padding: space[300] }}>
        <View style={{ height: 24, flexDirection: 'row', alignItems: 'center', gap: space[250], paddingHorizontal: space[100] }}>
          {live
            ? <Text variant="paragraphSm" color={theme.text.defaultOtherMainSecondary} style={{ minWidth: 28 }}>{clock(seconds)}</Text>
            : (
              <Pressable role="button" aria-label={state === 'playing' ? 'Pause' : 'Play what you recorded'} onPress={() => setState(state === 'playing' ? 'paused' : 'playing')} hitSlop={12}>
                {state === 'playing'
                  ? <Pause size={18} color={theme.icon.defaultMain} />
                  : <Svg width={24} height={24} viewBox="0 0 24 24"><Path d="M5.5 4.2C5.5 3.42 6.34 2.94 7.01 3.33L20.5 11.13C21.17 11.52 21.17 12.48 20.5 12.87L7.01 20.67C6.34 21.06 5.5 20.58 5.5 19.8Z" fill={theme.icon.defaultMain} /></Svg>}
              </Pressable>
            )}
          <View aria-hidden style={{ flex: 1, height: 22, flexDirection: 'row', alignItems: 'center', justifyContent: live ? 'flex-end' : 'flex-start', gap: 2, overflow: 'hidden' }}>
            {wave.map((level, i) => <View key={live ? levels.length - wave.length + i : i} style={{ width: 2, height: level, borderRadius: 1, backgroundColor: live || (state === 'playing' && i / wave.length > progress) ? theme.icon.defaultClose : theme.icon.defaultOtherMainSecondary }} />)}
            {!live && <View style={{ position: 'absolute', left: `${progress * (wave.length / bars) * 96}%`, top: 6, width: 10, height: 10, borderRadius: 5, backgroundColor: theme.icon.primaryDefault }} />}
          </View>
          {!live && <Text variant="paragraphSm" color={theme.text.defaultOtherMainSecondary}>{clock(state === 'playing' ? at : seconds)}</Text>}
          <Pressable role="button" aria-label="Play once" aria-pressed={once} onPress={() => setOnce(value => !value)} hitSlop={10}><Icon name="view-once-outline" size={24} color={once ? theme.icon.primaryDefault : theme.icon.defaultMain} /></Pressable>
        </View>
        <View style={{ height: 40, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Pressable role="button" aria-label="Delete the recording" onPress={onCancel} hitSlop={14} style={{ width: 40, paddingLeft: space[100] }}><Icon name="bin-outline" size={18} color={theme.icon.defaultMain} /></Pressable>
          <Pressable role="button" aria-label={live ? 'Pause the recording' : 'Continue recording'} onPress={() => { setAt(0); setState(live ? 'paused' : 'recording') }} hitSlop={10} style={{ width: 28, height: 28, alignItems: 'center', justifyContent: 'center' }}>
            {live ? <Pause size={18} color={red} /> : <Icon name="microphone-outline" size={28} color={red} />}
          </Pressable>
          <Pressable role="button" aria-label={live ? 'Finish recording' : 'Send the voice message'} onPress={() => live ? setState('paused') : onSend(Math.max(1, Math.round(seconds)))} hitSlop={4} style={({ pressed }) => ({ width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.surface.primaryDefault, transform: [{ scale: pressed ? 0.92 : 1 }] })}>
            <Icon name={live ? 'microphone-filled' : 'paper-plane-filled'} size={24} color={theme.icon.onColorDisplay} />
          </Pressable>
        </View>
      </View>
    </Animated.View>
  )
}

/** Two outlined bars, as in Figma. */
function Pause({ size, color }: { size: number; color: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 18 18" fill="none">
      <Rect x={2.75} y={1.75} width={4.5} height={14.5} rx={1.6} stroke={color} strokeWidth={1.5} />
      <Rect x={10.75} y={1.75} width={4.5} height={14.5} rx={1.6} stroke={color} strokeWidth={1.5} />
    </Svg>
  )
}
```
