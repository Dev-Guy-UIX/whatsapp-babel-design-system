# Toggle

On or off, right away. A check and a minus say which, so color is never alone.

- Level: atoms
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4007-38491 ("Toggle", 2 variants)
- Source: https://whatsapp-babel.vercel.app/native/Toggle.tsx
- Needs: Icon, motion, theme, tokens

## Use it

For one setting that takes effect at once.

## Avoid

Do not use it when the person still has to press Save.

## Why it is like this

Five people pressed and held every single message to translate it and found it tiring. One switch per chat replaced all of that.

## Example

```tsx
<Toggle label="Translate this chat" value={on} onValueChange={setOn} />
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| value (required) | `boolean` |  |  |
| onValueChange | `(value: boolean) => void` |  |  |
| label (required) | `string` |  | What the switch turns on. Read by screen readers. |
| disabled | `boolean` |  |  |

## Tokens

- `theme.surface.primaryDefault` is Mapped / Surface/Primary/Defult in Figma
- `theme.border.defaultToggle` is Mapped / Borders/Default/Toggle in Figma
- `theme.surface.messageBubbleFriendReplyBg` is Mapped / Surface/Message-Bubble-frend-Reply-bg in Figma
- `theme.icon.onColorDisplay` is Mapped / Icon/On-Color/Display in Figma
- `radius.round` is Alias / Border-Radius / Round in Figma

## Source

```tsx
import { useEffect, useRef } from 'react'
import { Animated, Pressable } from 'react-native'
import { Icon } from './Icon'
import { duration, easing, useNativeDriver, useReducedMotion } from './motion'
import { useTheme } from './theme'
import { borderWidth, radius } from './tokens'

export type ToggleProps = {
  value: boolean
  onValueChange?: (value: boolean) => void
  /** What the switch turns on. Read by screen readers. */
  label: string
  disabled?: boolean
}

export function Toggle({ value, onValueChange, label, disabled }: ToggleProps) {
  const theme = useTheme()
  const reduced = useReducedMotion()
  const slide = useRef(new Animated.Value(value ? 1 : 0)).current
  useEffect(() => {
    Animated.timing(slide, { toValue: value ? 1 : 0, duration: reduced ? 0 : duration.base, easing: easing.out, useNativeDriver }).start()
  }, [value, reduced, slide])
  const line = value ? theme.surface.primaryDefault : theme.border.defaultToggle
  return (
    <Pressable
      role="switch"
      aria-checked={value}
      aria-label={label}
      disabled={disabled}
      onPress={() => onValueChange?.(!value)}
      hitSlop={13}
      style={{ width: 38, height: 22, padding: 0.5, justifyContent: 'center', borderRadius: radius.round, borderWidth: borderWidth[150], borderColor: line, backgroundColor: value ? theme.surface.primaryDefault : theme.surface.messageBubbleFriendReplyBg, opacity: disabled ? 0.45 : 1 }}
    >
      <Animated.View style={{ width: 18, height: 18, borderRadius: 9, alignItems: 'center', justifyContent: 'center', backgroundColor: value ? theme.icon.onColorDisplay : line, transform: [{ translateX: slide.interpolate({ inputRange: [0, 1], outputRange: [0, 16] }) }, { scale: slide.interpolate({ inputRange: [0, 1], outputRange: [14 / 18, 1] }) }] }}>
        <Icon name={value ? 'check-outline' : 'minus-outline'} size={value ? 16 : 18} color={value ? theme.surface.primaryDefault : theme.surface.messageBubbleFriendReplyBg} />
      </Animated.View>
    </Pressable>
  )
}
```
