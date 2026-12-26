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
