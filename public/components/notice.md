# Notice

The app speaking inside the chat.

- Level: molecules
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4147-31583 ("Alert", 12 variants)
- Source: https://whatsapp-babel.vercel.app/native/Notice.tsx
- Needs: Icon, Text, theme, tokens

## Use it

Say what happened and what to do about it.

## Avoid

Do not use the warning tone to ask for attention only.

## Why it is like this

25 things that can go wrong were mapped, each with its own words. This is where most of them are said.

## Example

```tsx
<Notice tone="warning" action={{ label: 'Try again', onPress: retry }}>
  You are offline. New messages will be translated later.
</Notice>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| tone | `'info' \| 'warning' \| 'neutral'` | `'info'` |  |
| children (required) | `string` |  |  |
| action | `{ label: string; onPress: () => void }` |  |  |
| onClose | `() => void` |  |  |

## Tokens

- `theme.surface.primaryDefaultBgSecondary` is Mapped / Surface/Primary/Defult-bg-secondary in Figma
- `theme.surface.warningDefaultBg` is Mapped / Surface/Warning/Defult-bg in Figma
- `theme.surface.outsideBg` is Mapped / Surface/Outside-bg in Figma
- `theme.text.primaryOnColorNotification2` is Mapped / Text/Primary/On-Color-Notification 2 in Figma
- `theme.text.defaultOtherMain` is Mapped / Text/Default/other-main in Figma
- `type.paragraph2Xs` is Font/Paragraph/Paragraph/2Xs in Figma
- `type.text2XsBold` is Font/Text/Text 2Xs/Bold in Figma
- `shadow.poll` is Shadow/Pool in Figma
- `radius.700` is Alias / Border-Radius / 700 in Figma

## Source

```tsx
import { Pressable, View } from 'react-native'
import { Icon } from './Icon'
import { Text } from './Text'
import { useTheme } from './theme'
import { radius, shadow, space } from './tokens'

export type NoticeProps = {
  tone?: 'info' | 'warning' | 'neutral'
  children: string
  action?: { label: string; onPress: () => void }
  onClose?: () => void
}

export function Notice({ tone = 'info', children, action, onClose }: NoticeProps) {
  const theme = useTheme()
  const background = { info: theme.surface.primaryDefaultBgSecondary, warning: theme.surface.warningDefaultBg, neutral: theme.surface.outsideBg }[tone]
  const color = { info: theme.text.primaryOnColorNotification2, warning: theme.text.defaultOtherMain, neutral: theme.text.defaultOtherMain }[tone]
  return (
    <View role={tone === 'warning' ? 'alert' : 'status'} style={{ width: 300, maxWidth: '100%', alignSelf: 'center', flexDirection: 'row', alignItems: 'flex-start', gap: space[100], paddingVertical: space[200], paddingHorizontal: space[300], borderRadius: radius[700], backgroundColor: background, boxShadow: shadow.poll }}>
      <Text variant="paragraph2Xs" color={color} style={{ flex: 1, textAlign: 'center' }}>
        {children}
        {action && <Text variant="text2XsBold" role="button" color={color} onPress={action.onPress}>{' ' + action.label}</Text>}
      </Text>
      {onClose && <Pressable role="button" aria-label="Close" onPress={onClose} hitSlop={18}><Icon name="cross-outline" size={12} color={color} /></Pressable>}
    </View>
  )
}
```
