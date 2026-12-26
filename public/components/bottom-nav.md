# BottomNav

The four places of the app.

- Level: organisms
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4729-285307 ("Bottom Nav Bar", 5 variants)
- Source: https://whatsapp-babel.vercel.app/native/BottomNav.tsx
- Needs: Icon, motion, Text, theme, tokens

## Use it

On the first screen of each tab.

## Avoid

Do not show it inside a chat.

## Example

```tsx
<BottomNav items={tabs} active={tab} onChange={setTab} />
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| items (required) | `NavItem[]` |  |  |
| active (required) | `string` |  |  |
| onChange | `(id: string) => void` |  |  |

## Tokens

- `theme.border.defaultMain` is Mapped / Borders/Default/Main in Figma
- `theme.surface.outsideBg` is Mapped / Surface/Outside-bg in Figma
- `theme.icon.primaryMain` is Mapped / Icon/Primary/main in Figma
- `theme.icon.defaultTertiary` is Mapped / Icon/Default/Tetiary in Figma
- `theme.surface.primaryDefaultOutsideTag` is Mapped / Surface/Primary/Default-outside-tag in Figma
- `theme.surface.primaryDefault` is Mapped / Surface/Primary/Defult in Figma
- `theme.text.onColorDisplay` is Mapped / Text/On-Color/Display in Figma
- `theme.text.defaultOnColorBg` is Mapped / Text/Default/On-Color-bg in Figma
- `type.paragraph3Xs` is Font/Paragraph/Paragraph/3Xs in Figma
- `type.text2XsSemiBold` is Font/Text/Text 2Xs/Semi-Bold in Figma
- `type.paragraph2Xs` is Font/Paragraph/Paragraph/2Xs in Figma
- `radius.round` is Alias / Border-Radius / Round in Figma

## Source

```tsx
import { useEffect, useRef } from 'react'
import { Animated, Pressable, View } from 'react-native'
import { Icon, type IconName } from './Icon'
import { duration, easing, useNativeDriver, useReducedMotion } from './motion'
import { Text } from './Text'
import { useTheme } from './theme'
import { borderWidth, radius, space } from './tokens'

export type NavItem = { id: string; label: string; icon: IconName; activeIcon?: IconName; badge?: number | 'dot' }
export type BottomNavProps = { items: NavItem[]; active: string; onChange?: (id: string) => void }

export function BottomNav({ items, active, onChange }: BottomNavProps) {
  const theme = useTheme()
  return (
    <View role="tablist" style={{ flexDirection: 'row', paddingVertical: space[250], paddingHorizontal: space[200], borderTopWidth: borderWidth[50], borderColor: theme.border.defaultMain, backgroundColor: theme.surface.outsideBg }}>
      {items.map(item => <NavTab key={item.id} item={item} active={item.id === active} onPress={() => onChange?.(item.id)} />)}
    </View>
  )
}

function NavTab({ item, active, onPress }: { item: NavItem; active: boolean; onPress: () => void }) {
  const theme = useTheme()
  const reduced = useReducedMotion()
  const grow = useRef(new Animated.Value(active ? 1 : 0)).current
  useEffect(() => {
    Animated.timing(grow, { toValue: active ? 1 : 0, duration: reduced ? 0 : duration.base, easing: easing.out, useNativeDriver }).start()
  }, [active, reduced, grow])
  const ink = active ? theme.icon.primaryMain : theme.icon.defaultTertiary
  return (
    <Pressable role="tab" aria-selected={active} onPress={onPress} style={{ flex: 1, minHeight: 48, alignItems: 'center', gap: space[100] }}>
      <View style={{ width: 52, height: 28, alignItems: 'center', justifyContent: 'center' }}>
        <Animated.View style={{ position: 'absolute', width: 52, height: 28, borderRadius: radius.round, backgroundColor: theme.surface.primaryDefaultOutsideTag, opacity: grow, transform: [{ scaleX: grow.interpolate({ inputRange: [0, 1], outputRange: [0.4, 1] }) }] }} />
        <Icon name={active ? item.activeIcon ?? item.icon : item.icon} size={20} color={ink} />
        {item.badge !== undefined && (
          <View aria-label={item.badge === 'dot' ? 'New' : `${item.badge} new`} style={{ position: 'absolute', left: 30, top: 1, minWidth: item.badge === 'dot' ? 8 : 14, height: item.badge === 'dot' ? 8 : 14, borderRadius: 7, paddingHorizontal: item.badge === 'dot' ? 0 : 3, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.surface.primaryDefault }}>
            {item.badge !== 'dot' && <Text variant="paragraph3Xs" color={theme.text.onColorDisplay}>{item.badge > 99 ? '99+' : item.badge}</Text>}
          </View>
        )}
      </View>
      <Text variant={active ? 'text2XsSemiBold' : 'paragraph2Xs'} color={theme.text.defaultOnColorBg}>{item.label}</Text>
    </Pressable>
  )
}
```
