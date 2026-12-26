# Chip

Filters a list in place.

- Level: atoms
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4004-30472 ("tag", 3 variants)
- Source: https://whatsapp-babel.vercel.app/native/Chip.tsx
- Needs: Text, theme, tokens

## Use it

In one line under the search bar, with the first one selected.

## Avoid

Do not use it to open another screen.

## Example

```tsx
<Chip label="Unread" selected={filter === 'unread'} onPress={() => setFilter('unread')} />
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| label (required) | `string` |  |  |
| selected | `boolean` | `false` |  |
| onPress | `() => void` |  |  |

## Tokens

- `theme.surface.primaryDefaultOutsideTag` is Mapped / Surface/Primary/Default-outside-tag in Figma
- `theme.border.primaryDefaultTagBorder` is Mapped / Borders/Primary/Default-tag-border in Figma
- `theme.border.defaultOtherMain` is Mapped / Borders/Default/other-main in Figma
- `theme.text.primaryMain` is Mapped / Text/Primary/main in Figma
- `theme.text.defaultOtherMainSecondary` is Mapped / Text/Default/other-main-Secondary in Figma
- `type.paragraph2Xs` is Font/Paragraph/Paragraph/2Xs in Figma
- `radius.round` is Alias / Border-Radius / Round in Figma

## Source

```tsx
import { Pressable } from 'react-native'
import { Text } from './Text'
import { useTheme } from './theme'
import { borderWidth, radius, space } from './tokens'

export type ChipProps = { label: string; selected?: boolean; onPress?: () => void }

export function Chip({ label, selected = false, onPress }: ChipProps) {
  const theme = useTheme()
  return (
    <Pressable
      role="button"
      aria-pressed={selected}
      onPress={onPress}
      hitSlop={{ top: 14, bottom: 14 }}
      android_ripple={{ color: theme.surface.primaryDefaultOutsideTag }}
      style={{
        paddingVertical: space[100],
        paddingHorizontal: space[250],
        borderRadius: radius.round,
        borderWidth: borderWidth[50],
        borderColor: selected ? theme.border.primaryDefaultTagBorder : theme.border.defaultOtherMain,
        backgroundColor: selected ? theme.surface.primaryDefaultOutsideTag : 'transparent'
      }}
    >
      <Text variant="paragraph2Xs" color={selected ? theme.text.primaryMain : theme.text.defaultOtherMainSecondary}>{label}</Text>
    </Pressable>
  )
}
```
