import { TextInput, View } from 'react-native'
import { Icon } from './Icon'
import { useTheme } from './theme'
import { radius, space, type } from './tokens'

export type SearchBarProps = { value?: string; onChangeText?: (value: string) => void; placeholder?: string }

export function SearchBar({ value, onChangeText, placeholder = 'Ask Meta AI or Search' }: SearchBarProps) {
  const theme = useTheme()
  return (
    <View style={{ height: 38, flexDirection: 'row', alignItems: 'center', gap: space[200], paddingHorizontal: space[450], borderRadius: radius.round, backgroundColor: theme.surface.inputOutside }}>
      <Icon name="search-outline" size={18} color={theme.icon.defaultOtherMainSecondary} />
      <TextInput aria-label={placeholder} value={value} onChangeText={onChangeText} placeholder={placeholder} placeholderTextColor={theme.text.defaultOtherMain} style={[type.paragraphXs, { flex: 1, minWidth: 0, height: 38, padding: 0, color: theme.text.defaultMainText }]} />
    </View>
  )
}
