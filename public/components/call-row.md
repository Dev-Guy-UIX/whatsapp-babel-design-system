# CallRow

One call, which way it went, and a way to call back.

- Level: organisms
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=5511-563273 ("Call history row", 3 variants)
- Source: https://whatsapp-babel.vercel.app/native/CallRow.tsx
- Needs: Avatar, Icon, Text, theme, tokens

## Use it

In the Calls tab.

## Avoid

Do not rely on red alone. The arrow and its label say missed too.

## Example

```tsx
<CallRow name="Amina" when="Today, 09:11" direction="incoming" missed />
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| name (required) | `string` |  |  |
| source | `ImageSourcePropType` |  |  |
| when (required) | `string` |  |  |
| direction (required) | `'incoming' \| 'outgoing'` |  |  |
| missed | `boolean` |  |  |
| video | `boolean` |  |  |
| onCall | `() => void` |  |  |

## Tokens

- `theme.text.errorDefault` is Mapped / Text/Error/Default in Figma
- `theme.text.defaultOnColorBg` is Mapped / Text/Default/On-Color-bg in Figma
- `theme.icon.errorDefault` is Mapped / Icon/Error/Default in Figma
- `theme.icon.primaryDefault` is Mapped / Icon/Primary/Default in Figma
- `theme.text.defaultOtherMainSecondary` is Mapped / Text/Default/other-main-Secondary in Figma
- `type.textXsSemiBold` is Font/Text/Text Xs/Semi-Bold in Figma
- `type.paragraph2Xs` is Font/Paragraph/Paragraph/2Xs in Figma

## Source

```tsx
import { Pressable, View, type ImageSourcePropType } from 'react-native'
import { Avatar } from './Avatar'
import { Icon } from './Icon'
import { Text } from './Text'
import { useTheme } from './theme'
import { space } from './tokens'

export type CallRowProps = {
  name: string
  source?: ImageSourcePropType
  when: string
  direction: 'incoming' | 'outgoing'
  missed?: boolean
  video?: boolean
  onCall?: () => void
}

export function CallRow({ name, source, when, direction, missed, video, onCall }: CallRowProps) {
  const theme = useTheme()
  return (
    <View style={{ minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: space[250], paddingVertical: space[200], paddingHorizontal: space[300] }}>
      <Avatar name={name} source={source} />
      <View style={{ flex: 1, minWidth: 0, gap: space[50] }}>
        <Text variant="textXsSemiBold" numberOfLines={1} color={missed ? theme.text.errorDefault : theme.text.defaultOnColorBg}>{name}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: space[50] }}>
          <Icon name={direction === 'incoming' ? 'call-incoming-outline' : 'call-outgoing-outline'} label={missed ? 'Missed' : direction} size={12} color={missed ? theme.icon.errorDefault : theme.icon.primaryDefault} />
          <Text variant="paragraph2Xs" color={theme.text.defaultOtherMainSecondary}>{when}</Text>
        </View>
      </View>
      <Pressable role="button" aria-label={`${video ? 'Video call' : 'Call'} ${name}`} onPress={onCall} hitSlop={14}>
        <Icon name={video ? 'video-outline' : 'phone-outline'} size={20} />
      </Pressable>
    </View>
  )
}
```
