# Sheet

An offer or an explanation that slides in from below.

- Level: molecules
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4506-140276 ("modal", 8 variants)
- Source: https://whatsapp-babel.vercel.app/native/Sheet.tsx
- Needs: Icon, motion, Text, theme, tokens

## Use it

When Babel notices something and needs a yes, or owes you a reason.

## Avoid

Do not take away the way out. A press outside or a pull down always closes it.

## Why it is like this

Babel asks before it translates. This is where it asks.

## Example

```tsx
<Sheet
  title="Read and reply in your own language, Marcos will see his."
  points={[{ icon: 'padlock-plus-outline', text: 'Private & encrypted' }]}
  actions={[{ label: 'Start translating', icon: 'ai-translate-outline', onPress: start }]}
  onClose={close}
/>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| title (required) | `string` |  |  |
| caption | `string` |  | One quiet line at the top: what was noticed. |
| image | `ImageSourcePropType` |  |  |
| imageSize | `{ width: number; height: number }` |  | Its size on the screen. |
| points | `{ icon: IconName; text: string }[]` |  |  |
| link | `{ label: string; onPress?: () => void }` |  |  |
| actions | `{ label: string; icon?: IconName; outlined?: boolean; onPress?: () => void }[]` |  | One action fills the width. With two, the last one is the main one. |
| onClose | `() => void` |  | After it slid away: a press outside, a pull down, or an action. |
| children | `ReactNode` |  |  |

## Tokens

- `theme.surface.surfaceSpeed` is Mapped / Surface/Surface-speed in Figma
- `theme.surface.outsideBg` is Mapped / Surface/Outside-bg in Figma
- `theme.border.defaultSecondary2` is Mapped / Borders/Default/Secondary-2 in Figma
- `theme.text.defaultOtherMainSecondary` is Mapped / Text/Default/other-main-Secondary in Figma
- `theme.text.defaultOnColorBg` is Mapped / Text/Default/On-Color-bg in Figma
- `theme.icon.defaultMain` is Mapped / Icon/Default/Main in Figma
- `theme.text.defaultTertiary` is Mapped / Text/Default/Tetiary in Figma
- `theme.text.secondaryBlue` is Mapped / Text/Secondary/Blue in Figma
- `theme.text.primaryOnColor` is Mapped / Text/Primary/On-Color in Figma
- `theme.text.primaryDefault` is Mapped / Text/Primary/Default in Figma
- `theme.border.defaultMain` is Mapped / Borders/Default/Main in Figma
- `theme.surface.primaryDefault` is Mapped / Surface/Primary/Defult in Figma
- `type.textMdSemiBold` is Font/Text/Text Md/Semi-Bold in Figma
- `type.textXsSemiBold` is Font/Text/Text Xs/Semi-Bold in Figma
- `radius.1400` is Alias / Border-Radius / 1400 in Figma
- `radius.round` is Alias / Border-Radius / Round in Figma

## Source

```tsx
import { useEffect, useRef, type ComponentRef, type ReactNode } from 'react'
import { Animated, Image, PanResponder, Pressable, View, type ImageSourcePropType } from 'react-native'
import { Icon, type IconName } from './Icon'
import { duration, easing, useReducedMotion } from './motion'
import { Text } from './Text'
import { useTheme } from './theme'
import { borderWidth, radius, space } from './tokens'

export type SheetProps = {
  title: string
  /** One quiet line at the top: what was noticed. */
  caption?: string
  image?: ImageSourcePropType
  /** Its size on the screen. */
  imageSize?: { width: number; height: number }
  points?: { icon: IconName; text: string }[]
  link?: { label: string; onPress?: () => void }
  /** One action fills the width. With two, the last one is the main one. */
  actions?: { label: string; icon?: IconName; outlined?: boolean; onPress?: () => void }[]
  /** After it slid away: a press outside, a pull down, or an action. */
  onClose?: () => void
  children?: ReactNode
}

/** Slides up over the chat and can always be pulled away. Put it last in a screen: it covers its parent. */
export function Sheet({ title, caption, image, imageSize = { width: 200, height: 120 }, points = [], link, actions = [], onClose, children }: SheetProps) {
  const theme = useTheme()
  const reduced = useReducedMotion()
  /* 0 is away, 1 is open. */
  const open = useRef(new Animated.Value(0)).current
  const pull = useRef(new Animated.Value(0)).current
  const closing = useRef(false)
  /* Shown larger than it is laid out, the sheet must still stay under the finger. */
  const panel = useRef<ComponentRef<typeof View>>(null), tall = useRef(0), scale = useRef(1)
  useEffect(() => { Animated.timing(open, { toValue: 1, duration: reduced ? 0 : 380, easing: easing.out, useNativeDriver: false }).start() }, [open, reduced])
  const leave = useRef((after?: () => void) => {})
  leave.current = after => {
    if (closing.current) return
    closing.current = true
    Animated.timing(open, { toValue: 0, duration: reduced ? 0 : duration.base, easing: easing.inOut, useNativeDriver: false }).start(() => (after ?? onClose)?.())
  }
  const drag = useRef(PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: (_, g) => g.dy > 4,
    onPanResponderGrant: () => panel.current?.measureInWindow((_x, _y, _w, height) => { scale.current = height / tall.current || 1 }),
    onPanResponderMove: (_, g) => pull.setValue(Math.max(0, g.dy / scale.current)),
    onPanResponderRelease: (_, g) => {
      if (g.dy > 90 || g.vy > 0.8) leave.current()
      else Animated.spring(pull, { toValue: 0, speed: 20, bounciness: 4, useNativeDriver: false }).start()
    }
  })).current
  return (
    <View style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, justifyContent: 'flex-end', overflow: 'hidden' }}>
      <Animated.View style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, opacity: open, backgroundColor: theme.surface.surfaceSpeed }}>
        <Pressable aria-label="Close" onPress={() => leave.current()} style={{ flex: 1 }} />
      </Animated.View>
      <Animated.View ref={panel} onLayout={event => { tall.current = event.nativeEvent.layout.height }} role="dialog" aria-label={title} style={{ gap: space[500], paddingHorizontal: space[500], paddingBottom: space[500], borderTopLeftRadius: radius[1400], borderTopRightRadius: radius[1400], backgroundColor: theme.surface.outsideBg, transform: [{ translateY: Animated.add(pull, open.interpolate({ inputRange: [0, 1], outputRange: [520, 0] })) }] }}>
        <View {...drag.panHandlers} style={{ alignItems: 'center', marginHorizontal: -space[500], paddingTop: space[300], gap: space[500], ...({ touchAction: 'none', cursor: 'grab' } as object) }}>
          <View style={{ width: 36, height: 4, borderRadius: 2, backgroundColor: theme.border.defaultSecondary2 }} />
          {caption && <Text color={theme.text.defaultOtherMainSecondary} style={{ textAlign: 'center', paddingHorizontal: space[500] }}>{caption}</Text>}
          {image && <Image source={image} resizeMode="contain" style={imageSize} />}
        </View>
        <Text variant="textMdSemiBold" role="heading" color={theme.text.defaultOnColorBg} style={{ alignSelf: 'center', maxWidth: 290, textAlign: 'center' }}>{title}</Text>
        {points.length > 0 && (
          <View style={{ gap: space[350], paddingLeft: space[200] }}>
            {points.map(point => (
              <View key={point.text} style={{ flexDirection: 'row', alignItems: 'center', gap: space[250] }}>
                <Icon name={point.icon} size={20} color={theme.icon.defaultMain} />
                <Text color={theme.text.defaultTertiary} style={{ flex: 1 }}>{point.text}</Text>
              </View>
            ))}
          </View>
        )}
        {children}
        {link && <Text role="button" color={theme.text.secondaryBlue} onPress={link.onPress} style={{ alignSelf: 'flex-start', paddingLeft: space[200] }}>{link.label}</Text>}
        {actions.length > 0 && (
          <View style={{ flexDirection: 'row', gap: space[200] }}>
            {actions.map((action, i) => {
              const main = i === actions.length - 1 && !action.outlined
              const color = main ? theme.text.primaryOnColor : i === actions.length - 1 ? theme.text.primaryDefault : theme.text.defaultTertiary
              return (
                <Pressable key={action.label} role="button" onPress={() => leave.current(action.onPress ?? onClose)} hitSlop={{ top: 8, bottom: 8 }} style={({ pressed }) => ({ flex: 1, minHeight: 36, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: space[100], paddingHorizontal: space[200], borderRadius: radius.round, borderWidth: main ? 0 : borderWidth[100], borderColor: theme.border.defaultMain, backgroundColor: main ? theme.surface.primaryDefault : 'transparent', opacity: pressed ? 0.8 : 1 })}>
                  {action.icon && <Icon name={action.icon} size={16} color={color} />}
                  <Text variant="textXsSemiBold" color={color}>{action.label}</Text>
                </Pressable>
              )
            })}
          </View>
        )}
      </Animated.View>
    </View>
  )
}
```
