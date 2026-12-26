# Fab

The one thing you most often come to do on a screen.

- Level: atoms
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4191-64271 ("Main FAB", 1 variant)
- Source: https://whatsapp-babel.vercel.app/native/Fab.tsx
- Needs: Icon, theme, tokens

## Use it

Once per screen, 16 from the edge.

## Avoid

Do not show two main ones. Put a quiet one above it.

## Example

```tsx
<Fab label="New chat" onPress={startChat} />
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| label (required) | `string` |  | What happens on press. Read by screen readers. |
| icon | `IconName` | `'chat-plus-filled'` |  |
| tone | `'main' \| 'quiet'` | `'main'` | main starts a chat. quiet is the smaller one that sits above it. |
| onPress | `() => void` |  |  |

## Tokens

- `theme.surface.primaryDefault` is Mapped / Surface/Primary/Defult in Figma
- `theme.surface.outsideMenuList` is Mapped / Surface/Outside-menu-list in Figma
- `theme.icon.onColorDisplay` is Mapped / Icon/On-Color/Display in Figma
- `theme.icon.defaultTertiary` is Mapped / Icon/Default/Tetiary in Figma
- `shadow.regular` is Shadow/Regular in Figma
- `radius.800` is Alias / Border-Radius / 800 in Figma

## Source

```tsx
import { Pressable, View } from 'react-native'
import { Icon, type IconName } from './Icon'
import { useTheme } from './theme'
import { radius, shadow, space } from './tokens'

export type FabProps = {
  /** What happens on press. Read by screen readers. */
  label: string
  icon?: IconName
  /** main starts a chat. quiet is the smaller one that sits above it. */
  tone?: 'main' | 'quiet'
  onPress?: () => void
}

export function Fab({ label, icon = 'chat-plus-filled', tone = 'main', onPress }: FabProps) {
  const theme = useTheme()
  const main = tone === 'main'
  return (
    <Pressable role="button" aria-label={label} onPress={onPress} hitSlop={main ? 2 : 6}>
      {({ pressed }) => (
        <View style={{ width: main ? 44 : 36, height: main ? 44 : 36, borderRadius: radius[800], padding: space[100], alignItems: 'center', justifyContent: 'center', backgroundColor: main ? theme.surface.primaryDefault : theme.surface.outsideMenuList, boxShadow: shadow.regular, transform: [{ scale: pressed ? 0.94 : 1 }] }}>
          <Icon name={icon} size={main ? 24 : 20} color={main ? theme.icon.onColorDisplay : theme.icon.defaultTertiary} cutout={main ? theme.surface.primaryDefault : theme.surface.outsideMenuList} />
        </View>
      )}
    </Pressable>
  )
}
```
