import { useEffect, useRef } from 'react'
import { Animated, Image, Pressable, View, type ImageSourcePropType } from 'react-native'
import { Icon } from './Icon'
import { duration, easing, useReducedMotion } from './motion'
import { Text } from './Text'
import { useTheme } from './theme'
import { radius, space } from './tokens'

export type ReplyTo = { id: string; name: string; text: string; voice?: boolean; image?: ImageSourcePropType }

/** The message you are answering, on top of the text field or the recorder. */
export function ReplyPreview({ reply, onClose }: { reply: ReplyTo; onClose?: () => void }) {
  const theme = useTheme()
  const reduced = useReducedMotion()
  const open = useRef(new Animated.Value(0)).current
  useEffect(() => { Animated.timing(open, { toValue: 1, duration: reduced ? 0 : duration.base, easing: easing.out, useNativeDriver: false }).start() }, [open, reduced])
  const you = reply.name === 'You'
  return (
    <Animated.View style={{ maxHeight: open.interpolate({ inputRange: [0, 1], outputRange: [0, 64] }), opacity: open, overflow: 'hidden', paddingTop: space[150], paddingHorizontal: space[150] }}>
      <View style={{ minHeight: 41, flexDirection: 'row', borderRadius: radius[1050], overflow: 'hidden', backgroundColor: theme.surface.otherInputReplyBg }}>
        <View style={{ width: 4, backgroundColor: you ? theme.icon.secondaryReplyFriendToMe : theme.border.secondaryBorderLineDeep }} />
        <View style={{ flex: 1, minWidth: 0, justifyContent: 'center', gap: space[50], paddingVertical: space[150], paddingLeft: space[150], paddingRight: space[700] }}>
          <Text variant="paragraph2Xs" numberOfLines={1} color={you ? theme.text.secondaryReplyFriendToMe : theme.text.secondaryReplyFriend}>{reply.name}</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: space[50] }}>
            {reply.voice && <Icon name="microphone-outline" size={14} color={theme.icon.defaultOtherMainSecondary} />}
            <Text variant="paragraph2Xs" numberOfLines={2} color={theme.text.defaultOtherMainSecondary} style={{ flexShrink: 1 }}>{reply.text}</Text>
          </View>
        </View>
        {reply.image && <Image source={reply.image} aria-hidden resizeMode="cover" style={{ width: 42, height: 'auto', alignSelf: 'stretch' }} />}
        <Pressable role="button" aria-label="Stop answering this message" onPress={onClose} hitSlop={16} style={{ position: 'absolute', top: 6, right: 8, width: 14, height: 14, borderRadius: 7, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.icon.defaultClose }}>
          <Icon name="cross-outline" size={8} color={theme.icon.defaultSecondary} />
        </Pressable>
      </View>
    </Animated.View>
  )
}
