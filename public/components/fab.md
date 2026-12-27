# Fab

Three floating buttons: start a chat, ask Meta AI, and turn on Babel.

- Level: atoms
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4191-64271 ("Main FAB", 1 variant)
- Source: https://whatsapp-babel.vercel.app/native/Fab.tsx
- Needs: Icon, theme, tokens

## Use it

main and meta go in the list of chats. babel goes inside a chat, 8 above the send button.

## Avoid

Do not put Meta AI inside a chat. That place belongs to Babel.

## Example

```tsx
<Fab label="New chat" onPress={startChat} />
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| label (required) | `string` |  | What happens on press. Read by screen readers. |
| tone | `'main' \| 'meta' \| 'babel'` | `'main'` | main starts a chat. meta opens Meta AI and sits above it, in the list of chats. babel turns translation on and sits above the send button, inside a chat. |
| active | `boolean` |  | For babel: its question is open. |
| onPress | `() => void` |  |  |

## Tokens

- `theme.surface.primaryDefault` is Mapped / Surface/Primary/Defult in Figma
- `theme.border.primarySecondary` is Mapped / Borders/Primary/Secondary in Figma
- `theme.surface.metaAi` is Mapped / Surface/Meta-AI in Figma
- `theme.border.defaultMain` is Mapped / Borders/Default/Main in Figma
- `theme.surface.messageBubbleFriendBg` is Mapped / Surface/Message-Bubble-fried-bg in Figma
- `theme.border.defaultSecondary` is Mapped / Borders/Default/Secondary in Figma
- `theme.icon.onColorDisplay` is Mapped / Icon/On-Color/Display in Figma
- `theme.icon.primaryDefault` is Mapped / Icon/Primary/Default in Figma
- `theme.icon.defaultMain` is Mapped / Icon/Default/Main in Figma
- `radius.800` is Alias / Border-Radius / 800 in Figma
- `radius.700` is Alias / Border-Radius / 700 in Figma
- `radius.round` is Alias / Border-Radius / Round in Figma

## Source

```tsx
import { useId } from 'react'
import { Pressable, View } from 'react-native'
import Svg, { Defs, LinearGradient, Path, Stop } from 'react-native-svg'
import { Icon } from './Icon'
import { useTheme } from './theme'
import { borderWidth, radius } from './tokens'

export type FabProps = {
  /** What happens on press. Read by screen readers. */
  label: string
  /** main starts a chat. meta opens Meta AI and sits above it, in the list of chats. babel turns translation on and sits above the send button, inside a chat. */
  tone?: 'main' | 'meta' | 'babel'
  /** For babel: its question is open. */
  active?: boolean
  onPress?: () => void
}

export function Fab({ label, tone = 'main', active, onPress }: FabProps) {
  const theme = useTheme()
  const size = { main: 44, meta: 32, babel: 24 }[tone]
  const look = {
    main: { borderRadius: radius[800], backgroundColor: theme.surface.primaryDefault, borderTopWidth: borderWidth[100], borderColor: theme.border.primarySecondary },
    meta: { borderRadius: radius[700], backgroundColor: theme.surface.metaAi, borderTopWidth: borderWidth[50], borderColor: theme.border.defaultMain, boxShadow: '0px 2px 4px 0px rgba(34, 39, 47, 0.08), 0px 0px 6px 0px rgba(34, 39, 47, 0.06)' },
    babel: { borderRadius: radius.round, backgroundColor: theme.surface.messageBubbleFriendBg, borderWidth: 0.6, borderColor: active ? theme.border.defaultMain : theme.border.defaultSecondary }
  }[tone]
  return (
    <Pressable role="button" aria-label={label} onPress={onPress} hitSlop={(48 - size) / 2}>
      {({ pressed }) => (
        <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center', ...look, transform: [{ scale: pressed ? 0.94 : 1 }] }}>
          {tone === 'main' && <Icon name="chat-plus-filled" size={24} color={theme.icon.onColorDisplay} cutout={theme.surface.primaryDefault} />}
          {tone === 'meta' && <MetaAi />}
          {tone === 'babel' && <Icon name="ai-translate-outline" size={19.2} color={active || pressed ? theme.icon.primaryDefault : theme.icon.defaultMain} />}
        </View>
      )}
    </Pressable>
  )
}

const petals = ['M11.8122 3.2894C12.7266 4.6872 12.6718 6.341 11.6899 6.9833C10.708 7.6256 9.1708 7.0132 8.2564 5.6155C7.3421 4.2178 7.3968 2.564 8.3787 1.9216C9.3606 1.2793 10.8979 1.8917 11.8122 3.2894Z', 'M5.8581 4.6111C7.4984 4.9263 8.6486 6.1159 8.4271 7.2681C8.2057 8.4204 6.6966 9.099 5.0563 8.7838C3.4161 8.4686 2.2659 7.279 2.4873 6.1267C2.7087 4.9745 4.2179 4.2959 5.8581 4.6111Z', 'M3.214 9.7171C4.6111 8.8018 6.265 8.8555 6.9079 9.837C7.5509 10.8185 6.9396 12.3561 5.5424 13.2714C4.1453 14.1867 2.4915 14.133 1.8485 13.1515C1.2055 12.17 1.8169 10.6324 3.214 9.7171Z', 'M5.5309 15.5382C5.3571 13.8771 6.1621 12.4314 7.3291 12.3093C8.4961 12.1871 9.583 13.4348 9.7569 15.096C9.9307 16.7571 9.1256 18.2028 7.9587 18.3249C6.7917 18.447 5.7048 17.1994 5.5309 15.5382Z', 'M11.4402 16.9257C10.0885 15.9446 9.5513 14.3795 10.2405 13.4299C10.9297 12.4803 12.5842 12.5058 13.936 13.4868C15.2877 14.4679 15.8249 16.033 15.1357 16.9826C14.4465 17.9322 12.792 17.9067 11.4402 16.9257Z', 'M16.2324 13.4739C14.5986 13.8208 13.0765 13.1716 12.8328 12.0239C12.5891 10.8761 13.716 9.6644 15.3498 9.3175C16.9836 8.9705 18.5056 9.6197 18.7494 10.7675C18.9931 11.9152 17.8662 13.1269 16.2324 13.4739Z', 'M16.6062 7.3498C15.9495 8.8856 14.5427 9.7566 13.4638 9.2953C12.3849 8.834 12.0426 7.2151 12.6993 5.6794C13.3559 4.1436 14.7628 3.2726 15.8416 3.7338C16.9205 4.1951 17.2628 5.814 16.6062 7.3498Z']

/** Icon/Meta-AI in its own colors: they belong to Meta AI, not to the theme. */
function MetaAi() {
  const id = useId()
  return (
    <Svg width={20} height={20} viewBox="0 0 20 20" fill="none">
      <Defs>
        <LinearGradient id={id} gradientUnits="userSpaceOnUse" x1={10} y1={-5.8} x2={10} y2={21.4}>
          <Stop offset={0} stopColor="rgb(196, 120, 220)" /><Stop offset={0.46} stopColor="rgb(222, 88, 245)" /><Stop offset={0.81} stopColor="rgb(76, 64, 172)" />
        </LinearGradient>
      </Defs>
      {petals.map(petal => <Path key={petal} d={petal} fill={`url(#${id})`} />)}
    </Svg>
  )
}
```
