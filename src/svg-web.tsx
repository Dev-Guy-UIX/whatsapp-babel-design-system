/* react-native-svg for the browser. It already speaks SVG, so each component is only the tag. */
import type { CSSProperties, SVGProps } from 'react'

type Props = SVGProps<SVGElement> & { [key: string]: unknown }
const tag = (Name: string) => function SvgTag({ fill, stroke, style, ...props }: Props) {
  /* Colors go through style because they can be CSS variables here. */
  const paint: CSSProperties = { ...(style as CSSProperties), ...(fill ? { fill } : {}), ...(stroke ? { stroke } : {}) }
  const Tag = Name as 'path'
  return <Tag {...(props as SVGProps<SVGPathElement>)} style={paint} />
}
const Root = tag('svg')
export default function Svg(props: Props) { return <Root focusable="false" {...props} style={{ display: 'block', flexShrink: 0, ...(props.style as CSSProperties) }} /> }
export { Svg }
export const Path = tag('path'), G = tag('g'), Rect = tag('rect'), Circle = tag('circle'), Defs = tag('defs'), Pattern = tag('pattern'), ClipPath = tag('clipPath'), LinearGradient = tag('linearGradient'), RadialGradient = tag('radialGradient')
export const Stop = ({ stopColor, ...props }: Props) => <stop {...(props as SVGProps<SVGStopElement>)} style={{ stopColor: stopColor as string }} />
