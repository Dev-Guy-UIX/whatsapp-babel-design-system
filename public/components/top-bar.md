# TopBar

Who you are talking to, and whether Babel is translating.

- Level: organisms
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4150-50412 ("Top bar", 7 variants)
- Source: https://whatsapp-babel.vercel.app/native/TopBar.tsx
- Needs: Avatar, Icon, Text, theme, tokens

## Use it

Once at the top of a screen.

## Avoid

Do not add a fourth action. Use a Menu.

## Example

```tsx
<TopBar title="Marcos" subtitle="online" translating actions={actions} onBack={goBack} />
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| title (required) | `string` |  |  |
| subtitle | `string` |  |  |
| source | `ImageSourcePropType` |  |  |
| kind | `'chat' \| 'tab'` | `'chat'` | A chat has a back arrow and a face. A tab has a large title. |
| translating | `boolean` |  | Shows the translate sign on the face, so you always know Babel is on. |
| actions | `Action[]` | `[]` |  |
| onBack | `() => void` |  |  |

## Tokens

- `theme.surface.outsideBg` is Mapped / Surface/Outside-bg in Figma
- `theme.text.primaryDefault` is Mapped / Text/Primary/Default in Figma
- `theme.text.defaultOtherMainSecondary` is Mapped / Text/Default/other-main-Secondary in Figma
- `type.textXlSemiBold` is Font/Text/Text XL/Semi-Bold in Figma
- `type.textXsSemiBold` is Font/Text/Text Xs/Semi-Bold in Figma
- `type.paragraph2Xs` is Font/Paragraph/Paragraph/2Xs in Figma

## Source

```tsx
import { Pressable, View, type ImageSourcePropType } from 'react-native'
import { Avatar } from './Avatar'
import { Icon, type IconName } from './Icon'
import { Text } from './Text'
import { useTheme } from './theme'
import { space } from './tokens'

type Action = { icon: IconName; label: string; onPress?: () => void }

export type TopBarProps = {
  title: string
  subtitle?: string
  source?: ImageSourcePropType
  /** A chat has a back arrow and a face. A tab has a large title. */
  kind?: 'chat' | 'tab'
  /** Shows the translate sign on the face, so you always know Babel is on. */
  translating?: boolean
  actions?: Action[]
  onBack?: () => void
}

export function TopBar({ title, subtitle, source, kind = 'chat', translating, actions = [], onBack }: TopBarProps) {
  const theme = useTheme()
  return (
    <View role="banner" style={{ minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: space[250], paddingVertical: space[200], paddingHorizontal: space[300], backgroundColor: theme.surface.outsideBg }}>
      {kind === 'chat' && (
        <>
          <Pressable role="button" aria-label="Back" onPress={onBack} hitSlop={14}><Icon name="arrow-left-outline" size={20} /></Pressable>
          <Avatar name={title} source={source} size={32} badge={translating ? 'translate-outline' : undefined} />
        </>
      )}
      <View style={{ flex: 1, minWidth: 0 }}>
        {kind === 'tab'
          ? <Text variant="textXlSemiBold" role="heading" numberOfLines={1} color={theme.text.primaryDefault}>{title}</Text>
          : <Text variant="textXsSemiBold" role="heading" numberOfLines={1}>{title}</Text>}
        {subtitle && <Text variant="paragraph2Xs" numberOfLines={1} color={theme.text.defaultOtherMainSecondary}>{subtitle}</Text>}
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: space[400] }}>
        {actions.map(action => (
          <Pressable key={action.label} role="button" aria-label={action.label} onPress={action.onPress} hitSlop={{ top: 14, bottom: 14, left: 8, right: 8 }}>
            <Icon name={action.icon} size={20} />
          </Pressable>
        ))}
      </View>
    </View>
  )
}
```
