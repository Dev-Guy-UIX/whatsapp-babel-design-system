import { useEffect, useRef } from 'react'
import { Animated, Pressable, View } from 'react-native'
import { Icon } from './Icon'
import { easing, useNativeDriver, useReducedMotion } from './motion'
import { Text } from './Text'
import { useTheme } from './theme'
import { borderWidth, radius, shadow, space } from './tokens'

export type ReactionPillProps = { emoji: string; count?: number }

export function ReactionPill({ emoji, count = 1 }: ReactionPillProps) {
  const theme = useTheme()
  return (
    <View aria-label={`${count} reacted ${emoji}`} style={{ height: 24.5, flexDirection: 'row', alignItems: 'center', gap: space[75], paddingHorizontal: space[150] - 1, borderRadius: 13, borderWidth: borderWidth[100], borderColor: theme.surface.otherInputReplyBorders, backgroundColor: theme.surface.messageBubbleFriendBg, boxShadow: shadow.poll }}>
      <Text variant="paragraphSm">{emoji}</Text>
      {count > 1 && <Text variant="paragraphSm" color={theme.text.defaultOtherMainSecondary}>{count}</Text>}
    </View>
  )
}

const quick = ['👍', '❤️', '😂', '😮', '😢', '🙏', '🥂']

export type ReactionBarProps = { selected?: string; onSelect?: (emoji: string) => void; onMore?: () => void }

/** Opens above a message on a long press. The faces arrive one after the other. */
export function ReactionBar({ selected, onSelect, onMore }: ReactionBarProps) {
  const theme = useTheme()
  const reduced = useReducedMotion()
  const scales = useRef(quick.map(() => new Animated.Value(1))).current
  useEffect(() => {
    if (reduced) return
    scales.forEach(scale => scale.setValue(0.4))
    const enter = Animated.stagger(35, scales.map(scale => Animated.timing(scale, { toValue: 1, duration: 260, easing: easing.out, useNativeDriver })))
    enter.start()
    return () => { enter.stop(); scales.forEach(scale => scale.setValue(1)) }
  }, [reduced, scales])
  return (
    <View role="toolbar" aria-label="React to the message" style={{ height: 48, alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', paddingVertical: space[100], paddingLeft: space[100], paddingRight: space[200], borderRadius: radius.round, backgroundColor: theme.surface.messageBubbleFriendBg, boxShadow: shadow.bubble }}>
      {quick.map((emoji, i) => (
        <Pressable key={emoji} role="button" aria-label={emoji} aria-pressed={selected === emoji} onPress={() => onSelect?.(emoji)} hitSlop={{ top: 4, bottom: 4 }} style={{ width: 40, height: 40, marginRight: -4, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: selected === emoji ? theme.surface.mainSecondaryCommunityIcon : 'transparent' }}>
          <Animated.View style={{ transform: [{ scale: scales[i] }] }}><Text variant="paragraph2x" style={{ fontSize: 26 }}>{emoji}</Text></Animated.View>
        </Pressable>
      ))}
      <Pressable role="button" aria-label="More reactions" onPress={onMore} style={{ width: 28, height: 28, marginLeft: -4, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.surface.moreReaction }}>
        <Icon name="plus-outline" size={18} color={theme.icon.defaultMoreReaction} />
      </Pressable>
    </View>
  )
}
