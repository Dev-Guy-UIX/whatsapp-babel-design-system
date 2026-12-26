import { Pressable } from 'react-native'
import { Icon, type IconName } from './Icon'
import { Text } from './Text'
import { useTheme } from './theme'
import { radius, space } from './tokens'

export type TextButtonProps = { label: string; icon?: IconName; onPress?: () => void; disabled?: boolean }

export function TextButton({ label, icon, onPress, disabled }: TextButtonProps) {
  const theme = useTheme()
  const color = disabled ? theme.text.disabledDefault : theme.text.primaryDefault
  return (
    <Pressable
      role="button"
      onPress={onPress}
      disabled={disabled}
      hitSlop={6}
      android_ripple={{ color: theme.surface.primaryDefaultOutsideTag }}
      style={({ pressed }) => ({ minHeight: 36, flexDirection: 'row', gap: space[50], alignItems: 'center', justifyContent: 'center', paddingVertical: space[250], paddingHorizontal: space[400], borderRadius: radius[600], opacity: pressed ? 0.6 : 1 })}
    >
      <Text color={color}>{label}</Text>
      {icon && <Icon name={icon} size={12} color={color} />}
    </Pressable>
  )
}
