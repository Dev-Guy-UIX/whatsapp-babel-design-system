# Bubble

The shell around every message: side, color, corners, tail, shadow. You choose what goes inside.

- Level: molecules
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4110-25729 ("Message-bubble", 344 variants)
- Source: https://babel.ulrich-uix.dev/native/Bubble.tsx
- Needs: Avatar, Icon, LanguageBadge, MessageStatus, Reactions, Text, theme, tokens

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
| sender | `{ name: string; role?: string; source?: ImageSourcePropType }` |  | In a group: who is speaking. Their face sits beside the bubble, their name on top of it. |
| onRetry | `() => void` |  | Something went wrong. Shows a button beside the bubble. |
| onLongPress | `() => void` |  |  |
| width | `number` |  |  |
| bare | `boolean` |  | Only the content, without a bubble around it. For stickers. |
| children (required) | `ReactNode` |  |  |

## Tokens

- `theme.surface.primaryMessageBubbleMeBg` is Mapped / Surface/Primary/Message-Bubble-me-bg in Figma
- `theme.surface.messageBubbleFriendBg` is Mapped / Surface/Message-Bubble-fried-bg in Figma
- `theme.icon.secondaryLoadingMessage` is Mapped / Icon/Secondary/Loading-message in Figma
- `theme.text.defaultOtherMainSecondary` is Mapped / Text/Default/other-main-Secondary in Figma
- `theme.icon.errorDefault` is Mapped / Icon/Error/Default in Figma
- `theme.icon.defaultOtherMainSecondary` is Mapped / Icon/Default/other-main-Secondary in Figma
- `type.paragraph2Xs` is Font/Paragraph/Paragraph/2Xs in Figma
- `shadow.bubble` is Shadow/Bubble chat bubble in Figma
- `radius.1000` is Alias / Border-Radius / 1000 in Figma
- `radius.700` is Alias / Border-Radius / 700 in Figma

## Source

```tsx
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
/* True when nothing sits above the first part: no name, no quote. A picture then starts at the very top. */
const TopContext = createContext(false)
export const useAtTop = () => useContext(TopContext)
/* What a part says about itself: how wide its picture is, and whether the words after it move to the left. */
type Part = { frame?: number; leads?: boolean }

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
  /* A sticker has no bubble, so only the name above it can have a tail. */
  const tail = !grouped && (!bare || Boolean(sender))
  const parts = Children.toArray(children), first = parts[0]
  /* A picture decides how wide its bubble is. The words wrap under it, so it always reaches both sides. */
  const frame = parts.map(part => isValidElement(part) ? (part.type as Part).frame : undefined).find(Boolean)
  const led = isValidElement(first) && Boolean((first.type as Part).leads)
  const named = Boolean(sender) && !grouped
  /* A photo that carries its own time is the last thing in the bubble, and reaches the bottom too. */
  const last = parts.at(-1), full = isValidElement<{ time?: string; children?: ReactNode }>(last) && Boolean((last.type as Part).frame) && Boolean(last.props.time) && !last.props.children
  return (
    <FromContext.Provider value={from}>
      <View style={{ maxWidth: (onRetry ? 304 : 276) + (sender ? 27 : 0), alignSelf: me ? 'flex-end' : 'flex-start', flexDirection: me ? 'row-reverse' : 'row', alignItems: 'center', gap: space[200], marginLeft: me ? 0 : 4, marginBottom: reaction ? 20 : 0 }}>
        {sender && <View style={{ width: 20, alignSelf: 'flex-start', marginRight: -1 }}>{!grouped && <Avatar name={sender.name} source={sender.source} size={20} />}</View>}
        <View style={{ flexShrink: 1 }}>
          {tail && <Tail me={me} fill={fill} width={7} />}
          <Pressable
            onLongPress={onLongPress}
            delayLongPress={320}
            /* On a computer, a right click does the same. */
            {...(onLongPress ? { onContextMenu: (event: { preventDefault: () => void }) => { event.preventDefault(); onLongPress() } } as object : null)}
            style={bare ? null : { width: width ?? frame, minWidth: 100, maxWidth: '100%', paddingBottom: full ? 0 : space[100], overflow: frame ? 'hidden' : 'visible', backgroundColor: fill, boxShadow: shadow.bubble, borderTopLeftRadius: me || grouped ? round : 0, borderTopRightRadius: me && !grouped ? 0 : round, borderBottomLeftRadius: round, borderBottomRightRadius: round }}
          >
            {sender && named && bare && (
              <View style={{ alignSelf: 'flex-start', marginBottom: space[50], paddingVertical: space[100], paddingHorizontal: space[200], backgroundColor: fill, boxShadow: shadow.bubble, borderRadius: radius[700], borderTopLeftRadius: 0 }}>
                <Text variant="paragraph2Xs" numberOfLines={1} color={theme.icon.secondaryLoadingMessage}>{sender.name}</Text>
              </View>
            )}
            {sender && named && !bare && (
              <View style={{ gap: space[50], paddingTop: space[150], paddingHorizontal: space[200] }}>
                <Text variant="paragraph2Xs" numberOfLines={1} color={theme.icon.secondaryLoadingMessage}>{sender.name}</Text>
                {sender.role && <Text variant="paragraph2Xs" numberOfLines={1} color={theme.text.defaultOtherMainSecondary}>{sender.role}</Text>}
              </View>
            )}
            <GroupContext.Provider value={Boolean(sender)}><TopContext.Provider value={!named && isValidElement(first) && Boolean((first.type as Part).frame)}><LedContext.Provider value={led}><HoldContext.Provider value={onLongPress}>{children}</HoldContext.Provider></LedContext.Provider></TopContext.Provider></GroupContext.Provider>
          </Pressable>
          {tail && <Tail me={me} fill={fill} width={6} />}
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

/* Drawn twice. In front, it ends exactly where the bubble starts, so it never cuts into a picture that reaches the edge.
   Behind, it goes 1 further, so no gap can show between the two. */
function Tail({ me, fill, width }: { me: boolean; fill: string; width: 6 | 7 }) {
  return (
    <View aria-hidden style={{ position: 'absolute', top: 0, [me ? 'right' : 'left']: -6, pointerEvents: 'none', transform: [{ scaleX: me ? -1 : 1 }] }}>
      <Svg width={width} height={9} viewBox={`0 0 ${width} 9`}><Path d="M7 0H1.5C0.3 0 -0.3 1.3 0.4 2.2L6 8.7H7V0Z" fill={fill} /></Svg>
    </View>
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
```
