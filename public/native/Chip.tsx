import { Pressable } from 'react-native'
import { Text } from './Text'
import { useTheme } from './theme'
import { borderWidth, radius, space } from './tokens'

export type ChipProps = { label: string; selected?: boolean; onPress?: () => void }

export function Chip({ label, selected = false, onPress }: ChipProps) {
  const theme = useTheme()
  return (
    <Pressable
      role="button"
      aria-pressed={selected}
      onPress={onPress}
      hitSlop={{ top: 14, bottom: 14 }}
      android_ripple={{ color: theme.surface.primaryDefaultOutsideTag }}
      style={{
        paddingVertical: space[100],
        paddingHorizontal: space[250],
        borderRadius: radius.round,
        borderWidth: borderWidth[50],
        borderColor: selected ? theme.border.primaryDefaultTagBorder : theme.border.defaultOtherMain,
        backgroundColor: selected ? theme.surface.primaryDefaultOutsideTag : 'transparent'
      }}
    >
      <Text variant="paragraph2Xs" color={selected ? theme.text.primaryMain : theme.text.defaultOtherMainSecondary}>{label}</Text>
    </Pressable>
  )
}
