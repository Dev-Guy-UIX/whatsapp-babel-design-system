# LanguageBadge

Says that a message was translated, from which language, and brings back the original.

- Level: atoms
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4076-32071 ("Reply content/AI translate", 1 variant)
- Source: https://whatsapp-babel.vercel.app/native/LanguageBadge.tsx
- Needs: Icon, Skeleton, Text, theme, tokens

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
| reason | `string` |  | What to check, in two or three words: Hard to hear, Two meanings, Not supported. |
| loading | `boolean` |  | The translation is on its way. |
| onPress | `() => void` |  |  |

## Tokens

- `theme.text.primaryDefault` is Mapped / Text/Primary/Default in Figma
- `theme.icon.defaultOtherMainSecondary` is Mapped / Icon/Default/other-main-Secondary in Figma
- `theme.text.defaultOtherMainSecondary` is Mapped / Text/Default/other-main-Secondary in Figma
- `type.paragraph2Xs` is Font/Paragraph/Paragraph/2Xs in Figma

## Source

```tsx
import { createContext, useContext } from 'react'
import { Pressable, View } from 'react-native'
import { Icon } from './Icon'
import { Spinner } from './Skeleton'
import { Text } from './Text'
import { useTheme } from './theme'
import { space } from './tokens'

/** The few words Babel says inside a message. Provide your own to show them in the language of the app. */
export const BabelWords = createContext({ from: 'From', original: 'original', translating: 'Translating...', transcription: 'AI Transcription', transcribing: 'Transcribing...', differ: 'Translation may differ', useful: ['Was this transcript ', 'useful', ' or ', 'not useful'], thanks: 'Thank you. This helps the next one.' })

export type LanguageBadgeProps = {
  /** The language the message was written in. */
  language: string
  /** The person is reading the original instead of the translation. */
  showingOriginal?: boolean
  /** Babel is unsure. The badge says so in words, never as a percentage. */
  lowConfidence?: boolean
  /** What to check, in two or three words: Hard to hear, Two meanings, Not supported. */
  reason?: string
  /** The translation is on its way. */
  loading?: boolean
  onPress?: () => void
}

export function LanguageBadge({ language, showingOriginal, lowConfidence, reason, loading, onPress }: LanguageBadgeProps) {
  const words = useContext(BabelWords)
  const theme = useTheme()
  if (loading) {
    return (
      <View role="status" style={{ flexDirection: 'row', alignItems: 'center', gap: space[100] }}>
        <Spinner color={theme.text.primaryDefault} /><Text variant="paragraph2Xs" color={theme.text.primaryDefault} style={{ fontStyle: 'italic' }}>{words.translating}</Text>
      </View>
    )
  }
  const ink = theme.icon.defaultOtherMainSecondary
  const label = lowConfidence ? reason ?? words.differ : showingOriginal ? `${language}, ${words.original}` : `${words.from} ${language}`
  return (
    <Pressable
      role="button"
      aria-label={showingOriginal ? 'Show the translation' : `${label}. Show the original`}
      onPress={onPress}
      disabled={!onPress}
      hitSlop={{ top: 16, bottom: 16, left: 8, right: 8 }}
      style={{ flexShrink: 1, flexDirection: 'row', alignItems: 'center', gap: lowConfidence ? space[100] : space[50] }}
    >
      {lowConfidence
        ? <Icon name="exclamation-mark-triangle-outline" size={12} color={ink} />
        : (
          <View style={{ width: 24, height: 16 }}>
            <Icon name="translate-outline" size={16} color={ink} />
            <View style={{ position: 'absolute', left: 11.6, top: 1.8 }}><Icon name="ai-magic-filled" size={12.4} color={ink} /></View>
          </View>
        )}
      <Text variant="paragraph2Xs" numberOfLines={1} color={lowConfidence ? theme.text.defaultOtherMainSecondary : theme.text.primaryDefault} style={{ flexShrink: 1 }}>{label}</Text>
    </Pressable>
  )
}
```
