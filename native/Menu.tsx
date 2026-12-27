import { Pressable, View } from 'react-native'
import { Icon, type IconName } from './Icon'
import { Text } from './Text'
import { useTheme } from './theme'
import { borderWidth, radius, space } from './tokens'

export type MenuItem = {
  label: string
  icon?: IconName
  /** Draws a line above, to set the last action apart. */
  separated?: boolean
  onPress?: () => void
}

export function Menu({ items, label }: { items: MenuItem[]; label: string }) {
  const theme = useTheme()
  return (
    <View role="menu" aria-label={label} style={{ minWidth: 160, alignSelf: 'flex-start', paddingVertical: space[200], borderRadius: radius[700], backgroundColor: theme.surface.outsideMenuList, boxShadow: '0px 4px 6px 1px rgba(0, 0, 0, 0.1)' }}>
      {items.map(item => (
        <Pressable key={item.label} role="menuitem" onPress={item.onPress} android_ripple={{ color: theme.surface.outsideBgTransparent }} style={({ pressed }) => ({ minHeight: 40, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: space[600], paddingHorizontal: space[300], borderTopWidth: item.separated ? borderWidth[50] : 0, borderColor: theme.border.onColorSecondary, backgroundColor: pressed ? theme.surface.inputOutside : 'transparent' })}>
          <Text color={theme.text.defaultOnColorBg}>{item.label}</Text>
          {item.icon && <Icon name={item.icon} size={18} />}
        </Pressable>
      ))}
    </View>
  )
}
