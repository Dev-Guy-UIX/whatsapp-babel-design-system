# TranslatedText

A message in your language, with the original one tap away.

- Level: molecules
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4370-227851 ("Message-bubble, Low T confidence", 64 variants)
- Source: https://babel.ulrich-uix.dev/native/TranslatedText.tsx
- Needs: Bubble, MessageStatus, motion, Skeleton, tokens

## Use it

For any text message Babel translated.

## Avoid

Do not show both languages at once in a busy chat.

## Why it is like this

Once the question became trust, the original had to stay close. It is never more than one tap away, and an unsure translation says so.

## Example

```tsx
<Bubble>
  <TranslatedText
    original="Como posso ajudar?"
    translation="How can I help?"
    language="Portuguese"
    time="10:14"
  />
</Bubble>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| original (required) | `string` |  |  |
| translation (required) | `string` |  |  |
| language (required) | `string` |  | The language of the original. |
| time (required) | `string` |  |  |
| status | `Status` |  |  |
| loading | `boolean` |  |  |
| showOriginal | `boolean` | `false` | Opened from outside, such as from the menu of a long press. |
| lowConfidence | `boolean` |  |  |
| reason | `string` |  | What to check when Babel is unsure, such as Two meanings. |

## Tokens

None of its own.

## Source

```tsx
import { useEffect, useRef, useState } from 'react'
import { Animated, View } from 'react-native'
import { BubbleFooter, BubbleText, useFrom } from './Bubble'
import type { Status } from './MessageStatus'
import { duration, easing, ownLayer, useNativeDriver, useReducedMotion } from './motion'
import { Skeleton } from './Skeleton'
import { space } from './tokens'

export type TranslatedTextProps = {
  original: string
  translation: string
  /** The language of the original. */
  language: string
  time: string
  status?: Status
  loading?: boolean
  /** Opened from outside, such as from the menu of a long press. */
  showOriginal?: boolean
  lowConfidence?: boolean
  /** What to check when Babel is unsure, such as Two meanings. */
  reason?: string
}

/** The translation comes first. The original is always one tap away. */
export function TranslatedText({ original, translation, language, time, status, loading, showOriginal = false, lowConfidence, reason }: TranslatedTextProps) {
  const from = useFrom()
  const reduced = useReducedMotion()
  const [showingOriginal, setShowingOriginal] = useState(showOriginal)
  useEffect(() => { setShowingOriginal(showOriginal) }, [showOriginal])
  const fade = useRef(new Animated.Value(1)).current
  const first = useRef(true)
  const [moving, setMoving] = useState(false)
  useEffect(() => {
    if (first.current) { first.current = false; return }
    if (reduced) return
    fade.setValue(0); setMoving(true)
    /* One frame later: in development React mounts new parts twice, and that would stop the fade while the words are still invisible. */
    const frame = requestAnimationFrame(() => Animated.timing(fade, { toValue: 1, duration: duration.slow, easing: easing.out, useNativeDriver }).start(({ finished }) => { if (finished) setMoving(false) }))
    return () => { cancelAnimationFrame(frame); fade.setValue(1) }
  }, [showingOriginal, loading, reduced, fade])
  return (
    <>
      {loading
        ? <View style={{ paddingTop: space[100], paddingHorizontal: space[200] }}><Skeleton lines={3} from={from} width={126} /></View>
        : <Animated.View style={[{ opacity: fade }, moving && ownLayer]}><BubbleText>{showingOriginal ? original : translation}</BubbleText></Animated.View>}
      <BubbleFooter time={time} status={status} translation={{ language, loading, showingOriginal, lowConfidence, reason, onPress: () => setShowingOriginal(value => !value) }} />
    </>
  )
}
```
