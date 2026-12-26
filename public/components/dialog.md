# Dialog

Stops everything for one decision.

- Level: molecules
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4303-69769 ("Fail Modal", 2 variants)
- Source: https://whatsapp-babel.vercel.app/native/Dialog.tsx
- Needs: Text, TextButton, theme, tokens

## Use it

When going on without an answer would lose something.

## Avoid

Do not use it for news. That is a Notice.

## Example

```tsx
<Dialog
  title="Download failed"
  confirm={{ label: 'Try again', onPress: retry }}
  cancel={{ label: 'Later', onPress: close }}
>
  Portuguese needs 45 MB. Check your connection.
</Dialog>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| title (required) | `string` |  |  |
| children (required) | `string` |  |  |
| confirm (required) | `{ label: string; onPress?: () => void }` |  | The action that solves the problem. |
| cancel | `{ label: string; onPress?: () => void }` |  |  |

## Tokens

- `theme.surface.outsideMenuList` is Mapped / Surface/Outside-menu-list in Figma
- `theme.effect.shadowDefaultModal` is Mapped / Effects/Shadow/Default/Modal in Figma
- `theme.text.defaultOnColorBg` is Mapped / Text/Default/On-Color-bg in Figma
- `theme.text.defaultOtherMain` is Mapped / Text/Default/other-main in Figma
- `type.paragraphLg` is Font/Paragraph/Paragraph/Lg in Figma
- `radius.1000` is Alias / Border-Radius / 1000 in Figma

## Source

```tsx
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
```
