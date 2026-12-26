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
