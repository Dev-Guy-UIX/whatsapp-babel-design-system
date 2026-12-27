import { Pressable } from 'react-native'
import { Text } from './Text'
import { useTheme } from './theme'
import { borderWidth, radius, space } from './tokens'

export type ChipProps = { label: string; count?: number; selected?: boolean; onPress?: () => void }

export function Chip({ label, count, selected = false, onPress }: ChipProps) {
  const theme = useTheme()
  return (
    <Pressable
      role="button"
      aria-pressed={selected}
      onPress={onPress}
      hitSlop={{ top: 14, bottom: 14 }}
      android_ripple={{ color: theme.surface.primaryDefaultOutsideTag }}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: space[100],
        paddingVertical: space[100] - 1,
        paddingHorizontal: space[250] - 1,
        borderRadius: radius.round,
        borderWidth: borderWidth[100],
        borderColor: selected ? theme.border.primaryDefaultTagBorder : theme.border.onColorMain,
        backgroundColor: selected ? theme.surface.primaryDefaultOutsideTag : 'transparent'
      }}
    >
      <Text variant="paragraph2Xs" color={selected ? theme.text.primaryMain : theme.text.defaultOtherMain}>{label}</Text>
      {count !== undefined && <Text variant="paragraph2Xs" color={selected ? theme.text.primaryMain : theme.text.defaultOtherMain}>{count > 99 ? '99+' : count}</Text>}
    </Pressable>
  )
}
