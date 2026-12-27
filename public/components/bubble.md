# Bubble

The shell around every message: side, color, corners, tail, shadow. You choose what goes inside.

- Level: molecules
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4110-25729 ("Message-bubble", 344 variants)
- Source: https://whatsapp-babel.vercel.app/native/Bubble.tsx
- Needs: Icon, LanguageBadge, MessageStatus, Reactions, Text, theme, tokens

## Use it

Put parts in it: a ReplyQuote, then the content, then the footer.

## Avoid

Do not add a new kind of bubble. Add a new part.

## Why it is like this

The voice bubble went through several tested versions until it felt like WhatsApp. Here a new version only changes what is inside. The shell never moves.

## Example

```tsx
<Bubble from="me" reaction="❤️">
  <ReplyQuote name="Marcos" text="How can I help?" />
  <BubbleText>I’d like to start with 1000 kg.</BubbleText>
  <BubbleFooter time="10:19" status="read" />
</Bubble>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| from | `From` | `'friend'` |  |
| grouped | `boolean` |  | Follows another message by the same person: no tail. |
| reaction | `string` |  |  |
| reactionCount | `number` |  |  |
| onRetry | `() => void` |  | Something went wrong. Shows a button beside the bubble. |
| onLongPress | `() => void` |  |  |
| width | `number` |  |  |
| children (required) | `ReactNode` |  |  |

## Tokens

- `theme.surface.primaryMessageBubbleMeBg` is Mapped / Surface/Primary/Message-Bubble-me-bg in Figma
- `theme.surface.messageBubbleFriendBg` is Mapped / Surface/Message-Bubble-fried-bg in Figma
- `theme.icon.errorDefault` is Mapped / Icon/Error/Default in Figma
- `theme.text.defaultOtherMainSecondary` is Mapped / Text/Default/other-main-Secondary in Figma
- `type.paragraph2Xs` is Font/Paragraph/Paragraph/2Xs in Figma
- `shadow.bubble` is Shadow/Bubble chat bubble in Figma
- `radius.1000` is Alias / Border-Radius / 1000 in Figma

## Source

```tsx
import { Children, createContext, isValidElement, useContext, type ReactNode } from 'react'
import { Pressable, View } from 'react-native'
import Svg, { Path } from 'react-native-svg'
import { Icon } from './Icon'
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

export type BubbleProps = {
  from?: From
  /** Follows another message by the same person: no tail. */
  grouped?: boolean
  reaction?: string
  reactionCount?: number
  /** Something went wrong. Shows a button beside the bubble. */
  onRetry?: () => void
  onLongPress?: () => void
  width?: number
  children: ReactNode
}

/** The shell: color, corners, tail, shadow. What goes inside is up to you. */
export function Bubble({ from = 'friend', grouped, reaction, reactionCount, onRetry, onLongPress, width, children }: BubbleProps) {
  const theme = useTheme()
  const me = from === 'me'
  const fill = me ? theme.surface.primaryMessageBubbleMeBg : theme.surface.messageBubbleFriendBg
  const round = radius[1000]
  const first = Children.toArray(children)[0]
  const led = isValidElement(first) && Boolean((first.type as { leads?: boolean }).leads)
  return (
    <FromContext.Provider value={from}>
      <View style={{ maxWidth: onRetry ? 304 : 276, alignSelf: me ? 'flex-end' : 'flex-start', flexDirection: me ? 'row-reverse' : 'row', alignItems: 'center', gap: space[200], marginLeft: me ? 0 : 4, marginBottom: reaction ? 20 : 0 }}>
        <View style={{ flexShrink: 1 }}>
          <Pressable
            onLongPress={onLongPress}
            style={{ width, minWidth: 100, maxWidth: '100%', paddingBottom: space[100], backgroundColor: fill, boxShadow: shadow.bubble, borderTopLeftRadius: me || grouped ? round : 0, borderTopRightRadius: me && !grouped ? 0 : round, borderBottomLeftRadius: round, borderBottomRightRadius: round }}
          >
            <LedContext.Provider value={led}>{children}</LedContext.Provider>
          </Pressable>
          {!grouped && (
            <View aria-hidden style={{ position: 'absolute', top: 0, [me ? 'right' : 'left']: -6.5, transform: [{ scaleX: me ? -1 : 1 }] }}>
              <Svg width={7} height={7} viewBox="0 0 7 7"><Path d="M7 7L0 0H7V7Z" fill={fill} /></Svg>
            </View>
          )}
          {reaction && (
            <View style={{ position: 'absolute', bottom: -20, [me ? 'right' : 'left']: 8 }}>
              <ReactionPill emoji={reaction} count={reactionCount} />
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
  const me = useFrom() === 'me', led = useContext(LedContext)
  return <Text style={{ paddingTop: me && led ? space[50] : space[100], paddingLeft: led ? space[200] : me ? space[250] : space[400], paddingRight: space[700] }}>{children}</Text>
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
```
