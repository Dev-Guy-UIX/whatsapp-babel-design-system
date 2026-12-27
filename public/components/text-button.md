# TextButton

The quiet button in the theme color, used in dialogs and under message cards.

- Level: atoms
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4141-22829 ("Button", 1 variant)
- Source: https://whatsapp-babel.vercel.app/native/TextButton.tsx
- Needs: Icon, Text, theme, tokens

## Use it

Start with a verb: Respond, View votes, Try again.

## Avoid

Do not write OK when you can say what happens.

## Example

```tsx
<TextButton label="Try again" onPress={retry} />
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| label (required) | `string` |  |  |
| icon | `IconName` |  |  |
| onPress | `() => void` |  |  |
| disabled | `boolean` |  |  |

## Tokens

- `theme.text.disabledDefault` is Mapped / Text/Disabled/Default in Figma
- `theme.text.primaryDefault` is Mapped / Text/Primary/Default in Figma
- `theme.surface.primaryDefaultOutsideTag` is Mapped / Surface/Primary/Default-outside-tag in Figma
- `radius.600` is Alias / Border-Radius / 600 in Figma

## Source

```tsx
import { Pressable } from 'react-native'
import { Icon, type IconName } from './Icon'
import { Text } from './Text'
import { useTheme } from './theme'
import { radius, space } from './tokens'

export type TextButtonProps = { label: string; icon?: IconName; onPress?: () => void; disabled?: boolean }

export function TextButton({ label, icon, onPress, disabled }: TextButtonProps) {
  const theme = useTheme()
  const color = disabled ? theme.text.disabledDefault : theme.text.primaryDefault
  return (
    <Pressable
      role="button"
      onPress={onPress}
      disabled={disabled}
      hitSlop={6}
      android_ripple={{ color: theme.surface.primaryDefaultOutsideTag }}
      style={({ pressed }) => ({ minHeight: 36, flexDirection: 'row', gap: space[50], alignItems: 'center', justifyContent: 'center', paddingVertical: space[250], paddingHorizontal: space[400], borderRadius: radius[600], opacity: pressed ? 0.6 : 1 })}
    >
      <Text color={color}>{label}</Text>
      {icon && <Icon name={icon} size={12} color={color} />}
    </Pressable>
  )
}
```
