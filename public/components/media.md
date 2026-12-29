# Media

Photos, videos and stickers. A picture reaches every edge of its bubble.

- Level: molecules
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4111-27091 ("Media", 6 variants)
- Source: https://babel.ulrich-uix.dev/native/Media.tsx
- Needs: Bubble, Icon, MessageStatus, Text, theme, tokens

## Use it

Inside a Bubble, with a caption that Babel can translate. One picture without words carries its own time.

## Avoid

Do not leave out the label. It is the only thing a screen reader can say about a photo.

## Example

```tsx
<Bubble>
  <Media sources={photos} more={4} label="Solar panels and their parts" />
  <BubbleFooter time="14:07" />
</Bubble>

<Bubble from="me">
  <Media sources={[photo]} label="The balcony at sunset" time="14:08" status="read" />
</Bubble>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| sources (required) | `ImageSourcePropType[]` |  | One picture fills the bubble. Two sit on top of each other, three make two and one, and from four on they are two by two. |
| label (required) | `string` |  | What the pictures show. Read by screen readers. |
| more | `number` | `0` | How many more there are, on top of the last one. |
| video | `string` |  | The length of a video, such as 0:10. |
| height | `number` | `242` |  |
| time | `string` |  | For one picture without words: the time sits on the picture, and no BubbleFooter follows. |
| status | `Status` |  | Only for your own messages, beside the time. |
| onPress | `() => void` |  |  |
| children | `ReactNode` |  | The words under the picture. |

## Tokens

- `theme.surface.neutralSurfaceWhite` is Mapped / Surface/Neutral-Surface-white in Figma
- `theme.surface.surfaceSpeed` is Mapped / Surface/Surface-speed in Figma
- `theme.text.defaultNeutralTextWhite` is Mapped / Text/Default/Neutral-text-white in Figma
- `theme.surface.videoPlayer` is Mapped / Surface/Video-player in Figma
- `theme.icon.defaultVideoPlayer` is Mapped / Icon/Default/Video-Player in Figma
- `theme.icon.defaultVideoText` is Mapped / Icon/Default/Video-text in Figma
- `theme.text.defaultVideo` is Mapped / Text/Default/Video in Figma
- `theme.surface.primaryMessageBubbleMeBg` is Mapped / Surface/Primary/Message-Bubble-me-bg in Figma
- `theme.surface.messageBubbleFriendBg` is Mapped / Surface/Message-Bubble-fried-bg in Figma
- `theme.text.defaultOtherMainSecondary` is Mapped / Text/Default/other-main-Secondary in Figma
- `type.paragraph2x` is Font/Paragraph/Paragraph/2X in Figma
- `type.paragraph2Xs` is Font/Paragraph/Paragraph/2Xs in Figma
- `shadow.bubble` is Shadow/Bubble chat bubble in Figma
- `radius.700` is Alias / Border-Radius / 700 in Figma

## Source

```tsx
import { useId, type ReactNode } from 'react'
import { Image, Pressable, View, type ImageSourcePropType } from 'react-native'
import Svg, { Defs, LinearGradient, Path, RadialGradient, Rect, Stop } from 'react-native-svg'
import { useAtTop, useFrom, useHold } from './Bubble'
import { Icon } from './Icon'
import { MessageStatus, type Status } from './MessageStatus'
import { Text } from './Text'
import { useTheme } from './theme'
import { radius, shadow, space } from './tokens'

export type MediaProps = {
  /** One picture fills the bubble. Two sit on top of each other, three make two and one, and from four on they are two by two. */
  sources: ImageSourcePropType[]
  /** What the pictures show. Read by screen readers. */
  label: string
  /** How many more there are, on top of the last one. */
  more?: number
  /** The length of a video, such as 0:10. */
  video?: string
  height?: number
  /** For one picture without words: the time sits on the picture, and no BubbleFooter follows. */
  time?: string
  /** Only for your own messages, beside the time. */
  status?: Status
  onPress?: () => void
  /** The words under the picture. */
  children?: ReactNode
}

/** Photos and videos. They reach the edges of the bubble, and the bubble cuts their corners. */
export function Media({ sources, label, more = 0, video, height = 242, time, status, onPress, children }: MediaProps) {
  const theme = useTheme()
  const hold = useHold()
  const atTop = useAtTop(), me = useFrom() === 'me'
  const shown = sources.slice(0, 4)
  /* How much of the row each picture takes. */
  const wide = (i: number) => shown.length === 2 || (shown.length === 3 && i === 2)
  const onPicture = Boolean(time) && !children && shown.length === 1
  return (
    <View style={{ width: '100%', minWidth: 200 }}>
      <Pressable role="button" aria-label={video ? `Play the video: ${label}` : label} onPress={onPress} {...hold} style={{ marginTop: atTop ? 0 : space[100], marginBottom: me && !onPicture ? space[100] : 0 }}>
        {shown.length > 1
          ? (
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 2 }}>
              {shown.map((source, i) => (
                <View key={i} style={{ flexGrow: 1, flexBasis: wide(i) ? '100%' : '48%', aspectRatio: wide(i) ? 2 : 1, overflow: 'hidden', backgroundColor: theme.surface.neutralSurfaceWhite }}>
                  <Image source={source} resizeMode="cover" style={{ width: '100%', height: '100%' }} />
                  {i === shown.length - 1 && more > 0 && <View style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.surface.surfaceSpeed }}><Text variant="paragraph2x" color={theme.text.defaultNeutralTextWhite}>+{more}</Text></View>}
                </View>
              ))}
            </View>
          )
          : (
            <View style={{ height, backgroundColor: theme.surface.neutralSurfaceWhite }}>
              <Image source={sources[0]} resizeMode="cover" style={{ width: '100%', height }} />
              {video && <Shade />}{onPicture && <CornerShade />}
              {video && (
                <>
                  <View style={{ position: 'absolute', top: height / 2 - 20, left: '50%', marginLeft: -20, width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.surface.videoPlayer }}>
                    <Svg width={20} height={20} viewBox="0 0 24 24"><Path d="M5.5 4.2C5.5 3.42 6.34 2.94 7.01 3.33L20.5 11.13C21.17 11.52 21.17 12.48 20.5 12.87L7.01 20.67C6.34 21.06 5.5 20.58 5.5 19.8Z" fill={theme.icon.defaultVideoPlayer} /></Svg>
                  </View>
                  <View style={{ position: 'absolute', left: 10, bottom: 6, height: 16, flexDirection: 'row', alignItems: 'center', gap: space[100] }}>
                    <Icon name="video-filled" size={14} color={theme.icon.defaultVideoText} /><Text variant="paragraph2Xs" color={theme.text.defaultVideo} style={legible}>{video}</Text>
                  </View>
                </>
              )}
              {onPicture && (
                <View style={{ position: 'absolute', right: 10, bottom: 6, height: 16, flexDirection: 'row', alignItems: 'center', gap: space[50] }}>
                  <Text variant="paragraph2Xs" color={theme.text.defaultVideo} style={legible}>{time}</Text>
                  {status && <MessageStatus status={status} color={theme.icon.defaultVideoText} />}
                </View>
              )}
            </View>
          )}
      </Pressable>
      {children}
    </View>
  )
}
Media.leads = true
Media.frame = 242

const legible = { textShadowColor: 'rgba(0, 0, 0, 0.45)', textShadowOffset: { width: 0, height: 0 }, textShadowRadius: 3 }

/** Just enough shade to read the time, and the length of a video. It eases in, so there is no line where it starts. */
function Shade() {
  const id = useId()
  return (
    <View aria-hidden style={{ position: 'absolute', right: 0, bottom: 0, left: 0, height: 84, pointerEvents: 'none' }}>
      <Svg width="100%" height={84}>
        <Defs><LinearGradient id={id} x1="0" y1="0" x2="0" y2="1">{[0, 0.02, 0.07, 0.15, 0.26, 0.38, 0.48].map((opacity, i) => <Stop key={i} offset={i / 6} stopColor="rgb(0, 0, 0)" stopOpacity={opacity} />)}</LinearGradient></Defs>
        <Rect width="100%" height={84} fill={`url(#${id})`} />
      </Svg>
    </View>
  )
}

/** The same for a photo, only in the corner where the time is, so the photo stays as it was taken. */
function CornerShade() {
  const id = useId()
  return (
    <View aria-hidden style={{ position: 'absolute', right: 0, bottom: 0, width: 155, height: 71, pointerEvents: 'none' }}>
      <Svg width={155} height={71}>
        <Defs><RadialGradient id={id} cx="1" cy="1" r="1" fx="1" fy="1">{[0.6, 0.55, 0.42, 0.26, 0.12, 0.03, 0].map((opacity, i) => <Stop key={i} offset={i / 6} stopColor="rgb(0, 0, 0)" stopOpacity={opacity} />)}</RadialGradient></Defs>
        <Rect width={155} height={71} fill={`url(#${id})`} />
      </Svg>
    </View>
  )
}

export type StickerProps = {
  source: ImageSourcePropType
  label: string
  /** Its own small time, under the sticker. Leave it out inside a bubble, where a BubbleFooter has it. */
  time?: string
  status?: Status
}

/** A sticker has no bubble, unless it answers a message. Then it sits in the middle, under the quote. */
export function Sticker({ source, label, time, status }: StickerProps) {
  const theme = useTheme()
  const me = useFrom() === 'me'
  if (!time) return <Image source={source} aria-label={label} resizeMode="contain" style={{ width: 124, height: 125, alignSelf: 'center', marginTop: space[100], marginBottom: me ? space[100] : 0, marginHorizontal: space[400] }} />
  return (
    <View style={{ width: 124, gap: space[50] }}>
      <Image source={source} aria-label={label} resizeMode="contain" style={{ width: 124, height: 125 }} />
      <View style={{ alignSelf: 'flex-end', minHeight: 20, flexDirection: 'row', alignItems: 'center', gap: space[50], paddingVertical: space[50], paddingHorizontal: space[150], borderRadius: radius[700], backgroundColor: me ? theme.surface.primaryMessageBubbleMeBg : theme.surface.messageBubbleFriendBg, boxShadow: shadow.bubble }}>
        <Text variant="paragraph2Xs" color={theme.text.defaultOtherMainSecondary}>{time}</Text>
        {status && <MessageStatus status={status} />}
      </View>
    </View>
  )
}
```
