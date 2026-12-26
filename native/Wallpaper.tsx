import { useId } from 'react'
import { View } from 'react-native'
import Svg, { Defs, G, Path, Pattern, Rect } from 'react-native-svg'
import { iconData, type IconName } from './icon-data'
import { useTheme } from './theme'

const doodles: [IconName, number, number, number][] = [
  ['camera-outline', 8, 10, -12], ['heart-outline', 62, 4, 14], ['translate-outline', 112, 16, 0], ['microphone-outline', 34, 52, 10],
  ['chat-outline', 88, 56, -8], ['web-globe-outline', 132, 66, 0], ['calendar-outline', 6, 92, 12], ['star-outline', 60, 98, -14],
  ['paper-clip-outline', 106, 104, 18], ['emoji-smile-outline', 30, 132, 0], ['phone-outline', 82, 138, 8], ['cloud-outline', 128, 132, -6]
]

/** The chat background, drawn with the icons of this library. */
export function Wallpaper() {
  const theme = useTheme()
  const id = useId()
  return (
    <View aria-hidden style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: theme.surface.chatsBg }}>
      <Svg width="100%" height="100%">
        <Defs>
          <Pattern id={id} width={160} height={160} patternUnits="userSpaceOnUse">
            {doodles.map(([name, x, y, turn]) => (
              <G key={name} transform={`translate(${x} ${y}) rotate(${turn} 12 12)`}>
                {iconData[name].map((part, i) => <Path key={i} d={part.d} fill="none" stroke={theme.icon.defaultMain} strokeOpacity={0.07} strokeWidth={1.2} />)}
              </G>
            ))}
          </Pattern>
        </Defs>
        <Rect width="100%" height="100%" fill={`url(#${id})`} />
      </Svg>
    </View>
  )
}
