# Notice

The app speaking inside the chat.

- Level: molecules
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4147-31583 ("Alert", 12 variants)
- Source: https://whatsapp-babel.vercel.app/native/Notice.tsx
- Needs: Icon, Text, theme, tokens

## Use it

Say what happened and what to do about it.

## Avoid

Do not use the warning tone for news about translation. It is for privacy and safety.

## Why it is like this

25 things that can go wrong were mapped, each with its own words. This is where most of them are said.

## Example

```tsx
<Notice action={{ label: 'Learn more', onPress: open }}>
  Translation is now off for this chat. Messages show in their original language.
</Notice>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| tone | `'info' \| 'warning' \| 'neutral'` | `'info'` | info: Babel is speaking. warning: privacy and safety. neutral: everything else. |
| icon | `IconName` |  | Sits before the first word, like the lock on the encryption notice. |
| children (required) | `string` |  |  |
| action | `{ label: string; onPress?: () => void }` |  |  |
| onClose | `() => void` |  |  |

## Tokens

- `theme.surface.primaryDefaultBg` is Mapped / Surface/Primary/Defult-bg in Figma
- `theme.surface.primaryDefaultBgSecondary` is Mapped / Surface/Primary/Defult-bg-secondary in Figma
- `theme.surface.primaryDefaultBgTertiary` is Mapped / Surface/Primary/Defult-bg-tetiary in Figma
- `theme.text.primaryOnColorNotification` is Mapped / Text/Primary/On-Color-Notification in Figma
- `theme.text.primaryOnColorNotification2` is Mapped / Text/Primary/On-Color-Notification 2 in Figma
- `theme.text.defaultOtherMainSecondary` is Mapped / Text/Default/other-main-Secondary in Figma
- `type.paragraph2Xs` is Font/Paragraph/Paragraph/2Xs in Figma
- `type.text2XsSemiBold` is Font/Text/Text 2Xs/Semi-Bold in Figma
- `shadow.bubble` is Shadow/Bubble chat bubble in Figma
- `radius.700` is Alias / Border-Radius / 700 in Figma

## Source

```tsx
import { Pressable, View } from 'react-native'
import { Icon, type IconName } from './Icon'
import { Text } from './Text'
import { useTheme } from './theme'
import { radius, shadow, space } from './tokens'

export type NoticeProps = {
  /** info: Babel is speaking. warning: privacy and safety. neutral: everything else. */
  tone?: 'info' | 'warning' | 'neutral'
  /** Sits before the first word, like the lock on the encryption notice. */
  icon?: IconName
  children: string
  action?: { label: string; onPress?: () => void }
  onClose?: () => void
}

export function Notice({ tone = 'info', icon, children, action, onClose }: NoticeProps) {
  const theme = useTheme()
  const background = { info: theme.surface.primaryDefaultBg, warning: theme.surface.primaryDefaultBgSecondary, neutral: theme.surface.primaryDefaultBgTertiary }[tone]
  const color = { info: theme.text.primaryOnColorNotification, warning: theme.text.primaryOnColorNotification2, neutral: theme.text.defaultOtherMainSecondary }[tone]
  return (
    <View role={tone === 'warning' ? 'alert' : 'status'} style={{ width: 300, maxWidth: '100%', alignSelf: 'center', flexDirection: 'row', alignItems: 'flex-start', gap: space[100], paddingVertical: space[200], paddingHorizontal: space[250], borderRadius: radius[700], backgroundColor: background, boxShadow: shadow.bubble }}>
      <Text variant="paragraph2Xs" color={color} style={{ flex: 1, textAlign: 'center' }}>
        {icon && <View style={{ width: 14, height: 10, transform: [{ translateY: 1.5 }] }}><Icon name={icon} size={12} color={color} /></View>}
        {children}
        {action && <Text variant={tone === 'warning' ? 'paragraph2Xs' : 'text2XsSemiBold'} role="button" color={color} onPress={action.onPress}>{' ' + action.label}</Text>}
      </Text>
      {onClose && <Pressable role="button" aria-label="Close" onPress={onClose} hitSlop={18}><Icon name="cross-outline" size={12} color={color} /></Pressable>}
    </View>
  )
}
```
