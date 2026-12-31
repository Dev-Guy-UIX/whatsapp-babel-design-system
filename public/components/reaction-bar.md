# ReactionBar

Seven feelings, one press away. The faces arrive one after the other, like a small wave.

- Level: molecules
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4221-75483 ("Reactions", 1 variant)
- Source: https://babel.ulrich-uix.dev/native/Reactions.tsx
- Needs: Icon, motion, Text, theme, tokens

## Use it

Above a message after a long press. The plus opens more faces.

## Avoid

Do not keep it open once something is chosen.

## Example

```tsx
<ReactionBar selected={mine} onSelect={react} onMore={openEmoji} />
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| selected | `string` |  |  |
| onSelect | `(emoji: string) => void` |  |  |
| onMore | `() => void` |  | Without it, the plus opens more faces under the bar. |
| up | `boolean` |  | Opens the other faces over the bar, for a message low on the screen. |

## Tokens

- `theme.surface.otherInputReplyBorders` is Mapped / Surface/Other-input-reply-borders in Figma
- `theme.surface.messageBubbleFriendBg` is Mapped / Surface/Message-Bubble-fried-bg in Figma
- `theme.text.defaultOtherMainSecondary` is Mapped / Text/Default/other-main-Secondary in Figma
- `theme.surface.moreReaction` is Mapped / Surface/More reaction in Figma
- `theme.icon.defaultMoreReaction` is Mapped / Icon/Default/More-reaction in Figma
- `type.paragraphSm` is Font/Paragraph/Paragraph/Sm in Figma
- `type.paragraph2x` is Font/Paragraph/Paragraph/2X in Figma
- `shadow.poll` is Shadow/Pool in Figma
- `shadow.bubble` is Shadow/Bubble chat bubble in Figma
- `radius.round` is Alias / Border-Radius / Round in Figma
- `radius.1100` is Alias / Border-Radius / 1100 in Figma

## Source

```tsx
import { useEffect, useRef, useState } from 'react'
import { Animated, Pressable, View } from 'react-native'
import { Icon } from './Icon'
import { easing, useNativeDriver, useReducedMotion } from './motion'
import { Text } from './Text'
import { useTheme } from './theme'
import { borderWidth, radius, shadow, space } from './tokens'

export type ReactionPillProps = {
  emoji: string
  count?: number
  /** It was just added, so it pops into place. */
  fresh?: boolean
}

export function ReactionPill({ emoji, count = 1, fresh }: ReactionPillProps) {
  const theme = useTheme()
  const reduced = useReducedMotion()
  const scale = useRef(new Animated.Value(1)).current
  useEffect(() => {
    if (!fresh || reduced) return
    scale.setValue(0.3)
    Animated.spring(scale, { toValue: 1, speed: 20, bounciness: 14, useNativeDriver }).start()
  }, [emoji, fresh, reduced, scale])
  return (
    <Animated.View aria-label={`${count} reacted ${emoji}`} style={{ height: 24.5, flexDirection: 'row', alignItems: 'center', gap: space[75], paddingHorizontal: space[150] - 1, borderRadius: 13, borderWidth: borderWidth[100], borderColor: theme.surface.otherInputReplyBorders, backgroundColor: theme.surface.messageBubbleFriendBg, boxShadow: shadow.poll, transform: [{ scale }] }}>
      <Text variant="paragraphSm">{emoji}</Text>
      {count > 1 && <Text variant="paragraphSm" color={theme.text.defaultOtherMainSecondary}>{count}</Text>}
    </Animated.View>
  )
}

const quick = ['👍🏽', '❤️', '😂', '😯', '😢', '🙏', '🥂']
const others = ['🔥', '👏🏽', '🎉', '💯', '😍', '😭', '🤣', '😅', '🥹', '🤔', '😡', '😱', '🤝🏽', '💪🏽', '✅', '👀', '✨', '💔', '🫶🏽', '😴', '🙌🏽', '👌🏽', '⚽', '🎂']
/* Measured on the prototype: the bar opens in 170 ms while the faces swell one after the other, then everything rests at half a second. */
const open = 170, gap = 42, swell = 130, settle = 210

export type ReactionBarProps = {
  selected?: string
  onSelect?: (emoji: string) => void
  /** Without it, the plus opens more faces under the bar. */
  onMore?: () => void
  /** Opens the other faces over the bar, for a message low on the screen. */
  up?: boolean
}

/** Opens over a message on a long press. The bar unrolls and the faces swell one after the other, like a wave. */
export function ReactionBar({ selected, onSelect, onMore, up }: ReactionBarProps) {
  const theme = useTheme()
  const reduced = useReducedMotion()
  const [unrolled, setUnrolled] = useState(false)
  const [more, setMore] = useState(false)
  const width = useRef(new Animated.Value(0)).current
  const waves = useRef([...quick, '+'].map(() => new Animated.Value(0))).current
  useEffect(() => {
    if (reduced) { width.setValue(1); waves.forEach(wave => wave.setValue(2)); setUnrolled(true); return }
    const enter = Animated.parallel([
      Animated.timing(width, { toValue: 1, duration: open, easing: easing.out, useNativeDriver: false }),
      ...waves.map((wave, i) => Animated.sequence([
        Animated.delay(60 + i * gap),
        Animated.timing(wave, { toValue: 1, duration: swell, easing: easing.out, useNativeDriver }),
        Animated.timing(wave, { toValue: 2, duration: settle, easing: easing.inOut, useNativeDriver })
      ]))
    ])
    enter.start()
    /* Until the bar is open it hides what is outside. After that the faces may grow over its edge. */
    const timer = setTimeout(() => setUnrolled(true), open)
    return () => { enter.stop(); clearTimeout(timer) }
  }, [reduced, width, waves])
  const wave = (i: number) => ({ opacity: waves[i].interpolate({ inputRange: [0, 0.6, 2], outputRange: [0, 1, 1] }), transform: [{ scale: waves[i].interpolate({ inputRange: [0, 1, 2], outputRange: [0.4, i === quick.length ? 1.2 : 1.45, 1] }) }] })
  const face = selected ?? quick[0]
  const panel = { backgroundColor: theme.surface.messageBubbleFriendBg, boxShadow: shadow.bubble }
  return (
    <View style={{ alignSelf: 'flex-start', gap: space[150] }}>
      <Animated.View role="toolbar" aria-label="React to the message" style={{ height: 48, width: width.interpolate({ inputRange: [0, 1], outputRange: [48, 292] }), opacity: width.interpolate({ inputRange: [0, 0.6, 1], outputRange: [0, 1, 1] }), overflow: unrolled ? 'visible' : 'hidden', borderRadius: radius.round, ...panel }}>
        <View style={{ width: 292, height: 48, flexDirection: 'row', alignItems: 'center', paddingLeft: space[100], paddingRight: space[200] }}>
          {quick.map((emoji, i) => (
            <Pressable key={emoji} role="button" aria-label={emoji} aria-pressed={selected === emoji} onPress={() => onSelect?.(emoji)} hitSlop={{ top: 4, bottom: 4 }} style={({ pressed }) => ({ width: 40, height: 40, marginRight: -4, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: face === emoji ? theme.surface.moreReaction : 'transparent', transform: [{ scale: pressed ? 1.25 : 1 }] })}>
              <Animated.View style={wave(i)}><Text variant="paragraph2x">{emoji}</Text></Animated.View>
            </Pressable>
          ))}
          <Pressable role="button" aria-label="More reactions" aria-expanded={more} onPress={onMore ?? (() => setMore(value => !value))} hitSlop={8} style={{ marginLeft: space[50] }}>
            <Animated.View style={[{ width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.surface.moreReaction }, wave(quick.length)]}>
              <Icon name="plus-outline" size={18} color={theme.icon.defaultMoreReaction} />
            </Animated.View>
          </Pressable>
        </View>
      </Animated.View>
      {more && (
        <View style={{ width: 292, flexDirection: 'row', flexWrap: 'wrap', padding: space[200], borderRadius: radius[1100], ...(up && { position: 'absolute', bottom: 48 + space[150], left: 0 }), ...panel }}>
          {others.map(emoji => <Pressable key={emoji} role="button" aria-label={emoji} onPress={() => onSelect?.(emoji)} style={{ width: 34.5, height: 40, alignItems: 'center', justifyContent: 'center' }}><Text variant="paragraph2x">{emoji}</Text></Pressable>)}
        </View>
      )}
    </View>
  )
}
```
