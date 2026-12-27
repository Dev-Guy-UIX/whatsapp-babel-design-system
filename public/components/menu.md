# Menu

A short list of things to do.

- Level: molecules
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4597-200278 ("Menu list", 2 variants)
- Source: https://whatsapp-babel.vercel.app/native/Menu.tsx
- Needs: Icon, Text, theme, tokens

## Use it

From the three dots, or after a long press on a message.

## Avoid

Do not go past seven or eight lines.

## Example

```tsx
<Menu label="Message options" items={[{ label: 'Reply', icon: 'arrow-top-left-outline', onPress: reply }]} />
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| items (required) | `MenuItem[]` |  |  |
| label (required) | `string` |  |  |

## Tokens

- `theme.surface.outsideMenuList` is Mapped / Surface/Outside-menu-list in Figma
- `theme.surface.outsideBgTransparent` is Mapped / Surface/Outside-bg-transparent in Figma
- `theme.border.onColorSecondary` is Mapped / Borders/On-Color/Secondary in Figma
- `theme.surface.inputOutside` is Mapped / Surface/input-Outside in Figma
- `theme.text.defaultTertiary` is Mapped / Text/Default/Tetiary in Figma
- `theme.text.defaultOnColorBg` is Mapped / Text/Default/On-Color-bg in Figma
- `theme.icon.primaryDefault` is Mapped / Icon/Primary/Default in Figma
- `radius.1000` is Alias / Border-Radius / 1000 in Figma
- `radius.700` is Alias / Border-Radius / 700 in Figma

## Source

```tsx
import { Pressable, View } from 'react-native'
import { Icon, type IconName } from './Icon'
import { Text } from './Text'
import { useTheme } from './theme'
import { borderWidth, radius, space } from './tokens'

export type MenuItem = {
  label: string
  /** Before the words. For the actions of a message, not for the three dots. */
  icon?: IconName
  /** A dot in the theme color: something new is in there. */
  fresh?: boolean
  /** Draws a line above, to set the last action apart. */
  separated?: boolean
  onPress?: () => void
}

export function Menu({ items, label }: { items: MenuItem[]; label: string }) {
  const theme = useTheme()
  const rich = items.some(item => item.icon)
  return (
    <View role="menu" aria-label={label} style={{ minWidth: 160, alignSelf: 'flex-start', paddingVertical: rich ? space[250] : space[200], borderRadius: rich ? radius[1000] : radius[700], backgroundColor: theme.surface.outsideMenuList, boxShadow: rich ? '0px 0px 9px 0px rgba(0, 0, 0, 0.1)' : '0px 4px 6px 1px rgba(0, 0, 0, 0.1)' }}>
      {items.map(item => (
        <Pressable key={item.label} role="menuitem" onPress={item.onPress} android_ripple={{ color: theme.surface.outsideBgTransparent }} style={({ pressed }) => ({ minHeight: 40, flexDirection: 'row', alignItems: 'center', gap: space[200], paddingLeft: space[300], paddingRight: space[400], borderTopWidth: item.separated ? borderWidth[50] : 0, borderColor: theme.border.onColorSecondary, backgroundColor: pressed ? theme.surface.inputOutside : 'transparent' })}>
          {item.icon && <Icon name={item.icon} size={20} />}
          <Text color={rich ? theme.text.defaultTertiary : theme.text.defaultOnColorBg}>{item.label}</Text>
          {item.fresh && <View aria-label="New" style={{ width: 9, height: 9, borderRadius: 5, backgroundColor: theme.icon.primaryDefault }} />}
        </Pressable>
      ))}
    </View>
  )
}
```
