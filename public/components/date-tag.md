# DateTag

Marks the start of a day in a chat.

- Level: atoms
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4221-55585 ("Date", 1 variant)
- Source: https://whatsapp-babel.vercel.app/native/DateTag.tsx
- Needs: Text, theme, tokens

## Use it

Before the first message of the day.

## Avoid

Do not use it for system messages. That is a Notice.

## Example

```tsx
<DateTag>September 28, 2026</DateTag>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| children (required) | `string` |  |  |

## Tokens

- `theme.surface.outsideBg` is Mapped / Surface/Outside-bg in Figma
- `theme.text.defaultOtherMainSecondary` is Mapped / Text/Default/other-main-Secondary in Figma
- `type.paragraph2Xs` is Font/Paragraph/Paragraph/2Xs in Figma
- `shadow.bubble` is Shadow/Bubble chat bubble in Figma
- `radius.600` is Alias / Border-Radius / 600 in Figma

## Source

```tsx
import { View } from 'react-native'
import { Text } from './Text'
import { useTheme } from './theme'
import { radius, shadow, space } from './tokens'

export function DateTag({ children }: { children: string }) {
  const theme = useTheme()
  return (
    <View style={{ alignSelf: 'center', paddingVertical: space[150], paddingHorizontal: space[200], borderRadius: radius[600], backgroundColor: theme.surface.outsideBg, boxShadow: shadow.bubble }}>
      <Text variant="paragraph2Xs" color={theme.text.defaultOtherMainSecondary}>{children}</Text>
    </View>
  )
}
```
