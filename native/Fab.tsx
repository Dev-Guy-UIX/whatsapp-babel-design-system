import { Pressable, View } from 'react-native'
import { Icon, type IconName } from './Icon'
import { useTheme } from './theme'
import { radius, shadow, space } from './tokens'

export type FabProps = {
  /** What happens on press. Read by screen readers. */
  label: string
  icon?: IconName
  /** main starts a chat. quiet is the smaller one that sits above it. */
  tone?: 'main' | 'quiet'
  onPress?: () => void
}

export function Fab({ label, icon = 'chat-plus-filled', tone = 'main', onPress }: FabProps) {
  const theme = useTheme()
  const main = tone === 'main'
  return (
    <Pressable role="button" aria-label={label} onPress={onPress} hitSlop={main ? 2 : 6}>
      {({ pressed }) => (
        <View style={{ width: main ? 44 : 36, height: main ? 44 : 36, borderRadius: radius[800], padding: space[100], alignItems: 'center', justifyContent: 'center', backgroundColor: main ? theme.surface.primaryDefault : theme.surface.outsideMenuList, boxShadow: shadow.regular, transform: [{ scale: pressed ? 0.94 : 1 }] }}>
          <Icon name={icon} size={main ? 24 : 20} color={main ? theme.icon.onColorDisplay : theme.icon.defaultTertiary} cutout={main ? theme.surface.primaryDefault : theme.surface.outsideMenuList} />
        </View>
      )}
    </Pressable>
  )
}
