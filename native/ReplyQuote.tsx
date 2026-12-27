import { Pressable, View } from 'react-native'
import { useFrom } from './Bubble'
import { Icon, type IconName } from './Icon'
import { Text } from './Text'
import { useTheme } from './theme'
import { radius, space } from './tokens'

export type ReplyQuoteProps = {
  /** Who wrote the message being answered. You is green, everyone else is violet. */
  name: string
  text: string
  icon?: IconName
  /** Jumps to the message being answered. */
  onPress?: () => void
}

export function ReplyQuote({ name, text, icon, onPress }: ReplyQuoteProps) {
  const theme = useTheme()
  const from = useFrom()
  const you = name === 'You'
  return (
    <Pressable role="button" onPress={onPress} disabled={!onPress} style={{ flexDirection: 'row', margin: space[100], marginBottom: 0, borderRadius: radius[800], overflow: 'hidden', backgroundColor: from === 'me' ? theme.surface.primaryMessageBubbleMeReplyBg : theme.surface.messageBubbleFriendReplyBg }}>
      <View style={{ width: 4, backgroundColor: you ? theme.icon.secondaryReplyFriendToMe : theme.icon.secondaryReplyFriend }} />
      <View style={{ flexShrink: 1, gap: space[50], paddingVertical: space[150], paddingLeft: space[100], paddingRight: space[200] }}>
        <Text variant="paragraph2Xs" color={you ? theme.text.secondaryReplyFriendToMe : theme.text.secondaryReplyFriend}>{name}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: space[50] }}>
          {icon && <Icon name={icon} size={12} color={theme.icon.defaultOtherMainSecondary} />}
          <Text variant="paragraph2Xs" numberOfLines={2} color={theme.text.defaultOtherMainSecondary} style={{ flexShrink: 1 }}>{text}</Text>
        </View>
      </View>
    </Pressable>
  )
}
ReplyQuote.leads = true
