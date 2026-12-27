import { Pressable, View, type ImageSourcePropType } from 'react-native'
import { Avatar } from './Avatar'
import { Icon, type IconName } from './Icon'
import { Text } from './Text'
import { useTheme } from './theme'
import { radius, space } from './tokens'

type Action = {
  icon: IconName
  label: string
  /** Adds the small triangle: the press opens a choice, such as voice or video. */
  choice?: boolean
  onPress?: () => void
}

export type TopBarProps = {
  title: string
  subtitle?: string
  source?: ImageSourcePropType
  /** A chat has a back arrow and a face. A selection has a back arrow and a count. A tab has a large title. */
  kind?: 'chat' | 'selection' | 'tab'
  /** Show Babel in Figma. Off unless a screen needs it. */
  babel?: boolean
  actions?: Action[]
  onBack?: () => void
}

export function TopBar({ title, subtitle, source, kind = 'chat', babel, actions = [], onBack }: TopBarProps) {
  const theme = useTheme()
  const tab = kind === 'tab'
  return (
    <View role="banner" style={{ minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: space[600], paddingVertical: space[200], paddingHorizontal: space[300], borderTopLeftRadius: tab ? 0 : radius[1300], borderTopRightRadius: tab ? 0 : radius[1300], borderWidth: tab ? 0 : 0.8, borderColor: theme.border.defaultMessageBubbleReplyBg, backgroundColor: theme.surface.outsideBg }}>
      {!tab && <Pressable role="button" aria-label="Back" onPress={onBack} hitSlop={16}><Icon name="arrow-left-outline" size={16} color={theme.icon.defaultDisplay} /></Pressable>}
      <View style={{ flex: 1, minWidth: 0, flexDirection: 'row', alignItems: 'center', gap: space[200] }}>
        {kind === 'chat' && <Avatar name={title} source={source} size={32} babel={babel} />}
        <View style={{ flex: 1, minWidth: 0, gap: 1 }}>
          <Text variant={tab ? 'textXlSemiBold' : kind === 'selection' ? 'textMdSemiBold' : 'textXsSemiBold'} role="heading" numberOfLines={1} color={tab ? theme.text.primaryDefault : theme.text.defaultMainText}>{title}</Text>
          {subtitle && <Text variant="paragraph2Xs" numberOfLines={1} color={theme.text.defaultOtherMainSecondary}>{subtitle}</Text>}
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: space[300] }}>
          {actions.map(action => (
            <Pressable key={action.label} role="button" aria-label={action.label} onPress={action.onPress} hitSlop={{ top: 14, bottom: 14, left: 6, right: 6 }} style={{ flexDirection: 'row', alignItems: 'center', gap: space[50] }}>
              <Icon name={action.icon} size={action.icon.startsWith('phone') ? 18 : 20} color={theme.icon.defaultDisplay} />
              {action.choice && <Icon name="chevron-triangle-down-filled" size={9} />}
            </Pressable>
          ))}
        </View>
      </View>
    </View>
  )
}
