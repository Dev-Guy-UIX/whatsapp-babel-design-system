import { Children, createContext, isValidElement, useContext, useEffect, useRef, type ReactNode } from 'react'
import { Pressable, View, type ImageSourcePropType } from 'react-native'
import Svg, { Path } from 'react-native-svg'
import { Avatar } from './Avatar'
import { Icon, type IconName } from './Icon'
import { LanguageBadge, type LanguageBadgeProps } from './LanguageBadge'
import { MessageStatus, type Status } from './MessageStatus'
import { ReactionPill } from './Reactions'
import { Text } from './Text'
import { useTheme } from './theme'
import { radius, shadow, space } from './tokens'

export type From = 'me' | 'friend'

const FromContext = createContext<From>('friend')
/** Parts ask the bubble who is speaking, so nobody has to repeat it. */
export const useFrom = () => useContext(FromContext)

/* In Figma the text moves 8 to the left when a quote or a card comes before it. Those parts say so with leads. */
const LedContext = createContext(false)
const GroupContext = createContext(false)

export type BubbleProps = {
  from?: From
  /** Follows another message by the same person: no tail. */
  grouped?: boolean
  reaction?: string
  reactionCount?: number
  /** In a group: who is speaking. Their face sits beside the bubble, their name on top of it. */
  sender?: { name: string; role?: string; source?: ImageSourcePropType }
  /** Something went wrong. Shows a button beside the bubble. */
  onRetry?: () => void
  onLongPress?: () => void
  width?: number
  /** Only the content, without a bubble around it. For stickers. */
  bare?: boolean
  children: ReactNode
}

/** The shell: color, corners, tail, shadow. What goes inside is up to you. */
/** A long press on something that can be pressed inside a bubble still belongs to the bubble. */
const HoldContext = createContext<(() => void) | undefined>(undefined)
export const useHold = () => { const onLongPress = useContext(HoldContext); return { onLongPress, delayLongPress: 320 } }

export function Bubble({ from = 'friend', grouped, reaction, reactionCount, sender, onRetry, onLongPress, width, bare, children }: BubbleProps) {
  const theme = useTheme()
  const me = from === 'me'
  const fill = me ? theme.surface.primaryMessageBubbleMeBg : theme.surface.messageBubbleFriendBg
  const round = radius[1000]
  const mounted = useRef(false)
  useEffect(() => { mounted.current = true }, [])
  const tail = !grouped && !bare
  const parts = Children.toArray(children), first = parts[0]
  /* A picture decides how wide its bubble is. The words wrap under it, so it always reaches both sides. */
  const frame = parts.map(part => isValidElement(part) ? (part.type as { frame?: number }).frame : undefined).find(Boolean)
  const led = isValidElement(first) && Boolean((first.type as { leads?: boolean }).leads)
  return (
    <FromContext.Provider value={from}>
      <View style={{ maxWidth: (onRetry ? 304 : 276) + (sender ? 27 : 0), alignSelf: me ? 'flex-end' : 'flex-start', flexDirection: me ? 'row-reverse' : 'row', alignItems: 'center', gap: space[200], marginLeft: me ? 0 : 4, marginBottom: reaction ? 20 : 0 }}>
        {sender && <View style={{ width: 20, alignSelf: 'flex-start', marginRight: -1 }}>{!grouped && <Avatar name={sender.name} source={sender.source} size={20} />}</View>}
        <View style={{ flexShrink: 1 }}>
          <Pressable
            onLongPress={onLongPress}
            delayLongPress={320}
            /* On a computer, a right click does the same. */
            {...(onLongPress ? { onContextMenu: (event: { preventDefault: () => void }) => { event.preventDefault(); onLongPress() } } as object : null)}
            style={bare ? null : { width: width ?? frame, minWidth: 100, maxWidth: '100%', paddingBottom: space[100], backgroundColor: fill, boxShadow: shadow.bubble, borderTopLeftRadius: me || grouped ? round : 0, borderTopRightRadius: me && !grouped ? 0 : round, borderBottomLeftRadius: round, borderBottomRightRadius: round }}
          >
            {sender && !grouped && !bare && (
              <View style={{ gap: space[50], paddingTop: space[150], paddingHorizontal: space[200] }}>
                <Text variant="paragraph2Xs" numberOfLines={1} color={theme.icon.secondaryLoadingMessage}>{sender.name}</Text>
                {sender.role && <Text variant="paragraph2Xs" numberOfLines={1} color={theme.text.defaultOtherMainSecondary}>{sender.role}</Text>}
              </View>
            )}
            <GroupContext.Provider value={Boolean(sender)}><LedContext.Provider value={led}><HoldContext.Provider value={onLongPress}>{children}</HoldContext.Provider></LedContext.Provider></GroupContext.Provider>
          </Pressable>
          {tail && (
            <View aria-hidden style={{ position: 'absolute', top: 0, [me ? 'right' : 'left']: -6.5, transform: [{ scaleX: me ? -1 : 1 }] }}>
              <Svg width={7} height={7} viewBox="0 0 7 7"><Path d="M7 7L0 0H7V7Z" fill={fill} /></Svg>
            </View>
          )}
          {reaction && (
            <View style={{ position: 'absolute', bottom: -20, [me ? 'right' : 'left']: 8 }}>
              <ReactionPill emoji={reaction} count={reactionCount} fresh={mounted.current} />
            </View>
          )}
        </View>
        {onRetry && (
          <Pressable role="button" aria-label="Something went wrong. Try again" onPress={onRetry} hitSlop={12}>
            <Icon name="exclamation-mark-circle-down-filled" size={20} color={theme.icon.errorDefault} />
          </Pressable>
        )}
      </View>
    </FromContext.Provider>
  )
}

export function BubbleText({ children }: { children: ReactNode }) {
  const me = useFrom() === 'me', led = useContext(LedContext), inGroup = useContext(GroupContext)
  return <Text style={{ paddingTop: me && led ? space[50] : space[100], paddingLeft: led || inGroup ? space[200] : me ? space[250] : space[400], paddingRight: space[700] }}>{children}</Text>
}

/** A message with nothing to read: opened once, or deleted. The time sits on the same line. */
export function BubbleHint({ icon, children, time, status }: { icon: IconName; children: string; time: string; status?: Status }) {
  const theme = useTheme()
  return (
    <View style={{ paddingTop: useFrom() === 'me' ? space[50] : space[100], paddingLeft: space[150], paddingRight: space[200] }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: space[50], paddingRight: status ? 48 : 36 }}>
        <Icon name={icon} size={18} color={theme.icon.defaultOtherMainSecondary} />
        <Text color={theme.text.defaultOtherMainSecondary} style={{ fontStyle: 'italic' }}>{children}</Text>
      </View>
      <View style={{ alignSelf: 'flex-end', minHeight: 12, marginTop: -space[200], flexDirection: 'row', alignItems: 'center', gap: space[50] }}>
        <Text variant="paragraph2Xs" color={theme.text.defaultOtherMainSecondary}>{time}</Text>
        {status && <MessageStatus status={status} />}
      </View>
    </View>
  )
}

/** The line above a message that came from another chat. */
export function BubbleForwarded() {
  const theme = useTheme()
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: space[75], paddingTop: space[100], paddingLeft: 14 }}>
      <Icon name="arrow-double-top-right-outline" size={16} color={theme.icon.defaultOtherMainSecondary} />
      <Text variant="paragraph2Xs" color={theme.text.defaultOtherMainSecondary} style={{ fontStyle: 'italic' }}>Forwarded</Text>
    </View>
  )
}

export type BubbleFooterProps = {
  time: string
  /** Only for your own messages. */
  status?: Status
  /** Add this when Babel translated the message. */
  translation?: LanguageBadgeProps
}

export function BubbleFooter({ time, status, translation }: BubbleFooterProps) {
  const theme = useTheme()
  const me = useFrom() === 'me', led = useContext(LedContext)
  return (
    <View style={{ minHeight: me || (translation && !translation.lowConfidence && !translation.loading) ? 16 : 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 5, paddingLeft: led && !me ? space[300] : space[200], paddingRight: space[200], marginTop: me ? -space[50] : space[100] }}>
      {translation ? <LanguageBadge {...translation} /> : <View />}
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: space[50] }}>
        <Text variant="paragraph2Xs" color={theme.text.defaultOtherMainSecondary}>{time}</Text>
        {status && <MessageStatus status={status} />}
      </View>
    </View>
  )
}
