import { View } from 'react-native'
import { Text } from './Text'
import { TextButton } from './TextButton'
import { useTheme } from './theme'
import { radius, space } from './tokens'

export type DialogProps = {
  title: string
  children: string
  /** The action that solves the problem. */
  confirm: { label: string; onPress?: () => void }
  cancel?: { label: string; onPress?: () => void }
}

/** Only the card. Put it inside React Native's Modal to block the screen behind it. */
export function Dialog({ title, children, confirm, cancel }: DialogProps) {
  const theme = useTheme()
  return (
    <View role="alertdialog" aria-label={title} style={{ width: 304, maxWidth: '100%', gap: space[400], paddingTop: space[400], paddingHorizontal: space[500], paddingBottom: space[300], borderRadius: radius[1000], backgroundColor: theme.surface.outsideMenuList, boxShadow: `0px 8px 32px 0px ${theme.effect.shadowDefaultModal}` }}>
      <Text variant="paragraphLg" role="heading" color={theme.text.defaultOnColorBg}>{title}</Text>
      <Text color={theme.text.defaultOtherMain}>{children}</Text>
      <View style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
        {cancel && <TextButton {...cancel} />}
        <TextButton {...confirm} />
      </View>
    </View>
  )
}
