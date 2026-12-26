import { useId } from 'react'
import Svg, { ClipPath, Defs, Path } from 'react-native-svg'
import { iconData, type IconName } from './icon-data'
import { useTheme } from './theme'

export type { IconName }

export type IconProps = {
  /** The Figma name and type together: Camera, Outline is camera-outline. */
  name: IconName
  size?: number
  color?: string
  /** The color seen through cut-out parts. Use the surface behind the icon. */
  cutout?: string
  /** Read by screen readers. Leave it out when text beside the icon says the same thing. */
  label?: string
}

export function Icon({ name, size = 20, color, cutout, label }: IconProps) {
  const theme = useTheme()
  const id = useId()
  const ink = color ?? theme.icon.defaultTertiary
  const parts = iconData[name]
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" role={label ? 'img' : undefined} aria-label={label} aria-hidden={!label}>
      {parts.some(part => part.clip) && (
        <Defs>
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
