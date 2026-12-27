import { useState } from 'react'
import { Image, View } from 'react-native'
import { useTheme } from './theme'

/* The picture and the numbers of Background chat in Figma: a 540 by 981 tile at 73.846%, 10% visible, blended with Difference. */
const doodle = require('./chat-doodle.png')
const tile = { width: 540 * 0.73846, height: 981 * 0.73846 }

/** The chat background. Difference darkens the drawings in light mode and lightens them in dark mode. */
export function Wallpaper() {
  const theme = useTheme()
  const [size, setSize] = useState<{ width: number; height: number }>(tile)
  const across = Math.ceil(size.width / tile.width), down = Math.ceil(size.height / tile.height)
  return (
    <View aria-hidden onLayout={event => setSize(event.nativeEvent.layout)} style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, overflow: 'hidden', isolation: 'isolate', pointerEvents: 'none', backgroundColor: theme.surface.chatsBg }}>
      {Array.from({ length: across * down }, (_, i) => (
        <Image key={i} source={doodle} style={{ position: 'absolute', left: (i % across) * tile.width, top: Math.floor(i / across) * tile.height, ...tile, opacity: 0.1, mixBlendMode: 'difference' }} />
      ))}
    </View>
  )
}
