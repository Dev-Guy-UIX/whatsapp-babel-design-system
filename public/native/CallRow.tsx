import { Pressable, View, type ImageSourcePropType } from 'react-native'
import { Avatar } from './Avatar'
import { Icon } from './Icon'
import { Text } from './Text'
import { useTheme } from './theme'
import { space } from './tokens'

export type CallRowProps = {
  name: string
  source?: ImageSourcePropType
  when: string
  direction: 'incoming' | 'outgoing'
  missed?: boolean
  video?: boolean
  /** Why it was missed, such as Silenced by Do Not Disturb. */
  note?: string
  onCall?: () => void
}

export function CallRow({ name, source, when, direction, missed, video, note, onCall }: CallRowProps) {
  const theme = useTheme()
  return (
    <View style={{ minHeight: 59, flexDirection: 'row', alignItems: 'center', gap: space[300], paddingVertical: space[200], paddingHorizontal: 13 }}>
      <Avatar name={name} source={source} />
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text variant="paragraphSm" numberOfLines={1} color={missed ? theme.text.errorDefault : theme.text.defaultMainText}>{name}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
          <Icon name={direction === 'incoming' ? 'call-incoming-outline' : 'call-outgoing-outline'} label={missed ? 'Missed' : direction} size={10} color={missed ? theme.icon.errorDefault : theme.icon.primaryDefault} />
          <Text variant="paragraph2Xs" color={theme.text.defaultSecondary}>{when}</Text>
        </View>
        {note && <Text variant="paragraph2Xs" color={theme.text.defaultSecondary}>{note}</Text>}
      </View>
      <Pressable role="button" aria-label={`${video ? 'Video call' : 'Call'} ${name}`} onPress={onCall} hitSlop={15}>
        <Icon name={video ? 'video-outline' : 'phone-outline'} size={18} />
      </Pressable>
    </View>
  )
}
