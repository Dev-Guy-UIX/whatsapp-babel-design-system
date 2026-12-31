import { useId } from 'react'
import Svg, { ClipPath, Defs, LinearGradient, Path, Stop } from 'react-native-svg'
import { iconData, type IconName } from './icon-data'
import { useTheme } from './theme'

export type { IconName }

/** The Meta AI mark has its own colors, from pink to violet. They belong to Meta AI, so no theme and no color prop changes them. */
export const metaAi = { from: -3.8, to: 23.4, stops: [[0, 'rgb(196, 120, 220)'], [0.46, 'rgb(222, 88, 245)'], [0.81, 'rgb(76, 64, 172)']] as [number, string][] }
export const isMetaAi = (name: IconName) => name.startsWith('meta-ai')

export type IconProps = {
  /** The Figma name and type together: Camera, Outline is camera-outline. */
  name: IconName
  size?: number
  /** Leave it out for the Meta AI mark, which always keeps its own colors. */
  color?: string
  /** The color seen through cut-out parts. Use the surface behind the icon. */
  cutout?: string
  /** Read by screen readers. Leave it out when text beside the icon says the same thing. */
  label?: string
}

export function Icon({ name, size = 20, color, cutout, label }: IconProps) {
  const theme = useTheme()
  const id = useId()
  const brand = isMetaAi(name)
  const ink = brand ? `url(#${id}mark)` : color ?? theme.icon.defaultTertiary
  const parts = iconData[name]
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" role={label ? 'img' : undefined} aria-label={label} aria-hidden={!label}>
      {(brand || parts.some(part => part.clip)) && (
        <Defs>
          {brand && (
            <LinearGradient id={`${id}mark`} gradientUnits="userSpaceOnUse" x1={12} y1={metaAi.from} x2={12} y2={metaAi.to}>
              {metaAi.stops.map(([offset, stop]) => <Stop key={offset} offset={offset} stopColor={stop} />)}
            </LinearGradient>
          )}
          {parts.map((part, i) => part.clip ? <ClipPath key={i} id={`${id}${i}`}><Path d={part.clip} /></ClipPath> : null)}
        </Defs>
      )}
      {parts.map((part, i) => (
        <Path
          key={i}
          d={part.d}
          fill={part.fill === 'color' ? ink : part.fill ? cutout ?? theme.icon.onColorDisplay : 'none'}
          fillRule={part.rule}
          stroke={part.stroke ? ink : undefined}
          strokeWidth={part.width}
          strokeLinecap={part.cap}
          strokeLinejoin={part.join}
          clipPath={part.clip ? `url(#${id}${i})` : undefined}
        />
      ))}
    </Svg>
  )
}
