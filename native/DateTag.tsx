import { View } from 'react-native'
import { Text } from './Text'
import { useTheme } from './theme'
import { radius, shadow, space } from './tokens'

export function DateTag({ children }: { children: string }) {
  const theme = useTheme()
  return (
    <View style={{ alignSelf: 'center', paddingVertical: space[150], paddingHorizontal: space[200], borderRadius: radius[600], backgroundColor: theme.surface.outsideBg, boxShadow: shadow.bubble }}>
      <Text variant="paragraph2Xs" color={theme.text.defaultOtherMainSecondary}>{children}</Text>
    </View>
  )
}
