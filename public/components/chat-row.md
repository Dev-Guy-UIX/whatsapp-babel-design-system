# ChatRow

A whole conversation in one line.

- Level: organisms
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4191-64558 ("Individual chats", 5 variants)
- Source: https://whatsapp-babel.vercel.app/native/ChatRow.tsx
- Needs: Avatar, CountBadge, Icon, MessageStatus, Text, theme, tokens

## Use it

In a list. Show the kind of message with an icon when it is not text.

## Avoid

Do not let the preview take two lines.

## Example

```tsx
<ChatRow name="Marcos" preview="I can send a sample" time="10:18" unread={2} translating />
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| name (required) | `string` |  |  |
| source | `ImageSourcePropType` |  |  |
| preview (required) | `string` |  |  |
| previewIcon | `IconName` |  | Shows what kind of message the preview is: a photo, a voice message, a poll. |
| time (required) | `string` |  |  |
| status | `Status` |  | Set when the last message is yours. |
| unread | `number` | `0` |  |
| mentioned | `boolean` |  |  |
| pinned | `boolean` |  |  |
| translating | `boolean` |  | Babel is translating this chat. |
| onPress | `() => void` |  |  |

## Tokens

- `theme.text.defaultOtherMainSecondary` is Mapped / Text/Default/other-main-Secondary in Figma
- `theme.surface.inputOutside` is Mapped / Surface/input-Outside in Figma
- `theme.text.defaultOnColorBg` is Mapped / Text/Default/On-Color-bg in Figma
- `theme.text.primaryDefault` is Mapped / Text/Primary/Default in Figma
- `theme.icon.defaultOtherMainSecondary` is Mapped / Icon/Default/other-main-Secondary in Figma
- `type.textXsSemiBold` is Font/Text/Text Xs/Semi-Bold in Figma
- `type.paragraph2Xs` is Font/Paragraph/Paragraph/2Xs in Figma

## Source

```tsx
import { Pressable, View, type ImageSourcePropType } from 'react-native'
import { Avatar } from './Avatar'
import { CountBadge } from './CountBadge'
import { Icon, type IconName } from './Icon'
import { MessageStatus, type Status } from './MessageStatus'
import { Text } from './Text'
import { useTheme } from './theme'
import { space } from './tokens'

export type ChatRowProps = {
  name: string
  source?: ImageSourcePropType
  preview: string
  /** Shows what kind of message the preview is: a photo, a voice message, a poll. */
  previewIcon?: IconName
  time: string
  /** Set when the last message is yours. */
  status?: Status
  unread?: number
  mentioned?: boolean
  pinned?: boolean
  /** Babel is translating this chat. */
  translating?: boolean
  onPress?: () => void
}

export function ChatRow({ name, source, preview, previewIcon, time, status, unread = 0, mentioned, pinned, translating, onPress }: ChatRowProps) {
  const theme = useTheme()
  const quiet = theme.text.defaultOtherMainSecondary
  return (
    <Pressable role="button" onPress={onPress} android_ripple={{ color: theme.surface.inputOutside }} style={({ pressed }) => ({ minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: space[250], paddingVertical: space[200], paddingHorizontal: space[300], backgroundColor: pressed ? theme.surface.inputOutside : 'transparent' })}>
      <Avatar name={name} source={source} badge={translating ? 'translate-outline' : undefined} />
      <View style={{ flex: 1, minWidth: 0, gap: 1 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: space[200] }}>
          <Text variant="textXsSemiBold" numberOfLines={1} color={theme.text.defaultOnColorBg} style={{ flexShrink: 1 }}>{name}</Text>
          <Text variant="paragraph2Xs" color={unread ? theme.text.primaryDefault : quiet}>{time}</Text>
        </View>
        <View style={{ minHeight: 16, flexDirection: 'row', alignItems: 'center', gap: space[50] }}>
          {status && <MessageStatus status={status} />}
          {previewIcon && <Icon name={previewIcon} size={14} color={theme.icon.defaultOtherMainSecondary} />}
          <Text numberOfLines={1} color={quiet} style={{ flex: 1 }}>{preview}</Text>
          {pinned && <Icon name="pin-filled" size={14} color={theme.icon.defaultOtherMainSecondary} label="Pinned" />}
          {unread > 0 && <CountBadge count={unread} mentioned={mentioned} />}
        </View>
      </View>
    </Pressable>
  )
}
```
