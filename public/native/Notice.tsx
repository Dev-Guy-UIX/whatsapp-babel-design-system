import { Pressable, View } from 'react-native'
import { Icon, type IconName } from './Icon'
import { Text } from './Text'
import { useTheme } from './theme'
import { radius, shadow, space } from './tokens'

export type NoticeProps = {
  /** info: Babel is speaking. warning: privacy and safety. neutral: everything else. */
  tone?: 'info' | 'warning' | 'neutral'
  /** Sits before the first word, like the lock on the encryption notice. */
  icon?: IconName
  children: string
  action?: { label: string; onPress?: () => void }
  onClose?: () => void
}

export function Notice({ tone = 'info', icon, children, action, onClose }: NoticeProps) {
  const theme = useTheme()
  const background = { info: theme.surface.primaryDefaultBg, warning: theme.surface.primaryDefaultBgSecondary, neutral: theme.surface.primaryDefaultBgTertiary }[tone]
  const color = { info: theme.text.primaryOnColorNotification, warning: theme.text.primaryOnColorNotification2, neutral: theme.text.defaultOtherMainSecondary }[tone]
  return (
    <View role={tone === 'warning' ? 'alert' : 'status'} style={{ width: 300, maxWidth: '100%', alignSelf: 'center', flexDirection: 'row', alignItems: 'flex-start', gap: space[100], paddingVertical: space[200], paddingHorizontal: space[250], borderRadius: radius[700], backgroundColor: background, boxShadow: shadow.bubble }}>
      <Text variant="paragraph2Xs" color={color} style={{ flex: 1, textAlign: 'center' }}>
        {icon && <View style={{ width: 14, height: 10, transform: [{ translateY: 1.5 }] }}><Icon name={icon} size={12} color={color} /></View>}
        {children}
        {action && <Text variant={tone === 'warning' ? 'paragraph2Xs' : 'text2XsSemiBold'} role="button" color={color} onPress={action.onPress}>{' ' + action.label}</Text>}
      </Text>
      {onClose && <Pressable role="button" aria-label="Close" onPress={onClose} hitSlop={18}><Icon name="cross-outline" size={12} color={color} /></Pressable>}
    </View>
  )
}
