import { View } from 'react-native'
import { Icon } from './Icon'
import { Text } from './Text'
import { useTheme } from './theme'
import { radius, space } from './tokens'

export type CountBadgeProps = {
  count: number
  /** Someone wrote your name in the group. */
  mentioned?: boolean
  /** A community: the press opens its groups. */
  opens?: boolean
}

export function CountBadge({ count, mentioned, opens }: CountBadgeProps) {
  const theme = useTheme()
  const shown = count > 999 ? '999+' : String(count)
  return (
    <View aria-label={`${count} unread${mentioned ? ', you were mentioned' : ''}`} style={{ flexDirection: 'row', alignItems: 'center', gap: space[50] }}>
      {mentioned && <Icon name="ads-sign-outline" size={16} color={theme.icon.primaryDefault} />}
      <View style={{ minWidth: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: space[50], paddingVertical: space[50], paddingHorizontal: space[62] * 2, borderRadius: radius.round, backgroundColor: theme.surface.primaryDefault }}>
        <Text variant="paragraph2Xs" color={theme.text.onColorDisplay}>{shown}</Text>
        {opens && <Icon name="chevron-right-outline" size={8} color={theme.icon.onColorDisplay} />}
      </View>
    </View>
  )
}
