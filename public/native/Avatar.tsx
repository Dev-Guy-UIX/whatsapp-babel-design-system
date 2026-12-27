import { Image, View, type ImageSourcePropType } from 'react-native'
import { Icon } from './Icon'
import { Text } from './Text'
import { useTheme } from './theme'

export type AvatarProps = {
  name: string
  source?: ImageSourcePropType
  size?: 24 | 32 | 40 | 45 | 48
  /** Show Babel in Figma. Off unless a screen needs it. */
  babel?: boolean
}

export function Avatar({ name, source, size = 40, babel }: AvatarProps) {
  const theme = useTheme()
  const initials = name.split(' ').map(word => word[0]).slice(0, 2).join('').toUpperCase()
  return (
    <View role="img" aria-label={babel ? `${name}, Babel is on` : name} style={{ width: size, height: size }}>
      <View style={{ width: size, height: size, borderRadius: size / 2, overflow: 'hidden', alignItems: 'center', justifyContent: 'center', borderWidth: 0.3, borderColor: theme.border.defaultOtherMainLight, backgroundColor: theme.surface.primaryDefaultOutsideTag }}>
        {source
          ? <Image source={source} style={{ width: size, height: size }} />
          : <Text variant={size > 32 ? 'textSmSemiBold' : 'text2XsSemiBold'} color={theme.text.primaryMain}>{initials}</Text>}
      </View>
      {babel && <View style={{ position: 'absolute', left: size - 10, top: size - 14 }}><Icon name="translate-outline" size={16} /></View>}
    </View>
  )
}
