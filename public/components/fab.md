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
| icon | `IconName` | `tone` |  |
| tone | `'main' \| 'quiet' \| 'chat'` | `'main'` | main starts a chat. quiet sits above it and opens Meta AI. chat is the small one inside a conversation. |
| onPress | `() => void` |  |  |

## Tokens

- `theme.surface.primaryDefault` is Mapped / Surface/Primary/Defult in Figma
- `theme.surface.metaAi` is Mapped / Surface/Meta-AI in Figma
- `theme.surface.messageBubbleFriendBg` is Mapped / Surface/Message-Bubble-fried-bg in Figma
- `theme.border.primarySecondary` is Mapped / Borders/Primary/Secondary in Figma
- `theme.border.defaultMain` is Mapped / Borders/Default/Main in Figma
- `theme.icon.onColorDisplay` is Mapped / Icon/On-Color/Display in Figma
- `theme.icon.defaultTertiary` is Mapped / Icon/Default/Tetiary in Figma
- `radius.800` is Alias / Border-Radius / 800 in Figma
- `radius.round` is Alias / Border-Radius / Round in Figma

## Source

```tsx
import { Pressable, View } from 'react-native'
import { Icon, type IconName } from './Icon'
import { useTheme } from './theme'
import { borderWidth, radius } from './tokens'

export type FabProps = {
  /** What happens on press. Read by screen readers. */
  label: string
  icon?: IconName
  /** main starts a chat. quiet sits above it and opens Meta AI. chat is the small one inside a conversation. */
  tone?: 'main' | 'quiet' | 'chat'
  onPress?: () => void
}

export function Fab({ label, tone = 'main', icon = tone === 'main' ? 'chat-plus-filled' : 'meta-ai-outline', onPress }: FabProps) {
  const theme = useTheme()
  const main = tone === 'main'
  const size = { main: 44, quiet: 32, chat: 24 }[tone]
  const surface = { main: theme.surface.primaryDefault, quiet: theme.surface.metaAi, chat: theme.surface.messageBubbleFriendBg }[tone]
  return (
    <Pressable role="button" aria-label={label} onPress={onPress} hitSlop={(48 - size) / 2}>
      {({ pressed }) => (
        <View style={{ width: size, height: size, borderRadius: main ? radius[800] : radius.round, alignItems: 'center', justifyContent: 'center', backgroundColor: surface, borderWidth: main ? 0 : borderWidth[50], borderTopWidth: borderWidth[main ? 100 : 50], borderColor: main ? theme.border.primarySecondary : theme.border.defaultMain, transform: [{ scale: pressed ? 0.94 : 1 }] }}>
          <Icon name={icon} size={{ main: 24, quiet: 20, chat: 19.2 }[tone]} color={main ? theme.icon.onColorDisplay : theme.icon.defaultTertiary} cutout={surface} />
        </View>
      )}
    </Pressable>
  )
}
```
