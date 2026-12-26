import { Pressable, View } from 'react-native'
import { Icon } from './Icon'
import { Text } from './Text'
import { useTheme } from './theme'
import { radius, shadow, space } from './tokens'

export type NoticeProps = {
  tone?: 'info' | 'warning' | 'neutral'
  children: string
  action?: { label: string; onPress: () => void }
  onClose?: () => void
}

export function Notice({ tone = 'info', children, action, onClose }: NoticeProps) {
  const theme = useTheme()
  const background = { info: theme.surface.primaryDefaultBgSecondary, warning: theme.surface.warningDefaultBg, neutral: theme.surface.outsideBg }[tone]
  const color = { info: theme.text.primaryOnColorNotification2, warning: theme.text.defaultOtherMain, neutral: theme.text.defaultOtherMain }[tone]
  return (
    <View role={tone === 'warning' ? 'alert' : 'status'} style={{ width: 300, maxWidth: '100%', alignSelf: 'center', flexDirection: 'row', alignItems: 'flex-start', gap: space[100], paddingVertical: space[200], paddingHorizontal: space[300], borderRadius: radius[700], backgroundColor: background, boxShadow: shadow.poll }}>
      <Text variant="paragraph2Xs" color={color} style={{ flex: 1, textAlign: 'center' }}>
        {children}
        {action && <Text variant="text2XsBold" role="button" color={color} onPress={action.onPress}>{' ' + action.label}</Text>}
      </Text>
      {onClose && <Pressable role="button" aria-label="Close" onPress={onClose} hitSlop={18}><Icon name="cross-outline" size={12} color={color} /></Pressable>}
    </View>
  )
}
