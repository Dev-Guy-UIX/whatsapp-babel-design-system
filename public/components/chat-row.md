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
<ChatRow name="Marcos" preview="I can send a sample" time="10:18" unread={2} />
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| name (required) | `string` |  |  |
| source | `ImageSourcePropType` |  |  |
| preview (required) | `string` |  |  |
| previewIcon | `IconName` |  | Shows what kind of message the preview is: a photo, a voice message, a poll. |
| by | `string` |  | Who wrote it, in a group. |
| community | `string` |  | The community this group belongs to. |
| group | `string` |  | For a community: the group the message is in. |
| time (required) | `string` |  |  |
| status | `Status` |  | Set when the last message is yours. |
| unread | `number` | `0` |  |
| mentioned | `boolean` |  |  |
| pinned | `boolean` |  |  |
| onPress | `() => void` |  |  |

## Tokens

- `theme.text.defaultOtherMainSecondary` is Mapped / Text/Default/other-main-Secondary in Figma
- `theme.icon.defaultOtherMainSecondary` is Mapped / Icon/Default/other-main-Secondary in Figma
- `theme.surface.inputOutside` is Mapped / Surface/input-Outside in Figma
- `theme.text.defaultOnColorBg` is Mapped / Text/Default/On-Color-bg in Figma
- `theme.text.primaryDefault` is Mapped / Text/Primary/Default in Figma
- `type.paragraph2Xs` is Font/Paragraph/Paragraph/2Xs in Figma
- `type.textXsSemiBold` is Font/Text/Text Xs/Semi-Bold in Figma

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
  /** Who wrote it, in a group. */
  by?: string
  /** The community this group belongs to. */
  community?: string
  /** For a community: the group the message is in. */
  group?: string
  time: string
  /** Set when the last message is yours. */
  status?: Status
  unread?: number
  mentioned?: boolean
  pinned?: boolean
  onPress?: () => void
}

export function ChatRow({ name, source, preview, previewIcon, by, community, group, time, status, unread = 0, mentioned, pinned, onPress }: ChatRowProps) {
  const theme = useTheme()
  const quiet = theme.text.defaultOtherMainSecondary, ink = theme.icon.defaultOtherMainSecondary
  return (
    <Pressable testID={name} role="button" onPress={onPress} android_ripple={{ color: theme.surface.inputOutside }} style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: space[200], padding: space[250], backgroundColor: pressed ? theme.surface.inputOutside : 'transparent' })}>
      <Avatar name={name} source={source} community={Boolean(group)} nested={Boolean(community)} />
      <View style={{ flex: 1, minWidth: 0, gap: 1 }}>
        {community && (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: space[50] }}>
            <Text variant="paragraph2Xs" numberOfLines={1} color={quiet} style={{ flexShrink: 1 }}>{community}</Text>
            <Icon name="chevron-right-outline" size={8} color={ink} />
          </View>
        )}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: space[200] }}>
          <Text variant="textXsSemiBold" numberOfLines={1} color={theme.text.defaultOnColorBg} style={{ flexShrink: 1 }}>{name}</Text>
          <Text variant="paragraph2Xs" color={unread ? theme.text.primaryDefault : quiet}>{time}</Text>
        </View>
        <View style={{ minHeight: 16, flexDirection: 'row', alignItems: 'center', gap: space[150] }}>
          <View style={{ flex: 1, minWidth: 0, flexDirection: 'row', alignItems: 'center', gap: space[50] }}>
            {status && <MessageStatus status={status} />}
            {group && (
              <View style={{ maxWidth: '85%', flexDirection: 'row', alignItems: 'center', gap: space[200], marginRight: space[150] }}>
                <Text numberOfLines={1} color={quiet} style={{ flexShrink: 1 }}>{group}</Text>
                <Icon name="chevron-triangle-right-filled" size={10} color={ink} />
              </View>
            )}
            {by && <Text numberOfLines={1} color={quiet}>{by}:</Text>}
            {previewIcon && <View style={{ width: 15.6, alignItems: 'center' }}><Icon name={previewIcon} size={14} color={ink} /></View>}
            <Text numberOfLines={1} color={quiet} style={{ flex: 1 }}>{preview}</Text>
          </View>
          {pinned && <Icon name="pin-filled" size={16.7} color={ink} label="Pinned" />}
          {unread > 0 && <CountBadge count={unread} mentioned={mentioned} opens={Boolean(group)} />}
        </View>
      </View>
    </Pressable>
  )
}
```
