# ReplyQuote

The message you are answering, small, at the top of your answer.

- Level: molecules
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4076-31737 ("Reply content", 50 variants)
- Source: https://babel.ulrich-uix.dev/native/ReplyQuote.tsx
- Needs: Bubble, Icon, Text, theme, tokens

## Use it

First thing inside a Bubble.

## Avoid

Do not quote more than two lines.

## Example

```tsx
<ReplyQuote name="You" text="Can you do CIF Lagos?" onPress={jumpToMessage} />
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| name (required) | `string` |  | Who wrote the message being answered. You takes the theme color, everyone else the second color. |
| text (required) | `string` |  |  |
| icon | `IconName` |  |  |
| hint | `boolean` |  | The message has no words of its own, such as a photo to open once. |
| image | `ImageSourcePropType` |  | The photo, video or sticker being answered. It fills the right end of the quote. |
| onPress | `() => void` |  | Jumps to the message being answered. |

## Tokens

- `theme.surface.primaryMessageBubbleMeReplyBg` is Mapped / Surface/Primary/Message-Bubble-me-reply-bg in Figma
- `theme.surface.messageBubbleFriendReplyBg` is Mapped / Surface/Message-Bubble-frend-Reply-bg in Figma
- `theme.icon.secondaryReplyFriendToMe` is Mapped / Icon/Secondary/Reply-friend-to-me in Figma
- `theme.icon.secondaryReplyFriend` is Mapped / Icon/Secondary/Reply-friend in Figma
- `theme.text.secondaryReplyFriendToMe` is Mapped / Text/Secondary/Reply-friend-to-me in Figma
- `theme.text.secondaryReplyFriend` is Mapped / Text/Secondary/Reply-friend in Figma
- `theme.icon.defaultOtherMainSecondary` is Mapped / Icon/Default/other-main-Secondary in Figma
- `theme.text.defaultOtherMainSecondary` is Mapped / Text/Default/other-main-Secondary in Figma
- `type.paragraph2Xs` is Font/Paragraph/Paragraph/2Xs in Figma
- `type.paragraphXs` is Font/Paragraph/Paragraph/Xs in Figma
- `radius.800` is Alias / Border-Radius / 800 in Figma

## Source

```tsx
import { Image, Pressable, View, type ImageSourcePropType } from 'react-native'
import { useFrom } from './Bubble'
import { Icon, type IconName } from './Icon'
import { Text } from './Text'
import { useTheme } from './theme'
import { radius, space } from './tokens'

export type ReplyQuoteProps = {
  /** Who wrote the message being answered. You takes the theme color, everyone else the second color. */
  name: string
  text: string
  icon?: IconName
  /** The message has no words of its own, such as a photo to open once. */
  hint?: boolean
  /** The photo, video or sticker being answered. It fills the right end of the quote. */
  image?: ImageSourcePropType
  /** Jumps to the message being answered. */
  onPress?: () => void
}

export function ReplyQuote({ name, text, icon, hint, image, onPress }: ReplyQuoteProps) {
  const theme = useTheme()
  const from = useFrom()
  const you = name === 'You'
  return (
    <Pressable role="button" onPress={onPress} disabled={!onPress} style={{ flexDirection: 'row', margin: space[100], marginBottom: 0, borderRadius: radius[800], overflow: 'hidden', backgroundColor: from === 'me' ? theme.surface.primaryMessageBubbleMeReplyBg : theme.surface.messageBubbleFriendReplyBg }}>
      <View style={{ width: 4, backgroundColor: you ? theme.icon.secondaryReplyFriendToMe : theme.icon.secondaryReplyFriend }} />
      <View style={{ flexShrink: 1, flexGrow: image ? 1 : 0, gap: space[50], paddingVertical: space[150], paddingLeft: space[100], paddingRight: space[200] }}>
        <Text variant="paragraph2Xs" color={you ? theme.text.secondaryReplyFriendToMe : theme.text.secondaryReplyFriend}>{name}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: space[50] }}>
          {icon && <Icon name={icon} size={hint ? 16 : 12} color={theme.icon.defaultOtherMainSecondary} />}
          <Text variant={hint ? 'paragraphXs' : 'paragraph2Xs'} numberOfLines={2} color={theme.text.defaultOtherMainSecondary} style={{ flexShrink: 1, fontStyle: hint ? 'italic' : 'normal', paddingRight: hint ? 3 : 0 }}>{text}</Text>
        </View>
      </View>
      {image && <Image source={image} aria-hidden resizeMode="cover" style={{ width: 42, height: 'auto', minHeight: 42, alignSelf: 'stretch' }} />}
    </Pressable>
  )
}
ReplyQuote.leads = true
```
