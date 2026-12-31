import { Pressable, View } from 'react-native'
import { Icon } from './Icon'
import { useTheme } from './theme'
import { borderWidth, radius } from './tokens'

export type FabProps = {
  /** What happens on press. Read by screen readers. */
  label: string
  /** main starts a chat. meta opens Meta AI and sits above it, in the list of chats. babel turns translation on and sits above the send button, inside a chat. */
  tone?: 'main' | 'meta' | 'babel'
  /** For babel: its question is open. */
  active?: boolean
  onPress?: () => void
}

export function Fab({ label, tone = 'main', active, onPress }: FabProps) {
  const theme = useTheme()
  const size = { main: 44, meta: 32, babel: 24 }[tone]
  const look = {
    main: { borderRadius: radius[800], backgroundColor: theme.surface.primaryDefault, borderTopWidth: borderWidth[100], borderColor: theme.border.primarySecondary },
    meta: { borderRadius: radius[700], backgroundColor: theme.surface.metaAi, borderTopWidth: borderWidth[50], borderColor: theme.border.defaultMain, boxShadow: '0px 2px 4px 0px rgba(34, 39, 47, 0.08), 0px 0px 6px 0px rgba(34, 39, 47, 0.06)' },
    babel: { borderRadius: radius.round, backgroundColor: theme.surface.messageBubbleFriendBg, borderWidth: 0.6, borderColor: active ? theme.border.defaultMain : theme.border.defaultSecondary }
  }[tone]
  return (
    <Pressable role="button" aria-label={label} onPress={onPress} hitSlop={(48 - size) / 2}>
      {({ pressed }) => (
        <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center', ...look, transform: [{ scale: pressed ? 0.94 : 1 }] }}>
          {tone === 'main' && <Icon name="chat-plus-filled" size={24} color={theme.icon.onColorDisplay} cutout={theme.surface.primaryDefault} />}
          {tone === 'meta' && <Icon name="meta-ai-filled" size={24} />}
          {tone === 'babel' && <Icon name="ai-translate-outline" size={19.2} color={active || pressed ? theme.icon.primaryDefault : theme.icon.defaultMain} />}
        </View>
      )}
    </Pressable>
  )
}
