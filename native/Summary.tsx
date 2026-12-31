import { Pressable, View } from 'react-native'
import { Icon } from './Icon'
import { Skeleton } from './Skeleton'
import { Text } from './Text'
import { useTheme } from './theme'
import { radius, shadow, space } from './tokens'

export type SummaryProps = {
  /** How many messages wait. */
  unread: number
  /** closed: only the button. loading: on its way. open: the summary. */
  state?: 'closed' | 'loading' | 'open'
  points?: string[]
  /** What the summary may have missed. */
  note?: string
  onOpen?: () => void
  onClose?: () => void
}

/** Where you stopped reading. One press tells you what you missed, in your language. */
export function Summary({ unread, state = 'closed', points = [], note, onOpen, onClose }: SummaryProps) {
  const theme = useTheme()
  const quiet = theme.text.defaultOtherMainSecondary
  return (
    <View style={{ gap: space[200] }}>
      <View style={{ alignItems: 'center', marginHorizontal: -space[200], paddingVertical: space[150], backgroundColor: theme.surface.outsideBgTransparent }}>
        <Pressable role="button" onPress={onOpen} disabled={state !== 'closed'} hitSlop={10} style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: space[100], paddingVertical: space[150], paddingHorizontal: space[250], borderRadius: radius.round, backgroundColor: theme.surface.outsideBg, boxShadow: shadow.bubble, opacity: pressed ? 0.7 : 1 })}>
          {state === 'closed' && <Icon name="menu-ai-magic-outline" size={16} color={theme.icon.defaultMain} />}
          <Text variant="paragraph2Xs" color={quiet}>{state === 'closed' ? `Summarize ${unread} unread` : `${unread} unread messages`}</Text>
        </Pressable>
      </View>
      {state !== 'closed' && (
        <View role="region" aria-label="Summary" style={{ width: 344, maxWidth: '100%', alignSelf: 'center', gap: space[250], padding: space[300], borderRadius: radius[1000], backgroundColor: theme.surface.messageBubbleFriendBg, boxShadow: shadow.bubble }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: space[150] }}>
            <View style={{ margin: -2 }}><Icon name="meta-ai-filled" size={24} /></View>
            <Text variant="text2XsSemiBold">WhatsApp Babel</Text>
            <Text variant="paragraph3Xs" color={quiet} style={{ flex: 1 }}>•  visible only to you</Text>
            <Pressable role="button" aria-label="Close the summary" onPress={onClose} hitSlop={18}><Icon name="cross-outline" size={12} color={theme.icon.defaultMain} /></Pressable>
          </View>
          {state === 'loading'
            ? <Skeleton lines={3} width={318} last="64%" />
            : (
              <View role="list" style={{ gap: space[150] }}>
                {points.map(point => (
                  <View key={point} role="listitem" style={{ flexDirection: 'row', gap: space[200] }}>
                    <View style={{ width: 4, height: 4, marginTop: 6, borderRadius: 2, backgroundColor: theme.icon.defaultMain }} />
                    <Text style={{ flex: 1 }}>{point}</Text>
                  </View>
                ))}
                {note && <Text variant="paragraph2Xs" color={quiet} style={{ fontStyle: 'italic' }}>{note}</Text>}
              </View>
            )}
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: space[100] }}>
            <Icon name="padlock-plus-outline" size={12} color={theme.icon.defaultMain} /><Text variant="paragraph2Xs" color={quiet}>Private Processing</Text>
          </View>
        </View>
      )}
    </View>
  )
}
