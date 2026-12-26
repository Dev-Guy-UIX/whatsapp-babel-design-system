import { Pressable, View } from 'react-native'
import { useFrom } from './Bubble'
import { Icon } from './Icon'
import { Text } from './Text'
import { TextButton } from './TextButton'
import { useTheme } from './theme'
import { borderWidth, radius, space } from './tokens'

export type PollOption = { id: string; label: string; votes: number }
export type PollProps = {
  question: string
  options: PollOption[]
  /** The ids you voted for. Your own vote is not included in votes. */
  selected?: string[]
  onVote?: (id: string) => void
  onViewVotes?: () => void
}

export function Poll({ question, options, selected = [], onVote, onViewVotes }: PollProps) {
  const theme = useTheme()
  const from = useFrom()
  const counted = options.map(option => ({ ...option, votes: option.votes + (selected.includes(option.id) ? 1 : 0) }))
  const most = Math.max(1, ...counted.map(option => option.votes))
  const quiet = theme.text.defaultOtherMainSecondary
  return (
    <View style={{ width: 250, maxWidth: '100%' }}>
      <View style={{ gap: space[150], paddingTop: space[200], paddingHorizontal: space[250] }}>
        <Text variant="textSmSemiBold">{question}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: space[100] }}>
          <Icon name="check-circle-filled" size={14} color={theme.icon.defaultOtherMainSecondary} />
          <Text variant="paragraph2Xs" color={quiet}>Select one</Text>
        </View>
      </View>
      <View role="radiogroup" aria-label={question} style={{ paddingVertical: space[100] }}>
        {counted.map(option => {
          const on = selected.includes(option.id)
          return (
            <Pressable key={option.id} role="radio" aria-checked={on} aria-label={`${option.label}, ${option.votes} votes`} onPress={() => onVote?.(option.id)} style={{ minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: space[200], paddingHorizontal: space[250] }}>
              {on
                ? <Icon name="check-circle-filled" size={20} color={theme.icon.primaryDefault} />
                : <View style={{ width: 18, height: 18, margin: 1, borderRadius: 9, borderWidth: borderWidth[150], borderColor: theme.icon.defaultOtherMainSecondary }} />}
              <View style={{ flex: 1, gap: space[100] }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text>{option.label}</Text>
                  <Text variant="paragraph2Xs" color={quiet}>{option.votes}</Text>
                </View>
                <View style={{ height: 6, borderRadius: radius[300], overflow: 'hidden', backgroundColor: from === 'me' ? theme.surface.pollMe : theme.surface.pollFriend }}>
                  <View style={{ height: 6, width: `${(option.votes / most) * 100}%`, borderRadius: radius[300], backgroundColor: theme.surface.primaryDefault }} />
                </View>
              </View>
            </Pressable>
          )
        })}
      </View>
      <View style={{ borderTopWidth: borderWidth[50], borderColor: from === 'me' ? theme.border.onColorButtonLinesMe : theme.border.onColorButtonLinesFriend, marginTop: space[100] }}>
        <TextButton label="View votes" onPress={onViewVotes} />
      </View>
    </View>
  )
}
