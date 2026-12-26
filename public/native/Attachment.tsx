import type { ReactNode } from 'react'
import { Image, Pressable, View, type ImageSourcePropType } from 'react-native'
import { useFrom } from './Bubble'
import { Icon, type IconName } from './Icon'
import { Text } from './Text'
import { TextButton } from './TextButton'
import { useTheme } from './theme'
import { borderWidth, radius, space } from './tokens'

export type AttachmentProps = {
  /** The round icon on the left, used by calls, events and contacts. */
  icon?: IconName
  image?: ImageSourcePropType
  title: string
  /** Short facts, joined with a dot: 2 pages, 1.5 MB, PDF. */
  details?: string[]
  description?: string
  /** Buttons under the card, each on its own line. */
  actions?: { label: string; icon?: IconName; onPress?: () => void }[]
  width?: number
  onPress?: () => void
  children?: ReactNode
}

/** One card for documents, links, calls, events and contacts. In Figma these are nine separate types. */
export function Attachment({ icon, image, title, details = [], description, actions = [], width = 226, onPress, children }: AttachmentProps) {
  const theme = useTheme()
  const me = useFrom() === 'me'
  const quiet = theme.text.defaultOtherMainSecondary
  return (
    <View style={{ width, maxWidth: '100%' }}>
      <Pressable role="button" onPress={onPress} disabled={!onPress} style={{ margin: space[100], marginBottom: 0, borderRadius: radius[800], overflow: 'hidden', backgroundColor: me ? theme.surface.primaryMessageBubbleMeReplyBg : theme.surface.messageBubbleFriendReplyBg }}>
        {image && <Image source={image} resizeMode="cover" style={{ width: '100%', height: 116 }} />}
        <View style={{ flexDirection: 'row', gap: space[200], padding: space[200] }}>
          {icon && (
            <View style={{ width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: me ? theme.surface.eventIconMe : theme.surface.messageBubbleFriendBg }}>
              <Icon name={icon} size={20} color={theme.icon.defaultOtherMain} />
            </View>
          )}
          <View style={{ flex: 1, gap: space[50] }}>
            <Text variant="textXsSemiBold">{title}</Text>
            {description && <Text variant="paragraph2Xs" color={quiet}>{description}</Text>}
            {details.length > 0 && <Text variant="paragraph2Xs" color={quiet}>{details.join(' • ')}</Text>}
          </View>
        </View>
        {children}
      </Pressable>
      {actions.length > 0 && (
        <View style={{ marginTop: space[100] }}>
          {actions.map(action => (
            <View key={action.label} style={{ borderTopWidth: borderWidth[50], borderColor: me ? theme.border.onColorButtonLinesMe : theme.border.onColorButtonLinesFriend }}>
              <TextButton {...action} />
            </View>
          ))}
        </View>
      )}
    </View>
  )
}
