# Poll

One question, a few answers, and where everybody stands.

- Level: molecules
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4147-28215 ("Message-bubble, Pool", 18 variants)
- Source: https://whatsapp-babel.vercel.app/native/Poll.tsx
- Needs: Bubble, Icon, LanguageBadge, MessageStatus, Text, TextButton, theme, tokens

## Use it

Keep answers to a few words.

## Avoid

Do not translate the answers and not the question.

## Example

```tsx
<Bubble>
  <Poll question="Lunch on Sunday?" options={options} selected={mine} onVote={vote} />
</Bubble>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| question (required) | `string` |  |  |
| options (required) | `PollOption[]` |  |  |
| selected | `string[]` | `[]` | The ids you voted for. Your own vote is not included in votes. |
| anonymous | `boolean` |  | Nobody sees who voted for what. |
| onVote | `(id: string) => void` |  |  |
| onViewVotes | `() => void` |  |  |
| time (required) | `string` |  |  |
| status | `Status` |  | Only for your own polls. |
| translation | `LanguageBadgeProps` |  | Add this when Babel translated the poll. |

## Tokens

- `theme.text.defaultOtherMainSecondary` is Mapped / Text/Default/other-main-Secondary in Figma
- `theme.icon.defaultOtherMainSecondary` is Mapped / Icon/Default/other-main-Secondary in Figma
- `theme.icon.primaryDefault` is Mapped / Icon/Primary/Default in Figma
- `theme.text.defaultTertiary` is Mapped / Text/Default/Tetiary in Figma
- `theme.surface.pollMe` is Mapped / Surface/Pool-me in Figma
- `theme.surface.pollFriend` is Mapped / Surface/Pool-Friend in Figma
- `theme.surface.primaryDefault` is Mapped / Surface/Primary/Defult in Figma
- `theme.border.onColorButtonLinesMe` is Mapped / Borders/On-Color/button-lines-me in Figma
- `theme.border.onColorButtonLinesFriend` is Mapped / Borders/On-Color/button-lines-friend in Figma
- `type.textXsSemiBold` is Font/Text/Text Xs/Semi-Bold in Figma
- `type.paragraph2Xs` is Font/Paragraph/Paragraph/2Xs in Figma
- `shadow.poll` is Shadow/Pool in Figma
- `radius.2100` is Alias / Border-Radius / 2100 in Figma

## Source

```tsx
import { Pressable, View } from 'react-native'
import { BubbleFooter, useFrom } from './Bubble'
import { Icon } from './Icon'
import type { LanguageBadgeProps } from './LanguageBadge'
import type { Status } from './MessageStatus'
import { Text } from './Text'
import { TextButton } from './TextButton'
import { useTheme } from './theme'
import { borderWidth, radius, shadow, space } from './tokens'

export type PollOption = { id: string; label: string; votes: number }
export type PollProps = {
  question: string
  options: PollOption[]
  /** The ids you voted for. Your own vote is not included in votes. */
  selected?: string[]
  /** Nobody sees who voted for what. */
  anonymous?: boolean
  onVote?: (id: string) => void
  onViewVotes?: () => void
  time: string
  /** Only for your own polls. */
  status?: Status
  /** Add this when Babel translated the poll. */
  translation?: LanguageBadgeProps
}

export function Poll({ question, options, selected = [], anonymous, onVote, onViewVotes, ...footer }: PollProps) {
  const theme = useTheme()
  const me = useFrom() === 'me'
  const counted = options.map(option => ({ ...option, votes: option.votes + (selected.includes(option.id) ? 1 : 0) }))
  const most = Math.max(1, ...counted.map(option => option.votes))
  const quiet = theme.text.defaultOtherMainSecondary, ink = theme.icon.defaultOtherMainSecondary
  return (
    <View style={{ width: 250, maxWidth: '100%', marginBottom: -space[100] }}>
      <Text variant="textXsSemiBold" style={{ paddingTop: space[200], paddingLeft: space[250], paddingRight: space[200] }}>{question}</Text>
      <View style={{ gap: space[100], paddingTop: space[200], paddingHorizontal: space[200] }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: space[100] }}>
          <Icon name="check-circle-filled" size={14} color={ink} /><Text variant="paragraph2Xs" color={quiet}>Select one</Text>
        </View>
        {anonymous && (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: space[50] }}>
            <Icon name="eye-off-filled" size={16} color={ink} /><Text variant="paragraph2Xs" color={quiet}>Voter names hidden</Text>
          </View>
        )}
      </View>
      <View role="radiogroup" aria-label={question} style={{ gap: space[600], paddingTop: space[300], paddingHorizontal: space[200], paddingBottom: space[300] }}>
        {counted.map(option => {
          const on = selected.includes(option.id)
          return (
            <Pressable key={option.id} role="radio" aria-checked={on} aria-label={`${option.label}, ${option.votes} votes`} onPress={() => onVote?.(option.id)} hitSlop={{ top: 9, bottom: 9 }} style={{ flexDirection: 'row', gap: space[150] }}>
              <View style={{ width: 26, height: 26, alignItems: 'center', justifyContent: 'center' }}>
                {on
                  ? <Icon name="check-circle-filled" size={24} color={theme.icon.primaryDefault} />
                  : <View style={{ width: 21.5, height: 21.5, borderRadius: 11, borderWidth: borderWidth[200], borderColor: ink, opacity: 0.6 }} />}
              </View>
              <View style={{ flex: 1, gap: space[150] }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: space[200] }}>
                  <Text color={theme.text.defaultTertiary} style={{ flexShrink: 1 }}>{option.label}</Text>
                  <Text variant="paragraph2Xs" color={theme.text.defaultTertiary}>{option.votes}</Text>
                </View>
                <View style={{ height: 8, borderRadius: radius[2100], overflow: 'hidden', backgroundColor: me ? theme.surface.pollMe : theme.surface.pollFriend, boxShadow: shadow.poll }}>
                  <View style={{ height: 8, width: `${(option.votes / most) * 100}%`, borderRadius: radius[2100], backgroundColor: theme.surface.primaryDefault }} />
                </View>
              </View>
            </Pressable>
          )
        })}
      </View>
      <BubbleFooter {...footer} />
      <View style={{ marginTop: space[300], borderTopWidth: borderWidth[50], borderColor: me ? theme.border.onColorButtonLinesMe : theme.border.onColorButtonLinesFriend }}>
        <TextButton label="View Votes" onPress={onViewVotes} />
      </View>
    </View>
  )
}
```
