import { useId } from 'react'
import { View } from 'react-native'
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg'

/** What scrolls behind a floating bar disappears into its color. */
export function Fade({ color, height, from = 0, to = 1 }: { color: string; height: number; from?: number; to?: number }) {
  const id = useId()
  return (
    <View aria-hidden style={{ position: 'absolute', right: 0, bottom: 0, left: 0, height, pointerEvents: 'none' }}>
      <Svg width="100%" height={height}>
        <Defs><LinearGradient id={id} x1="0" y1="0" x2="0" y2="1"><Stop offset={from} stopColor={color} stopOpacity={0} /><Stop offset={to} stopColor={color} stopOpacity={1} /></LinearGradient></Defs>
        <Rect width="100%" height={height} fill={`url(#${id})`} />
      </Svg>
    </View>
  )
}
