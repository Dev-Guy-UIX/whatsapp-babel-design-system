# SearchBar

Finds a chat while you type.

- Level: molecules
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4191-61309 ("search-bar", 1 variant)
- Source: https://whatsapp-babel.vercel.app/native/SearchBar.tsx
- Needs: Icon, theme, tokens

## Use it

Under the title of a tab.

## Avoid

Do not hide it behind an icon on the first tab.

## Example

```tsx
<SearchBar value={query} onChangeText={setQuery} />
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| value | `string` |  |  |
| onChangeText | `(value: string) => void` |  |  |
| placeholder | `string` | `'Ask Meta AI or Search'` |  |

## Tokens

- `theme.surface.inputOutside` is Mapped / Surface/input-Outside in Figma
- `theme.icon.defaultOtherMainSecondary` is Mapped / Icon/Default/other-main-Secondary in Figma
- `theme.text.defaultOtherMain` is Mapped / Text/Default/other-main in Figma
- `theme.text.defaultMainText` is Mapped / Text/Default/Main-Text in Figma
- `type.paragraphXs` is Font/Paragraph/Paragraph/Xs in Figma
- `radius.round` is Alias / Border-Radius / Round in Figma

## Source

```tsx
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
```
