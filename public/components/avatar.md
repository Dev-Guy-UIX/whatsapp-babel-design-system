# Avatar

A face, or initials when there is no picture. The Babel sign exists as an option and is off.

- Level: atoms
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4191-64326 ("Profilepicture", 5 variants)
- Source: https://whatsapp-babel.vercel.app/native/Avatar.tsx
- Needs: Icon, Text, theme

## Use it

For people and groups, in rows, bars and voice messages.

## Avoid

Do not turn the Babel sign on where the screen already says it.

## Example

```tsx
<Avatar name="Marcos" size={40} />
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| name (required) | `string` |  |  |
| source | `ImageSourcePropType` |  |  |
| size | `24 \| 32 \| 40 \| 45 \| 48` | `40` |  |
| babel | `boolean` |  | Show Babel in Figma. Off unless a screen needs it. |

## Tokens

- `theme.border.defaultOtherMainLight` is Mapped / Borders/Default/other-main-light in Figma
- `theme.surface.primaryDefaultOutsideTag` is Mapped / Surface/Primary/Default-outside-tag in Figma
- `theme.text.primaryMain` is Mapped / Text/Primary/main in Figma
- `type.textSmSemiBold` is Font/Text/Text Sm/Semi-Bold in Figma
- `type.text2XsSemiBold` is Font/Text/Text 2Xs/Semi-Bold in Figma

## Source

```tsx
import { Image, View, type ImageSourcePropType } from 'react-native'
import { Icon } from './Icon'
import { Text } from './Text'
import { useTheme } from './theme'

export type AvatarProps = {
  name: string
  source?: ImageSourcePropType
  size?: 24 | 32 | 40 | 45 | 48
  /** Show Babel in Figma. Off unless a screen needs it. */
  babel?: boolean
}

export function Avatar({ name, source, size = 40, babel }: AvatarProps) {
  const theme = useTheme()
  const initials = name.split(' ').map(word => word[0]).slice(0, 2).join('').toUpperCase()
  return (
    <View role="img" aria-label={babel ? `${name}, Babel is on` : name} style={{ width: size, height: size }}>
      <View style={{ width: size, height: size, borderRadius: size / 2, overflow: 'hidden', alignItems: 'center', justifyContent: 'center', borderWidth: 0.3, borderColor: theme.border.defaultOtherMainLight, backgroundColor: theme.surface.primaryDefaultOutsideTag }}>
        {source
          ? <Image source={source} style={{ width: size, height: size }} />
          : <Text variant={size > 32 ? 'textSmSemiBold' : 'text2XsSemiBold'} color={theme.text.primaryMain}>{initials}</Text>}
      </View>
      {babel && <View style={{ position: 'absolute', left: size - 10, top: size - 14 }}><Icon name="translate-outline" size={16} /></View>}
    </View>
  )
}
```
