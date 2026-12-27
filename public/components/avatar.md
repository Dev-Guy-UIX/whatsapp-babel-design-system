# Avatar

A face, or initials when there is no picture. In a chat with Babel on, it carries the ring with two arrows.

- Level: atoms
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4191-64326 ("Profilepicture", 5 variants)
- Source: https://whatsapp-babel.vercel.app/native/Avatar.tsx
- Needs: Icon, Text, theme

## Use it

For people and groups, in rows, bars and voice messages.

## Avoid

Do not use the ring outside the top bar of a translated chat.

## Example

```tsx
<Avatar name="Marcos" size={40} />
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| name (required) | `string` |  |  |
| source | `ImageSourcePropType` |  |  |
| size | `20 \| 24 \| 32 \| 40 \| 45 \| 48 \| 72` | `40` |  |
| babel | `boolean` |  | The ring that says Babel is on for this chat. Only in the top bar. |
| community | `boolean` |  | A community: a rounded picture on top of two cards. |
| nested | `boolean` |  | A group that belongs to a community: a small round face over a square one. |

## Tokens

- `theme.border.defaultOtherMainLight` is Mapped / Borders/Default/other-main-light in Figma
- `theme.surface.primaryDefaultOutsideTag` is Mapped / Surface/Primary/Default-outside-tag in Figma
- `theme.text.primaryMain` is Mapped / Text/Primary/main in Figma
- `theme.surface.outsideBg` is Mapped / Surface/Outside-bg in Figma
- `theme.surface.mainSecondaryCommunityIcon` is Mapped / Surface/Main-secondary(community icon) in Figma
- `theme.surface.mainCommunityIcon` is Mapped / Surface/Main(community icon) in Figma
- `theme.icon.defaultTertiary` is Mapped / Icon/Default/Tetiary in Figma
- `type.textSmSemiBold` is Font/Text/Text Sm/Semi-Bold in Figma
- `type.text2XsSemiBold` is Font/Text/Text 2Xs/Semi-Bold in Figma

## Source

```tsx
import { Image, View, type ImageSourcePropType } from 'react-native'
import { Icon } from './Icon'
import { Text } from './Text'
import { useTheme } from './theme'

export type AvatarProps = {
  name: string
  source?: ImageSourcePropType
  size?: 20 | 24 | 32 | 40 | 45 | 48 | 72
  /** The ring that says Babel is on for this chat. Only in the top bar. */
  babel?: boolean
  /** A community: a rounded picture on top of two cards. */
  community?: boolean
  /** A group that belongs to a community: a small round face over a square one. */
  nested?: boolean
}

export function Avatar({ name, source, size = 40, babel, community, nested }: AvatarProps) {
  const theme = useTheme()
  const initials = name.split(' ').map(word => word[0]).slice(0, 2).join('').toUpperCase()
  const face = (width: number, height: number, round: number) => (
    <View style={{ width, height, borderRadius: round, overflow: 'hidden', alignItems: 'center', justifyContent: 'center', borderWidth: 0.3, borderColor: theme.border.defaultOtherMainLight, backgroundColor: theme.surface.primaryDefaultOutsideTag }}>
      {source
        ? <Image source={source} style={{ width, height }} />
        : <Text variant={size > 32 ? 'textSmSemiBold' : 'text2XsSemiBold'} color={theme.text.primaryMain}>{initials}</Text>}
    </View>
  )
  if (community) {
    const card = { position: 'absolute', borderColor: theme.surface.outsideBg } as const
    return (
      <View role="img" aria-label={name} style={{ width: 44.5, height: 33 }}>
        <View style={{ ...card, left: 0.8, top: 5.4, width: 25, height: 23.5, borderRadius: 5.7, borderWidth: 0.75, backgroundColor: theme.surface.mainSecondaryCommunityIcon, transform: [{ rotate: '-8deg' }] }} />
        <View style={{ ...card, left: 5.8, top: 2.8, width: 28, height: 27, borderRadius: 6.3, borderWidth: 1, backgroundColor: theme.surface.mainCommunityIcon, transform: [{ rotate: '-4deg' }] }} />
        <View style={{ position: 'absolute', left: 11.5, top: 0, padding: 1, borderRadius: 8, backgroundColor: theme.surface.outsideBg }}>{face(32, 31, 7)}</View>
      </View>
    )
  }
  if (nested) {
    return (
      <View role="img" aria-label={name} style={{ width: 37, height: 43 }}>
        {face(26, 26, 8)}
        <View style={{ position: 'absolute', left: 8, top: 13, padding: 1, borderRadius: 15, backgroundColor: theme.surface.outsideBg }}>{face(28, 28, 14)}</View>
      </View>
    )
  }
  return (
    <View role="img" aria-label={babel ? `${name}, Babel is on` : name} style={{ width: size, height: size }}>
      {face(size, size, size / 2)}
      {babel && <View style={{ position: 'absolute', left: size - 10.2, top: size - 14, borderRadius: 8, backgroundColor: theme.surface.outsideBg }}><Icon name="chevron-double-right-outline" size={16} color={theme.icon.defaultTertiary} cutout={theme.surface.outsideBg} /></View>}
    </View>
  )
}
```
