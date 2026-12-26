# Avatar

A face, or initials when there is no picture. It can carry a small sign on its corner.

- Level: atoms
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4191-64326 ("Profilepicture", 5 variants)
- Source: https://whatsapp-babel.vercel.app/native/Avatar.tsx
- Needs: Icon, Text, theme

## Use it

Add the translate sign when Babel is on for that chat.

## Avoid

Do not use the corner for more than one meaning at a time.

## Example

```tsx
<Avatar name="Marcos" size={40} badge="translate-outline" />
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| name (required) | `string` |  |  |
| source | `ImageSourcePropType` |  |  |
| size | `24 \| 32 \| 40 \| 45` | `40` |  |
| badge | `IconName` |  | A small icon on the lower right corner, such as the translate sign when Babel is on. |

## Tokens

- `theme.surface.primaryDefaultOutsideTag` is Mapped / Surface/Primary/Default-outside-tag in Figma
- `theme.text.primaryMain` is Mapped / Text/Primary/main in Figma
- `theme.surface.outsideBg` is Mapped / Surface/Outside-bg in Figma
- `type.textSmSemiBold` is Font/Text/Text Sm/Semi-Bold in Figma
- `type.text2XsSemiBold` is Font/Text/Text 2Xs/Semi-Bold in Figma

## Source

```tsx
import { Image, View, type ImageSourcePropType } from 'react-native'
import { Icon, type IconName } from './Icon'
import { Text } from './Text'
import { useTheme } from './theme'

export type AvatarProps = {
  name: string
  source?: ImageSourcePropType
  size?: 24 | 32 | 40 | 45
  /** A small icon on the lower right corner, such as the translate sign when Babel is on. */
  badge?: IconName
}

export function Avatar({ name, source, size = 40, badge }: AvatarProps) {
  const theme = useTheme()
  const initials = name.split(' ').map(word => word[0]).slice(0, 2).join('').toUpperCase()
  const mark = Math.round(size * 0.45)
  return (
    <View role="img" aria-label={name} style={{ width: size, height: size }}>
      <View style={{ width: size, height: size, borderRadius: size / 2, overflow: 'hidden', alignItems: 'center', justifyContent: 'center', backgroundColor: theme.surface.primaryDefaultOutsideTag }}>
        {source
          ? <Image source={source} style={{ width: size, height: size }} />
          : <Text variant={size > 32 ? 'textSmSemiBold' : 'text2XsSemiBold'} color={theme.text.primaryMain}>{initials}</Text>}
      </View>
      {badge && (
        <View style={{ position: 'absolute', right: -4, bottom: -3, width: mark, height: mark, borderRadius: mark / 2, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.surface.outsideBg }}>
          <Icon name={badge} size={mark - 3} />
        </View>
      )}
    </View>
  )
}
```
