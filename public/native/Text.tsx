import { Text as NativeText, type TextProps as NativeTextProps } from 'react-native'
import { useTheme } from './theme'
import { type } from './tokens'

export type TextVariant = keyof typeof type

export type TextProps = NativeTextProps & {
  /** A Figma text style, for example paragraphXs or textXsSemiBold. */
  variant?: TextVariant
  color?: string
}

export function Text({ variant = 'paragraphXs', color, style, ...props }: TextProps) {
  const theme = useTheme()
  /* Screen readers on the web need a level. Phones have none and ignore it. */
  const level = props.role === 'heading' ? { 'aria-level': 2 } : null
  return <NativeText {...props} {...level} style={[type[variant], { color: color ?? theme.text.defaultMainText }, style]} />
}
