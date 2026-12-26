# LanguageBadge

Says that a message was translated, from which language, and brings back the original.

- Level: atoms
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4076-32071 ("Reply content/AI translate", 1 variant)
- Source: https://whatsapp-babel.vercel.app/native/LanguageBadge.tsx
- Needs: Icon, Text, theme, tokens

## Use it

On every translated message, always in the same place.

## Avoid

Do not show a score like 82%. Nobody knows what to do with it.

## Why it is like this

In week six it turned out that WhatsApp already translates. The question stopped being how to translate and became how to be trusted, so doubt is written in words.

## Example

```tsx
<LanguageBadge language="Portuguese" onPress={showOriginal} />
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| language (required) | `string` |  | The language the message was written in. |
| showingOriginal | `boolean` |  | The person is reading the original instead of the translation. |
| lowConfidence | `boolean` |  | Babel is unsure. The badge says so in words, never as a percentage. |
| onPress | `() => void` |  |  |

## Tokens

- `theme.text.defaultOtherMainSecondary` is Mapped / Text/Default/other-main-Secondary in Figma
- `theme.text.primaryDefault` is Mapped / Text/Primary/Default in Figma
- `theme.icon.defaultOtherMainSecondary` is Mapped / Icon/Default/other-main-Secondary in Figma
- `type.paragraph2Xs` is Font/Paragraph/Paragraph/2Xs in Figma

## Source

```tsx
import { Pressable } from 'react-native'
import { Icon } from './Icon'
import { Text } from './Text'
import { useTheme } from './theme'
import { space } from './tokens'

export type LanguageBadgeProps = {
  /** The language the message was written in. */
  language: string
  /** The person is reading the original instead of the translation. */
  showingOriginal?: boolean
  /** Babel is unsure. The badge says so in words, never as a percentage. */
  lowConfidence?: boolean
  onPress?: () => void
}

export function LanguageBadge({ language, showingOriginal, lowConfidence, onPress }: LanguageBadgeProps) {
  const theme = useTheme()
  const color = lowConfidence ? theme.text.defaultOtherMainSecondary : theme.text.primaryDefault
  const label = lowConfidence ? 'Low confidence' : showingOriginal ? `${language}, original` : `From ${language}`
  return (
    <Pressable
      role="button"
      aria-label={showingOriginal ? 'Show the translation' : `${label}. Show the original`}
      onPress={onPress}
      disabled={!onPress}
      hitSlop={{ top: 16, bottom: 16, left: 8, right: 8 }}
      style={{ minHeight: 16, flexDirection: 'row', alignItems: 'center', gap: space[100] }}
    >
      <Icon name={lowConfidence ? 'exclamation-mark-triangle-outline' : 'ai-translate-outline'} size={lowConfidence ? 12 : 16} color={theme.icon.defaultOtherMainSecondary} />
      <Text variant="paragraph2Xs" color={color}>{label}</Text>
    </Pressable>
  )
}
```
