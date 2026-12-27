# ContactCard

Who is this? What you share with a number you have not saved.

- Level: molecules
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4562-149510 ("Contact not saved modal", 1 variant)
- Source: https://whatsapp-babel.vercel.app/native/ContactCard.tsx
- Needs: Avatar, Icon, Text, theme, tokens

## Use it

At the top of a chat with someone new.

## Avoid

Do not hide Block. It is as easy to reach as Add.

## Example

```tsx
<ContactCard title="+86 138 0013 8000" nickname="~ Wei_GZ_Trading" groups={{ count: 2, name: 'Made in CHINA' }} onAdd={add} onBlock={block} />
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| title (required) | `string` |  | The number, when you have not saved this person. |
| nickname | `string` |  | The name they chose for themselves. |
| source | `ImageSourcePropType` |  |  |
| groups | `{ count: number; name: string }` |  | How many groups you share, and the name of one. |
| onBlock | `() => void` |  |  |
| onAdd | `() => void` |  |  |

## Tokens

- `theme.border.defaultMain` is Mapped / Borders/Default/Main in Figma
- `theme.surface.messageBubbleFriendBg` is Mapped / Surface/Message-Bubble-fried-bg in Figma
- `theme.text.defaultOtherMainSecondary` is Mapped / Text/Default/other-main-Secondary in Figma
- `theme.text.primaryDefault` is Mapped / Text/Primary/Default in Figma
- `theme.icon.errorDefault` is Mapped / Icon/Error/Default in Figma
- `theme.icon.primaryDefault` is Mapped / Icon/Primary/Default in Figma
- `type.textXsSemiBold` is Font/Text/Text Xs/Semi-Bold in Figma
- `type.paragraph2Xs` is Font/Paragraph/Paragraph/2Xs in Figma
- `shadow.bubble` is Shadow/Bubble chat bubble in Figma
- `radius.round` is Alias / Border-Radius / Round in Figma
- `radius.1000` is Alias / Border-Radius / 1000 in Figma

## Source

```tsx
import { Pressable, View, type ImageSourcePropType } from 'react-native'
import { Avatar } from './Avatar'
import { Icon, type IconName } from './Icon'
import { Text } from './Text'
import { useTheme } from './theme'
import { borderWidth, radius, shadow, space } from './tokens'

export type ContactCardProps = {
  /** The number, when you have not saved this person. */
  title: string
  /** The name they chose for themselves. */
  nickname?: string
  source?: ImageSourcePropType
  /** How many groups you share, and the name of one. */
  groups?: { count: number; name: string }
  onBlock?: () => void
  onAdd?: () => void
}

/** Opens a chat with someone you do not know, with what you need to decide if you trust them. */
export function ContactCard({ title, nickname, source, groups, onBlock, onAdd }: ContactCardProps) {
  const theme = useTheme()
  const button = (label: string, icon: IconName, color: string, onPress?: () => void) => (
    <Pressable role="button" onPress={onPress} hitSlop={{ top: 8, bottom: 8 }} style={({ pressed }) => ({ flex: 1, height: 32, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: space[100], borderRadius: radius.round, borderWidth: borderWidth[100], borderColor: theme.border.defaultMain, opacity: pressed ? 0.6 : 1 })}>
      <Icon name={icon} size={18} color={color} /><Text variant="textXsSemiBold" color={color}>{label}</Text>
    </Pressable>
  )
  return (
    <View style={{ width: 328, maxWidth: '100%', alignSelf: 'center', alignItems: 'center', gap: space[300], padding: space[450], borderRadius: radius[1000], backgroundColor: theme.surface.messageBubbleFriendBg, boxShadow: shadow.bubble }}>
      <Avatar name={nickname?.replace('~', '').trim() ?? title} source={source} size={72} />
      <View style={{ alignItems: 'center', gap: space[50] }}>
        <Text variant="textXsSemiBold" role="heading">{title}</Text>
        {nickname && <Text variant="paragraph2Xs" color={theme.text.defaultOtherMainSecondary}>{nickname}</Text>}
      </View>
      {groups && (
        <View style={{ alignItems: 'center', gap: space[50] }}>
          <Text color={theme.text.defaultOtherMainSecondary}>Not a contact • You’re both in <Text variant="textXsSemiBold" color={theme.text.primaryDefault}>{groups.count} groups including</Text></Text>
          <Text variant="textXsSemiBold" color={theme.text.primaryDefault} style={{ textAlign: 'center' }}>{groups.name}</Text>
        </View>
      )}
      <View style={{ alignSelf: 'stretch', flexDirection: 'row', gap: space[200] }}>
        {button('Block', 'delete-outline', theme.icon.errorDefault, onBlock)}
        {button('Add', 'users-plus-outline', theme.icon.primaryDefault, onAdd)}
      </View>
    </View>
  )
}
```
