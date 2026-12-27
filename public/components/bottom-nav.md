# BottomNav

The five places of the app, in a bar that floats over the list.

- Level: organisms
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4729-285307 ("Bottom Nav Bar", 5 variants)
- Source: https://whatsapp-babel.vercel.app/native/BottomNav.tsx
- Needs: Avatar, Icon, motion, Text, theme, tokens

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
- `theme.border.onColorNavBarActiveIcon` is Mapped / Borders/On-Color/Nav-Bar-Active-Icon in Figma
- `theme.surface.primaryDefaultOutsideTag` is Mapped / Surface/Primary/Default-outside-tag in Figma
- `theme.icon.primaryMain` is Mapped / Icon/Primary/main in Figma
- `theme.icon.defaultDisplay` is Mapped / Icon/Default/Display in Figma
- `theme.surface.primaryDefault` is Mapped / Surface/Primary/Defult in Figma
- `theme.text.onColorDisplay` is Mapped / Text/On-Color/Display in Figma
- `theme.text.defaultOnColorBg` is Mapped / Text/Default/On-Color-bg in Figma
- `type.paragraph3Xs` is Font/Paragraph/Paragraph/3Xs in Figma
- `type.paragraph2Xs` is Font/Paragraph/Paragraph/2Xs in Figma
- `radius.2100` is Alias / Border-Radius / 2100 in Figma
- `radius.round` is Alias / Border-Radius / Round in Figma

## Source

```tsx
import { useEffect, useRef } from 'react'
import { Animated, Pressable, View, type ImageSourcePropType } from 'react-native'
import { Avatar } from './Avatar'
import { Icon, type IconName } from './Icon'
import { duration, easing, useNativeDriver, useReducedMotion } from './motion'
import { Text } from './Text'
import { useTheme } from './theme'
import { borderWidth, radius, space } from './tokens'

export type NavItem = {
  id: string
  label: string
  /** Leave it out for your own tab: it shows your face. */
  icon?: IconName
  activeIcon?: IconName
  source?: ImageSourcePropType
  badge?: number | 'dot'
}
export type BottomNavProps = { items: NavItem[]; active: string; onChange?: (id: string) => void }

/** A rounded bar that floats over the list. Give it 10 of space on each side. */
export function BottomNav({ items, active, onChange }: BottomNavProps) {
  const theme = useTheme()
  return (
    <View role="tablist" style={{ minHeight: 69, flexDirection: 'row', justifyContent: 'space-between', paddingVertical: space[300], paddingHorizontal: space[450], borderRadius: radius[2100], borderTopWidth: borderWidth[50], borderColor: theme.border.defaultMain, backgroundColor: theme.surface.outsideBg }}>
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
  const { icon, badge } = item, dot = badge === 'dot', width = icon ? 52 : 56, height = icon ? 28 : 32
  return (
    <Pressable role="tab" aria-selected={active} onPress={onPress} hitSlop={{ top: 8, bottom: 8 }} style={{ height: 45, minWidth: 0, alignItems: 'center' }}>
      <View style={{ width, height, alignItems: 'center', justifyContent: 'center' }}>
        <Animated.View style={{ position: 'absolute', width, height, borderRadius: radius.round, borderTopWidth: borderWidth[50], borderColor: theme.border.onColorNavBarActiveIcon, backgroundColor: theme.surface.primaryDefaultOutsideTag, opacity: grow, transform: [{ scaleX: grow.interpolate({ inputRange: [0, 1], outputRange: [0.4, 1] }) }] }} />
        {icon
          ? <View><Icon name={active ? item.activeIcon ?? icon : icon} size={20} color={active ? theme.icon.primaryMain : theme.icon.defaultDisplay} cutout={theme.surface.primaryDefaultOutsideTag} /></View>
          : <Avatar name={item.label} source={item.source} size={24} />}
        {badge !== undefined && (
          <View aria-label={dot ? 'New' : `${badge} new`} style={{ position: 'absolute', left: dot ? 34 : 28, top: dot ? 3 : 2, minWidth: dot ? 10 : 12, height: dot ? 10 : 12, borderRadius: 6, paddingHorizontal: dot ? 0 : 3.75, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.surface.primaryDefault }}>
            {!dot && <Text variant="paragraph3Xs" color={theme.text.onColorDisplay} style={{ fontSize: 7.5, lineHeight: 9 }}>{badge > 99 ? '99+' : badge}</Text>}
          </View>
        )}
      </View>
      <Text variant="paragraph2Xs" numberOfLines={1} color={theme.text.defaultOnColorBg} style={{ position: 'absolute', top: 33 }}>{item.label}</Text>
      {/* Keeps the tab as wide as its word. */}
      <Text aria-hidden variant="paragraph2Xs" numberOfLines={1} style={{ height: 0, opacity: 0 }}>{item.label}</Text>
    </Pressable>
  )
}
```
