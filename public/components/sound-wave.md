# SoundWave

The shape of a voice, and how far you are in it.

- Level: atoms
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4076-27449 ("sound wave", 9 variants)
- Source: https://whatsapp-babel.vercel.app/native/SoundWave.tsx
- Needs: theme

## Use it

Inside a voice message. Give it the position of your player, from 0 to 1.

## Avoid

Do not use it as decoration where nothing plays.

## Example

```tsx
<SoundWave progress={position / duration} heard />
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| progress | `number` | `0` | From 0 to 1. |
| heard | `boolean` |  | Someone has listened to it, so the marker turns blue. |

## Tokens

- `theme.icon.defaultOtherMainSecondary` is Mapped / Icon/Default/other-main-Secondary in Figma
- `theme.icon.defaultClose` is Mapped / Icon/Default/close in Figma
- `theme.icon.primaryBlueSecondary` is Mapped / Icon/Primary/Blue-Secondary in Figma
- `theme.icon.primaryDefault` is Mapped / Icon/Primary/Default in Figma

## Source

```tsx
import { View } from 'react-native'
import { useTheme } from './theme'

/** Bar heights measured from the Figma component. The round ends add 2. */
const bars = [1, 10, 16, 10, 2, 10, 1, 10, 16, 8, 1, 16, 14, 10, 8, 16, 20, 1, 16, 10, 12, 7.3, 4.4, 1.5, 8, 10, 4, 16, 10, 10, 12, 18, 20, 18, 7.3, 10, 4.4]

export type SoundWaveProps = {
  /** From 0 to 1. */
  progress?: number
  /** Someone has listened to it, so the marker turns blue. */
  heard?: boolean
}

export function SoundWave({ progress = 0, heard }: SoundWaveProps) {
  const theme = useTheme()
  const started = progress > 0
  return (
    <View role="progressbar" aria-label="Voice message" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)} style={{ width: 146, height: 22, flexDirection: 'row', alignItems: 'center', gap: 2 }}>
      {bars.map((height, i) => (
        <View key={i} style={{ width: 2, height: height + 2, borderRadius: 1, backgroundColor: !started || i / bars.length < progress ? theme.icon.defaultOtherMainSecondary : theme.icon.defaultClose }} />
      ))}
      <View style={{ position: 'absolute', left: (heard ? -5 : -3) + progress * 144, top: 6, width: 10, height: 10, borderRadius: 5, backgroundColor: started || heard ? theme.icon.primaryBlueSecondary : theme.icon.primaryDefault }} />
    </View>
  )
}
```
