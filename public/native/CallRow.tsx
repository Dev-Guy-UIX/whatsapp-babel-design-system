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
  onCall?: () => void
}

export function CallRow({ name, source, when, direction, missed, video, onCall }: CallRowProps) {
  const theme = useTheme()
  return (
    <View style={{ minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: space[250], paddingVertical: space[200], paddingHorizontal: space[300] }}>
      <Avatar name={name} source={source} />
      <View style={{ flex: 1, minWidth: 0, gap: space[50] }}>
        <Text variant="textXsSemiBold" numberOfLines={1} color={missed ? theme.text.errorDefault : theme.text.defaultOnColorBg}>{name}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: space[50] }}>
          <Icon name={direction === 'incoming' ? 'call-incoming-outline' : 'call-outgoing-outline'} label={missed ? 'Missed' : direction} size={12} color={missed ? theme.icon.errorDefault : theme.icon.primaryDefault} />
          <Text variant="paragraph2Xs" color={theme.text.defaultOtherMainSecondary}>{when}</Text>
        </View>
      </View>
      <Pressable role="button" aria-label={`${video ? 'Video call' : 'Call'} ${name}`} onPress={onCall} hitSlop={14}>
        <Icon name={video ? 'video-outline' : 'phone-outline'} size={20} />
      </Pressable>
    </View>
  )
}
