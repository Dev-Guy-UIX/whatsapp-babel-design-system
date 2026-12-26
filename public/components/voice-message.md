# VoiceMessage

A real voice, the words that were heard, and what they mean.

- Level: molecules
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4303-113482 ("Message-bubble, Voice-note-Read", 90 variants)
- Source: https://whatsapp-babel.vercel.app/native/VoiceMessage.tsx
- Needs: Avatar, Bubble, Icon, LanguageBadge, MessageStatus, motion, Skeleton, SoundWave, Text, theme, tokens

## Use it

Always keep the recording playable, even when the words fail.

## Avoid

Do not replace the voice with a synthetic one.

## Why it is like this

21 of 33 people had trouble with audio in another language, but 5 of the first 7 called an AI voice weird. So the recording stays, and the text sits under it, what was heard first.

## Example

```tsx
<Bubble>
  <VoiceMessage
    name="Amina"
    length={12}
    time="09:41"
    language="French"
    transcript="On se voit dimanche ?"
    translation="Shall we meet on Sunday?"
  />
</Bubble>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| name (required) | `string` |  |  |
| source | `ImageSourcePropType` |  |  |
| length (required) | `number` |  | In seconds. |
| time (required) | `string` |  |  |
| status | `Status` |  |  |
| state | `'none' \| 'loading' \| 'ready' \| 'failed'` | `'ready'` | none: Babel is off. |
| language | `string` | `'French'` |  |
| transcript | `string` | `''` |  |
| translation | `string` | `''` |  |
| lowConfidence | `boolean` |  |  |
| onRetry | `() => void` |  |  |

## Tokens

- `theme.text.defaultOtherMainSecondary` is Mapped / Text/Default/other-main-Secondary in Figma
- `theme.icon.primaryDefault` is Mapped / Icon/Primary/Default in Figma
- `theme.text.primaryDefault` is Mapped / Text/Primary/Default in Figma
- `type.paragraph2Xs` is Font/Paragraph/Paragraph/2Xs in Figma
- `type.textXsSemiBold` is Font/Text/Text Xs/Semi-Bold in Figma
- `type.paragraphU2Xs` is Font/Paragraph/Paragraph-U/2Xs in Figma

## Source

```tsx
import { useEffect, useRef, useState } from 'react'
import { Animated, Pressable, View, type ImageSourcePropType } from 'react-native'
import { Avatar } from './Avatar'
import { useFrom } from './Bubble'
import { Icon } from './Icon'
import { LanguageBadge } from './LanguageBadge'
import { MessageStatus, type Status } from './MessageStatus'
import { duration, easing, useNativeDriver, useReducedMotion } from './motion'
import { Skeleton } from './Skeleton'
import { SoundWave } from './SoundWave'
import { Text } from './Text'
import { useTheme } from './theme'
import { space } from './tokens'

export type VoiceMessageProps = {
  name: string
  source?: ImageSourcePropType
  /** In seconds. */
  length: number
  time: string
  status?: Status
  /** none: Babel is off. */
  state?: 'none' | 'loading' | 'ready' | 'failed'
  language?: string
  transcript?: string
  translation?: string
  lowConfidence?: boolean
  onRetry?: () => void
}

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`

/** The recording stays the real voice. What was heard comes first, then what it means. */
export function VoiceMessage({ name, source, length, time, status, state = 'ready', language = 'French', transcript = '', translation = '', lowConfidence, onRetry }: VoiceMessageProps) {
  const theme = useTheme()
  const from = useFrom()
  const reduced = useReducedMotion()
  const [playing, setPlaying] = useState(false)
  const [at, setAt] = useState(0)
  const [showingOriginal, setShowingOriginal] = useState(true)
  const [useful, setUseful] = useState<boolean>()
  const fade = useRef(new Animated.Value(1)).current

  /* Stands in for your audio player: replace it with the position your player reports. */
  useEffect(() => {
    if (!playing) return
    const timer = setInterval(() => setAt(value => Math.min(length, value + 0.1)), 100)
    return () => clearInterval(timer)
  }, [playing, length])
  useEffect(() => { if (playing && at >= length) { setPlaying(false); setAt(0) } }, [at, length, playing])

  const swap = () => {
    setShowingOriginal(value => !value)
    if (reduced) return
    fade.setValue(0)
    Animated.timing(fade, { toValue: 1, duration: duration.slow, easing: easing.out, useNativeDriver }).start()
  }
  const quiet = theme.text.defaultOtherMainSecondary
  return (
    <View style={{ width: 257, maxWidth: '100%' }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: space[250], paddingTop: space[200], paddingHorizontal: space[250] }}>
        <Pressable role="button" aria-label={playing ? 'Pause' : 'Play'} onPress={() => setPlaying(value => !value)} hitSlop={12}>
          {playing
            ? <Icon name="play-outline" size={22} color={theme.icon.primaryDefault} />
            : <Icon name="chevron-triangle-right-filled" size={24} color={theme.icon.primaryDefault} />}
        </Pressable>
        <View style={{ flex: 1, gap: space[100] }}>
          <SoundWave progress={at / length} heard={at > 0 || status === 'read'} />
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text variant="paragraph2Xs" color={quiet}>{clock(at || length)}</Text>
            <View style={{ flexDirection: 'row', gap: space[50] }}>
              <Text variant="paragraph2Xs" color={quiet}>{time}</Text>
              {status && <MessageStatus status={status} size={14} />}
            </View>
          </View>
        </View>
        <Avatar name={name} source={source} size={40} badge="microphone-filled" />
      </View>
      {state !== 'none' && (
        <View style={{ gap: space[100], paddingTop: space[150], paddingHorizontal: space[250], paddingBottom: space[50] }}>
          <View style={{ minHeight: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Text variant="paragraph2Xs" color={theme.text.primaryDefault}>{state === 'loading' ? 'Listening…' : showingOriginal ? 'AI transcription' : 'AI translation'}</Text>
            {state === 'ready' && <LanguageBadge language={language} showingOriginal={showingOriginal} lowConfidence={lowConfidence} onPress={swap} />}
          </View>
          {state === 'loading' && <Skeleton from={from} width={220} />}
          {state === 'failed' && (
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space[100] }}>
              <Text color={quiet}>The words could not be read. The recording still plays.</Text>
              {onRetry && <Pressable role="button" onPress={onRetry} hitSlop={12}><Text variant="textXsSemiBold" color={theme.text.primaryDefault}>Try again</Text></Pressable>}
            </View>
          )}
          {state === 'ready' && (
            <>
              <Animated.View style={{ opacity: fade }}><Text color={quiet}>“{showingOriginal ? transcript : translation}”</Text></Animated.View>
              {useful === undefined
                ? <Text variant="paragraph2Xs" color={quiet}>
                    Was this transcript <Text variant="paragraphU2Xs" role="button" color={theme.text.primaryDefault} onPress={() => setUseful(true)}>useful</Text> or <Text variant="paragraphU2Xs" role="button" color={theme.text.primaryDefault} onPress={() => setUseful(false)}>not useful</Text>?
                  </Text>
                : <Text variant="paragraph2Xs" color={quiet}>Thank you. This helps the next one.</Text>}
            </>
          )}
        </View>
      )}
    </View>
  )
}
```
