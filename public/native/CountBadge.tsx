import { View } from 'react-native'
import { Icon } from './Icon'
import { Text } from './Text'
import { useTheme } from './theme'
import { radius, space } from './tokens'

export type CountBadgeProps = {
  count: number
  /** Someone wrote your name in the group. */
  mentioned?: boolean
}

export function CountBadge({ count, mentioned }: CountBadgeProps) {
  const theme = useTheme()
  const shown = count > 99 ? '99+' : String(count)
  return (
    <View aria-label={`${count} unread${mentioned ? ', you were mentioned' : ''}`} style={{ flexDirection: 'row', alignItems: 'center', gap: space[50] }}>
      {mentioned && <Icon name="ads-sign-outline" size={16} color={theme.icon.primaryDefault} />}
      <View style={{ minWidth: 16, paddingVertical: space[50], paddingHorizontal: space[62] * 2 - 1, borderRadius: radius.round, alignItems: 'center', backgroundColor: theme.surface.primaryDefault }}>
        <Text variant="paragraph2Xs" color={theme.text.onColorDisplay}>{shown}</Text>
      </View>
    </View>
  )
}
