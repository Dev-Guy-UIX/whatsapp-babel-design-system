# CountBadge

How many messages wait for you, and whether one of them names you.

- Level: atoms
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4004-31510 ("number of messages", 1 variant)
- Source: https://whatsapp-babel.vercel.app/native/CountBadge.tsx
- Needs: Icon, Text, theme, tokens

## Use it

At the end of a chat row.

## Avoid

Do not show zero. No badge already says it.

## Example

```tsx
<CountBadge count={14} mentioned />
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| count (required) | `number` |  |  |
| mentioned | `boolean` |  | Someone wrote your name in the group. |
| opens | `boolean` |  | A community: the press opens its groups. |

## Tokens

- `theme.icon.primaryDefault` is Mapped / Icon/Primary/Default in Figma
- `theme.surface.primaryDefault` is Mapped / Surface/Primary/Defult in Figma
- `theme.text.onColorDisplay` is Mapped / Text/On-Color/Display in Figma
- `theme.icon.onColorDisplay` is Mapped / Icon/On-Color/Display in Figma
- `type.paragraph2Xs` is Font/Paragraph/Paragraph/2Xs in Figma
- `radius.round` is Alias / Border-Radius / Round in Figma

## Source

```tsx
import { View } from 'react-native'
import { Icon } from './Icon'
import { Text } from './Text'
import { useTheme } from './theme'
import { radius, space } from './tokens'

export type CountBadgeProps = {
  count: number
  /** Someone wrote your name in the group. */
  mentioned?: boolean
  /** A community: the press opens its groups. */
  opens?: boolean
}

export function CountBadge({ count, mentioned, opens }: CountBadgeProps) {
  const theme = useTheme()
  const shown = count > 999 ? '999+' : String(count)
  return (
    <View aria-label={`${count} unread${mentioned ? ', you were mentioned' : ''}`} style={{ flexDirection: 'row', alignItems: 'center', gap: space[50] }}>
      {mentioned && <Icon name="ads-sign-outline" size={16} color={theme.icon.primaryDefault} />}
      <View style={{ minWidth: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: space[50], paddingVertical: space[50], paddingHorizontal: space[62] * 2, borderRadius: radius.round, backgroundColor: theme.surface.primaryDefault }}>
        <Text variant="paragraph2Xs" color={theme.text.onColorDisplay}>{shown}</Text>
        {opens && <Icon name="chevron-right-outline" size={8} color={theme.icon.onColorDisplay} />}
      </View>
    </View>
  )
}
```
