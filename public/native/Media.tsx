import { useId, type ReactNode } from 'react'
import { Image, Pressable, View, type ImageSourcePropType } from 'react-native'
import Svg, { Defs, LinearGradient, Path, Rect, Stop } from 'react-native-svg'
import { useHold } from './Bubble'
import { Icon } from './Icon'
import { Text } from './Text'
import { useTheme } from './theme'
import { radius, space } from './tokens'

export type MediaProps = {
  /** One picture fills the bubble. From four on, they sit in a grid of two by two. */
  sources: ImageSourcePropType[]
  /** What the pictures show. Read by screen readers. */
  label: string
  /** How many more there are, on top of the last one. */
  more?: number
  /** The length of a video, such as 0:10. */
  video?: string
  height?: number
  onPress?: () => void
  /** The words under the picture. */
  children?: ReactNode
}

/** Photos and videos. They almost touch the edge of the bubble. */
export function Media({ sources, label, more = 0, video, height = 242, onPress, children }: MediaProps) {
  const theme = useTheme()
  const hold = useHold()
  const grid = sources.length > 3
  return (
    <View style={{ width: '100%', minWidth: 200 }}>
      <Pressable role="button" aria-label={video ? `Play the video: ${label}` : label} onPress={onPress} {...hold} style={{ margin: space[100], marginBottom: children ? 0 : space[50], borderRadius: radius[800], overflow: 'hidden' }}>
        {grid
          ? (
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 2 }}>
              {sources.slice(0, 4).map((source, i) => (
                <View key={i} style={{ flexGrow: 1, flexBasis: '48%', aspectRatio: 1, borderRadius: radius[500], overflow: 'hidden', backgroundColor: theme.surface.neutralSurfaceWhite }}>
                  <Image source={source} resizeMode="cover" style={{ width: '100%', height: '100%' }} />
                  {i === 3 && more > 0 && <View style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.surface.surfaceSpeed }}><Text variant="paragraph2x" color={theme.text.defaultNeutralTextWhite}>+{more}</Text></View>}
                </View>
              ))}
            </View>
          )
          : (
            <View style={{ height, backgroundColor: theme.surface.neutralSurfaceWhite }}>
              <Image source={sources[0]} resizeMode="cover" style={{ width: '100%', height }} />
              {video && (
                <>
                  <Shade />
                  <View style={{ position: 'absolute', top: height / 2 - 20, left: '50%', marginLeft: -20, width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.surface.videoPlayer }}>
                    <Svg width={20} height={20} viewBox="0 0 24 24"><Path d="M5.5 4.2C5.5 3.42 6.34 2.94 7.01 3.33L20.5 11.13C21.17 11.52 21.17 12.48 20.5 12.87L7.01 20.67C6.34 21.06 5.5 20.58 5.5 19.8Z" fill={theme.icon.defaultVideoPlayer} /></Svg>
                  </View>
                  <View style={{ position: 'absolute', left: 8, bottom: 6, flexDirection: 'row', alignItems: 'center', gap: space[100] }}>
                    <Icon name="video-filled" size={14} color={theme.icon.defaultVideoText} /><Text variant="paragraph2Xs" color={theme.text.defaultVideo} style={{ textShadowColor: 'rgba(0, 0, 0, 0.45)', textShadowOffset: { width: 0, height: 0 }, textShadowRadius: 3 }}>{video}</Text>
                  </View>
                </>
              )}
            </View>
          )}
      </Pressable>
      {children}
    </View>
  )
}
Media.leads = true
Media.frame = 250

/** Just enough shade to read the length of a video. It eases in, so there is no line where it starts. */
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

/** A sticker has no bubble. Its time sits under it. */
export function Sticker({ source, label, time }: { source: ImageSourcePropType; label: string; time: string }) {
  const theme = useTheme()
  return (
    <View style={{ width: 124, gap: space[50] }}>
      <Image source={source} aria-label={label} resizeMode="contain" style={{ width: 124, height: 125 }} />
      <View style={{ alignSelf: 'flex-end', paddingVertical: space[50], paddingHorizontal: space[150], borderRadius: radius[600], backgroundColor: theme.surface.messageBubbleFriendBg }}><Text variant="paragraph2Xs" color={theme.text.defaultOtherMainSecondary}>{time}</Text></View>
    </View>
  )
}
