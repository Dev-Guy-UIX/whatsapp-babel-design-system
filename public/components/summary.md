# Summary

Hundreds of unread messages in a few lines, in your language.

- Level: molecules
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4562-148898 (".summary-text", 1 variant)
- Source: https://babel.ulrich-uix.dev/native/Summary.tsx
- Needs: Icon, Skeleton, Text, theme, tokens

## Use it

Where the unread messages begin, and only when someone asks for it. The Meta AI mark at the top has its own colors, the same as on the button in the list of chats.

## Avoid

Do not sound complete. Say what may be missing. Do not draw the mark in one flat color or as an outline.

## Example

```tsx
<Summary unread={232} state={state} points={points} note="This summary may be incomplete." onOpen={summarize} onClose={close} />
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| unread (required) | `number` |  | How many messages wait. |
| state | `'closed' \| 'loading' \| 'open'` | `'closed'` | closed: only the button. loading: on its way. open: the summary. |
| points | `string[]` | `[]` |  |
| note | `string` |  | What the summary may have missed. |
| onOpen | `() => void` |  |  |
| onClose | `() => void` |  |  |

## Tokens

- `theme.text.defaultOtherMainSecondary` is Mapped / Text/Default/other-main-Secondary in Figma
- `theme.surface.outsideBgTransparent` is Mapped / Surface/Outside-bg-transparent in Figma
- `theme.surface.outsideBg` is Mapped / Surface/Outside-bg in Figma
- `theme.icon.defaultMain` is Mapped / Icon/Default/Main in Figma
- `theme.surface.messageBubbleFriendBg` is Mapped / Surface/Message-Bubble-fried-bg in Figma
- `type.paragraph2Xs` is Font/Paragraph/Paragraph/2Xs in Figma
- `type.text2XsSemiBold` is Font/Text/Text 2Xs/Semi-Bold in Figma
- `type.paragraph3Xs` is Font/Paragraph/Paragraph/3Xs in Figma
- `shadow.bubble` is Shadow/Bubble chat bubble in Figma
- `radius.round` is Alias / Border-Radius / Round in Figma
- `radius.1000` is Alias / Border-Radius / 1000 in Figma

## Source

```tsx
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
```
