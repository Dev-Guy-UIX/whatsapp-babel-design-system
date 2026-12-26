import { Image, View, type ImageSourcePropType } from 'react-native'
import { Icon, type IconName } from './Icon'
import { Text } from './Text'
import { useTheme } from './theme'

export type AvatarProps = {
  name: string
  source?: ImageSourcePropType
  size?: 24 | 32 | 40 | 45
  /** A small icon on the lower right corner, such as the translate sign when Babel is on. */
  badge?: IconName
}

export function Avatar({ name, source, size = 40, badge }: AvatarProps) {
  const theme = useTheme()
  const initials = name.split(' ').map(word => word[0]).slice(0, 2).join('').toUpperCase()
  const mark = Math.round(size * 0.45)
  return (
    <View role="img" aria-label={name} style={{ width: size, height: size }}>
      <View style={{ width: size, height: size, borderRadius: size / 2, overflow: 'hidden', alignItems: 'center', justifyContent: 'center', backgroundColor: theme.surface.primaryDefaultOutsideTag }}>
        {source
          ? <Image source={source} style={{ width: size, height: size }} />
          : <Text variant={size > 32 ? 'textSmSemiBold' : 'text2XsSemiBold'} color={theme.text.primaryMain}>{initials}</Text>}
      </View>
      {badge && (
        <View style={{ position: 'absolute', right: -4, bottom: -3, width: mark, height: mark, borderRadius: mark / 2, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.surface.outsideBg }}>
          <Icon name={badge} size={mark - 3} />
        </View>
      )}
    </View>
  )
}
