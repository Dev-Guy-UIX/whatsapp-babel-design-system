# Attachment

One card for documents, links, events, calls and contacts.

- Level: molecules
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4147-28010 ("Message-bubble, Document", 140 variants)
- Source: https://babel.ulrich-uix.dev/native/Attachment.tsx
- Needs: Avatar, Bubble, Icon, Text, TextButton, theme, tokens

## Use it

Give it an icon or a picture, a title, and the facts that help someone decide to open it.

## Avoid

Do not make a new card for a new kind of file.

## Example

```tsx
<Bubble>
  <Attachment title="Price list" details={['2 pages', '1.5 MB', 'PDF']} />
  <BubbleFooter time="10:20" />
</Bubble>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| icon | `IconName` |  | The round icon on the left, used by calls and events. |
| image | `ImageSourcePropType` |  |  |
| title (required) | `string` |  |  |
| details | `string[]` | `[]` | Short facts, separated by a dot: 2 pages, 1.5 MB, PDF. |
| description | `string` |  |  |
| link | `string` |  | The address of a link. The picture moves to the left. |
| large | `boolean` |  | For a link with a good picture: it goes on top, over the whole card. |
| contact | `boolean` |  | A person: a large face, and the buttons side by side. |
| actions | `{ label: string; icon?: IconName; onPress?: () => void }[]` | `[]` | Buttons under the card. |
| width | `number` |  |  |
| onPress | `() => void` |  |  |
| children | `ReactNode` |  | Goes inside the card. An event keeps its time there. |

## Tokens

- `theme.text.defaultOtherMainSecondary` is Mapped / Text/Default/other-main-Secondary in Figma
- `theme.surface.primaryMessageBubbleMeReplyBg` is Mapped / Surface/Primary/Message-Bubble-me-reply-bg in Figma
- `theme.surface.messageBubbleFriendReplyBg` is Mapped / Surface/Message-Bubble-frend-Reply-bg in Figma
- `theme.border.onColorButtonLinesMe` is Mapped / Borders/On-Color/button-lines-me in Figma
- `theme.border.onColorButtonLinesFriend` is Mapped / Borders/On-Color/button-lines-friend in Figma
- `theme.icon.defaultSecondary` is Mapped / Icon/Default/Secondary in Figma
- `theme.surface.neutralSurfaceWhite` is Mapped / Surface/Neutral-Surface-white in Figma
- `theme.surface.eventIconMe` is Mapped / Surface/Event-icon-me in Figma
- `theme.surface.messageBubbleFriendBg` is Mapped / Surface/Message-Bubble-fried-bg in Figma
- `theme.icon.defaultOtherMainSecondary` is Mapped / Icon/Default/other-main-Secondary in Figma
- `theme.icon.onColorNeutralSurfaceDark` is Mapped / Icon/On-Color/Neutral-Surface-dark in Figma
- `theme.text.defaultOnColorBg` is Mapped / Text/Default/On-Color-bg in Figma
- `theme.text.defaultTertiary` is Mapped / Text/Default/Tetiary in Figma
- `type.paragraph2Xs` is Font/Paragraph/Paragraph/2Xs in Figma
- `type.paragraphMd` is Font/Paragraph/Paragraph/Md in Figma
- `type.textXsSemiBold` is Font/Text/Text Xs/Semi-Bold in Figma
- `type.paragraphXs` is Font/Paragraph/Paragraph/Xs in Figma
- `radius.800` is Alias / Border-Radius / 800 in Figma
- `radius.inset` is Alias / Border-Radius / inset in Figma

## Source

```tsx
import type { ReactNode } from 'react'
import { Image, Pressable, View, type ImageSourcePropType } from 'react-native'
import { Avatar } from './Avatar'
import { useFrom, useHold } from './Bubble'
import { Icon, type IconName } from './Icon'
import { Text } from './Text'
import { TextButton } from './TextButton'
import { useTheme } from './theme'
import { borderWidth, radius, space } from './tokens'

export type AttachmentProps = {
  /** The round icon on the left, used by calls and events. */
  icon?: IconName
  image?: ImageSourcePropType
  title: string
  /** Short facts, separated by a dot: 2 pages, 1.5 MB, PDF. */
  details?: string[]
  description?: string
  /** The address of a link. The picture moves to the left. */
  link?: string
  /** For a link with a good picture: it goes on top, over the whole card. */
  large?: boolean
  /** A person: a large face, and the buttons side by side. */
  contact?: boolean
  /** Buttons under the card. */
  actions?: { label: string; icon?: IconName; onPress?: () => void }[]
  width?: number
  onPress?: () => void
  /** Goes inside the card. An event keeps its time there. */
  children?: ReactNode
}

/** One card for documents, links, calls, events and contacts. In Figma these are nine separate types. */
export function Attachment({ icon, image, title, details = [], description, link, large, contact, actions = [], width, onPress, children }: AttachmentProps) {
  const theme = useTheme()
  const hold = useHold()
  const me = useFrom() === 'me'
  const quiet = theme.text.defaultOtherMainSecondary
  /* Events, documents and links are a rounded card inside the bubble, with the same thin edge all around. A call reaches the edges. */
  const event = actions.length > 0 && !contact, inset = event || !icon, beside = Boolean(link) && !large
  const card = me ? theme.surface.primaryMessageBubbleMeReplyBg : theme.surface.messageBubbleFriendReplyBg
  const line = me ? theme.border.onColorButtonLinesMe : theme.border.onColorButtonLinesFriend
  const facts = details.map((detail, i) => (
    <View key={detail} style={{ flexDirection: 'row', alignItems: 'center', gap: space[100] }}>
      {i > 0 && <View style={{ width: 3, height: 3, borderRadius: 2, backgroundColor: theme.icon.defaultSecondary }} />}
      <Text variant="paragraph2Xs" color={quiet}>{detail}</Text>
    </View>
  ))
  return (
    <View style={{ width: width ?? (contact ? 250 : link ? (large ? 242 : 236) : event ? 226 : icon ? 144 : 172), maxWidth: '100%', marginBottom: actions.length ? -space[100] : 0 }}>
      {contact ? (
        <Pressable role="button" onPress={onPress} {...hold} style={{ flexDirection: 'row', alignItems: 'center', gap: space[200], paddingTop: space[200], paddingHorizontal: space[200] }}>
          <Avatar name={title} source={image} size={48} />
          <Text variant="paragraphMd" numberOfLines={1} style={{ flex: 1 }}>{title}</Text>
          <Icon name="chevron-right-outline" size={12} color={theme.icon.defaultSecondary} />
        </Pressable>
      ) : (
        <Pressable role="button" onPress={onPress} {...hold} style={{ margin: inset ? space[100] : 0, marginBottom: event || (inset && me) ? space[100] : 0, borderRadius: inset ? radius[800] : 0, borderTopRightRadius: inset || !me ? radius[inset ? 800 : 1000] : 0, borderTopLeftRadius: inset || me ? radius[inset ? 800 : 1000] : 0, overflow: 'hidden', flexDirection: beside ? 'row' : 'column', backgroundColor: card }}>
          {image && <Image source={image} resizeMode="cover" style={beside ? { width: 64, minHeight: 62, height: 'auto' } : { width: '100%', height: 'auto', aspectRatio: link ? 1.6 : 2.4 }} />}
          <View style={{ flexGrow: 1, flexShrink: 1, flexDirection: 'row', alignItems: event ? 'flex-start' : 'center', gap: event ? space[150] : space[200], paddingTop: space[200], paddingBottom: icon || inset ? space[200] : space[100], paddingHorizontal: icon || inset ? space[200] : space[150] }}>
            {icon && (
              <View style={{ width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: !event ? theme.surface.neutralSurfaceWhite : me ? theme.surface.eventIconMe : theme.surface.messageBubbleFriendBg }}>
                <Icon name={icon} size={20} color={event ? theme.icon.defaultOtherMainSecondary : theme.icon.onColorNeutralSurfaceDark} />
              </View>
            )}
            <View style={{ flex: 1, gap: icon ? (event ? space[50] : 0) : space[100] }}>
              <Text variant={event ? 'textXsSemiBold' : 'paragraphXs'} color={event ? theme.text.defaultOnColorBg : theme.text.defaultTertiary}>{title}</Text>
              {description && <Text variant="paragraph2Xs" color={quiet}>{description}</Text>}
              {facts.length > 0 && <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space[100] }}>{facts}</View>}
              {link && (
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: space[100] }}>
                  <Icon name="link-outline" size={14} /><Text variant="paragraph2Xs" numberOfLines={1} color={theme.text.defaultTertiary}>{link}</Text>
                </View>
              )}
            </View>
          </View>
          {event && children && <View style={{ paddingBottom: space[100] }}>{children}</View>}
        </Pressable>
      )}
      {!event && children}
      {actions.length > 0 && (
        <View style={{ flexDirection: contact ? 'row' : 'column', marginTop: space[100] }}>
          {actions.map((action, i) => (
            <View key={action.label} style={{ flexGrow: contact ? 1 : 0, flexBasis: contact ? 0 : 'auto', borderTopWidth: borderWidth[50], borderLeftWidth: contact && i ? borderWidth[50] : 0, borderColor: line }}>
              <TextButton {...action} />
            </View>
          ))}
        </View>
      )}
    </View>
  )
}
Attachment.leads = true
```
