# Skeleton

Keeps the place of words that are on their way, so the chat does not jump.

- Level: atoms
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4303-105228 ("Lauding bar", 24 variants)
- Source: https://babel.ulrich-uix.dev/native/Skeleton.tsx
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
| last | ``${number}%`` | `lines` | How long the last bar is. |
| width | `number` | `180` |  |

## Tokens

- `theme.surface.loadingMe` is Mapped / Surface/Loading-me in Figma
- `theme.surface.loadingFriend` is Mapped / Surface/Loading-Friend in Figma
- `theme.surface.loadingFlash` is Mapped / Surface/Loading-Flash in Figma
- `radius.300` is Alias / Border-Radius / 300 in Figma

## Source

```tsx
import { useEffect, useRef } from 'react'
import { Animated, Easing, View } from 'react-native'
import Svg, { Path } from 'react-native-svg'
import { ownLayer, useNativeDriver, useReducedMotion } from './motion'
import { useTheme } from './theme'
import { radius, space } from './tokens'

export type SkeletonProps = {
  lines?: 1 | 2 | 3
  from?: 'me' | 'friend'
  /** How long the last bar is. */
  last?: `${number}%`
  width?: number
}

/** Holds the place of a transcript or a translation while it is on its way. A light passes over the bars, as in Figma. */
export function Skeleton({ lines = 2, from = 'friend', last = lines === 2 ? '52%' : '34%', width = 180 }: SkeletonProps) {
  const theme = useTheme()
  const reduced = useReducedMotion()
  const light = useRef(new Animated.Value(0)).current
  useEffect(() => {
    if (reduced) return
    const loop = Animated.loop(Animated.timing(light, { toValue: 1, duration: 1400, useNativeDriver }))
    loop.start()
    return () => { loop.stop(); light.setValue(0) }
  }, [reduced, light])
  return (
    <View role="progressbar" aria-label="Loading" style={[{ width, maxWidth: '100%', gap: space[150], paddingTop: space[100] }, !reduced && ownLayer]}>
      {Array.from({ length: lines }, (_, i) => (
        <View key={i} style={{ height: 12, width: i < lines - 1 || lines === 1 ? '100%' : last, borderRadius: radius[300], overflow: 'hidden', backgroundColor: from === 'me' ? theme.surface.loadingMe : theme.surface.loadingFriend }}>
          {!reduced && [60, 40, 20].map(size => (
            <Animated.View key={size} style={{ position: 'absolute', top: -10, height: 32, width: size, left: -30 - size / 2, opacity: 0.2, backgroundColor: theme.surface.loadingFlash, transform: [{ translateX: light.interpolate({ inputRange: [0, 1], outputRange: [0, width + 60] }) }, { rotate: '20deg' }] }} />
          ))}
        </View>
      ))}
    </View>
  )
}

export function Spinner({ color }: { color: string }) {
  const reduced = useReducedMotion()
  const turn = useRef(new Animated.Value(0)).current
  useEffect(() => {
    if (reduced) return
    const loop = Animated.loop(Animated.timing(turn, { toValue: 1, duration: 900, easing: Easing.linear, useNativeDriver }))
    loop.start()
    return () => loop.stop()
  }, [reduced, turn])
  return (
    <Animated.View aria-hidden style={[{ width: 10, height: 10, transform: [{ rotate: turn.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] }) }] }, !reduced && ownLayer]}>
      <Svg width={10} height={10} viewBox="0 0 10 10" fill="none"><Path d="M3.1 8.8A4.3 4.3 0 1 1 6.9 8.8" stroke={color} strokeWidth={1.4} /></Svg>
    </Animated.View>
  )
}
```
