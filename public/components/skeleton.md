# Skeleton

Keeps the place of words that are on their way, so the chat does not jump.

- Level: atoms
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4303-105228 ("Lauding bar", 24 variants)
- Source: https://whatsapp-babel.vercel.app/native/Skeleton.tsx
- Needs: motion, theme, tokens

## Use it

As many lines as you expect to receive.

## Avoid

Do not hide the original message while the translation loads.

## Example

```tsx
<Skeleton lines={2} from="friend" />
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| lines | `1 \| 2 \| 3` | `2` |  |
| from | `'me' \| 'friend'` | `'friend'` |  |
| width | `number` | `180` |  |

## Tokens

- `theme.surface.loadingMe` is Mapped / Surface/Loading-me in Figma
- `theme.surface.loadingFriend` is Mapped / Surface/Loading-Friend in Figma
- `radius.300` is Alias / Border-Radius / 300 in Figma

## Source

```tsx
import { useEffect, useRef } from 'react'
import { Animated, View } from 'react-native'
import { useNativeDriver, useReducedMotion } from './motion'
import { useTheme } from './theme'
import { radius, space } from './tokens'

export type SkeletonProps = { lines?: 1 | 2 | 3; from?: 'me' | 'friend'; width?: number }

/** Holds the place of a transcript or a translation while it is on its way. */
export function Skeleton({ lines = 2, from = 'friend', width = 180 }: SkeletonProps) {
  const theme = useTheme()
  const reduced = useReducedMotion()
  const pulse = useRef(new Animated.Value(1)).current
  useEffect(() => {
    if (reduced) return
    const loop = Animated.loop(Animated.sequence([
      Animated.timing(pulse, { toValue: 0.45, duration: 700, useNativeDriver }),
      Animated.timing(pulse, { toValue: 1, duration: 700, useNativeDriver })
    ]))
    loop.start()
    return () => { loop.stop(); pulse.setValue(1) }
  }, [reduced, pulse])
  return (
    <View role="progressbar" aria-label="Loading" style={{ width, maxWidth: '100%', gap: space[100] }}>
      {Array.from({ length: lines }, (_, i) => (
        <Animated.View key={i} style={{ height: 12, width: i === lines - 1 && lines > 1 ? '60%' : '100%', borderRadius: radius[300], backgroundColor: from === 'me' ? theme.surface.loadingMe : theme.surface.loadingFriend, opacity: pulse }} />
      ))}
    </View>
  )
}
```
