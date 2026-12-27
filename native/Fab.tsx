import { Pressable, View } from 'react-native'
import { Icon, type IconName } from './Icon'
import { useTheme } from './theme'
import { borderWidth, radius } from './tokens'

export type FabProps = {
  /** What happens on press. Read by screen readers. */
  label: string
  icon?: IconName
  /** main starts a chat. quiet sits above it and opens Meta AI. chat is the small one inside a conversation. */
  tone?: 'main' | 'quiet' | 'chat'
  onPress?: () => void
}

export function Fab({ label, tone = 'main', icon = tone === 'main' ? 'chat-plus-filled' : 'meta-ai-outline', onPress }: FabProps) {
  const theme = useTheme()
  const main = tone === 'main'
  const size = { main: 44, quiet: 32, chat: 24 }[tone]
  const surface = { main: theme.surface.primaryDefault, quiet: theme.surface.metaAi, chat: theme.surface.messageBubbleFriendBg }[tone]
  return (
    <Pressable role="button" aria-label={label} onPress={onPress} hitSlop={(48 - size) / 2}>
      {({ pressed }) => (
        <View style={{ width: size, height: size, borderRadius: main ? radius[800] : radius.round, alignItems: 'center', justifyContent: 'center', backgroundColor: surface, borderWidth: main ? 0 : borderWidth[50], borderTopWidth: borderWidth[main ? 100 : 50], borderColor: main ? theme.border.primarySecondary : theme.border.defaultMain, transform: [{ scale: pressed ? 0.94 : 1 }] }}>
          <Icon name={icon} size={{ main: 24, quiet: 20, chat: 19.2 }[tone]} color={main ? theme.icon.onColorDisplay : theme.icon.defaultTertiary} cutout={surface} />
        </View>
      )}
    </Pressable>
  )
}
