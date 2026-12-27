# BabelSettings

The language you read, and how Babel behaves.

- Level: templates
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4829-310311 ("Translation settings", 1 variant)
- Source: https://whatsapp-babel.vercel.app/native/BabelSettings.tsx
- Needs: Icon, pictures, Text, theme, Toggle, TopBar, tokens

## Use it

From the settings of the app and from the first card.

## Avoid

Do not turn Babel on by itself.

## Example

```tsx
<BabelSettings value={settings} onChange={setSettings} onBack={goBack} />
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| value (required) | `BabelPreferences` |  |  |
| onChange (required) | `(value: BabelPreferences) => void` |  |  |
| onBack | `() => void` |  |  |

## Tokens

- `theme.text.defaultOtherMainSecondary` is Mapped / Text/Default/other-main-Secondary in Figma
- `theme.icon.primaryDefault` is Mapped / Icon/Primary/Default in Figma
- `theme.icon.defaultMain` is Mapped / Icon/Default/Main in Figma
- `theme.border.onColorSecondary` is Mapped / Borders/On-Color/Secondary in Figma
- `theme.surface.outsideBg` is Mapped / Surface/Outside-bg in Figma
- `theme.text.secondaryBlue` is Mapped / Text/Secondary/Blue in Figma
- `type.paragraphSm` is Font/Paragraph/Paragraph/Sm in Figma
- `type.textXsSemiBold` is Font/Text/Text Xs/Semi-Bold in Figma
- `type.textSmSemiBold` is Font/Text/Text Sm/Semi-Bold in Figma
- `type.textMdSemiBold` is Font/Text/Text Md/Semi-Bold in Figma

## Source

```tsx
import { useState } from 'react'
import { Image, Pressable, ScrollView, View } from 'react-native'
import { Icon } from './Icon'
import { art } from './pictures'
import { Text } from './Text'
import { useTheme } from './theme'
import { Toggle } from './Toggle'
import { TopBar } from './TopBar'
import { borderWidth, space } from './tokens'

export type BabelPreferences = {
  receive: 'manual' | 'never'
  showSource: boolean
  language: string
}

export type BabelSettingsProps = {
  value: BabelPreferences
  onChange: (value: BabelPreferences) => void
  onBack?: () => void
}

const choices = [['manual', 'Manually', 'Toggle Translate on individual chat info'], ['never', 'Never', undefined]] as const
export const languages = ['English', 'Arabic', 'Afrikaans', 'Armenian', 'Basque', 'Bengali', 'Catalan', 'Chinese', 'Croatian', 'Czech', 'Danish', 'Dutch', 'Estonian', 'Finnish', 'French', 'Georgian', 'German', 'Greek', 'Hebrew', 'Hindi', 'Hungarian', 'Indonesian', 'Italian', 'Japanese', 'Korean', 'Malay', 'Persian', 'Polish', 'Portuguese', 'Punjabi', 'Russian', 'Spanish', 'Swahili', 'Swedish', 'Tamil', 'Thai', 'Turkish', 'Ukrainian', 'Vietnamese', 'Welsh', 'Zulu']

/** The page behind Settings: when to translate, whether to show the source, and which language you read. */
export function BabelSettings({ value, onChange, onBack }: BabelSettingsProps) {
  const theme = useTheme()
  const [picking, setPicking] = useState(false)
  const quiet = theme.text.defaultOtherMainSecondary
  const radio = (label: string, hint: string | undefined, on: boolean, press: () => void) => (
    <Pressable key={label} role="radio" aria-checked={on} onPress={press} style={{ minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: space[400], paddingVertical: space[200], paddingHorizontal: space[500] }}>
      <View style={{ width: 20, height: 20, borderRadius: 10, borderWidth: borderWidth[200], alignItems: 'center', justifyContent: 'center', borderColor: on ? theme.icon.primaryDefault : theme.icon.defaultMain }}>{on && <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: theme.icon.primaryDefault }} />}</View>
      <View style={{ flex: 1, gap: space[50] }}><Text variant="paragraphSm">{label}</Text>{hint && <Text color={quiet}>{hint}</Text>}</View>
    </Pressable>
  )
  const section = (title: string) => <Text variant="textXsSemiBold" color={quiet} style={{ paddingTop: space[400], paddingBottom: space[100], paddingHorizontal: space[500] }}>{title}</Text>
  const line = <View style={{ height: borderWidth[50], marginTop: space[200], backgroundColor: theme.border.onColorSecondary }} />
  if (picking) {
    return (
      <View style={{ flex: 1, backgroundColor: theme.surface.outsideBg }}>
        <TopBar kind="selection" title="App language" onBack={() => setPicking(false)} />
        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: space[600] }}>
          <Text variant="textSmSemiBold" style={{ padding: space[500], paddingBottom: space[200] }}>What language do you want to be displayed in your chats?</Text>
          <View role="radiogroup" aria-label="Language">{languages.map((name, i) => radio(name, i ? undefined : '(Device’s language)', value.language === name, () => { onChange({ ...value, language: name }); setPicking(false) }))}</View>
        </ScrollView>
      </View>
    )
  }
  return (
    <View style={{ flex: 1, backgroundColor: theme.surface.outsideBg }}>
      <TopBar kind="selection" title="WhatsApp Babel Settings" onBack={onBack} />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: space[600] }}>
        <View style={{ alignItems: 'center', gap: space[400], paddingTop: space[600], paddingHorizontal: space[600] }}>
          <Image source={art.bubbles} resizeMode="contain" style={{ width: 216, height: 120 }} />
          <Text variant="textMdSemiBold" role="heading" style={{ textAlign: 'center' }}>Translate your chats with AI in real time</Text>
          <Text color={quiet} style={{ textAlign: 'center' }}>Choose languages and translation preferences for a seamless experience. You can adjust this at any time. <Text color={theme.text.secondaryBlue}>Learn more</Text></Text>
        </View>
        {line}
        {section('Receive translated messages')}
        <View role="radiogroup" aria-label="Receive translated messages">{choices.map(([id, label, hint]) => radio(label, hint, value.receive === id, () => onChange({ ...value, receive: id })))}</View>
        {line}
        {section('AI translate settings')}
        <View style={{ minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: space[400], paddingVertical: space[200], paddingHorizontal: space[500] }}>
          <View style={{ flex: 1, gap: space[50] }}><Text variant="paragraphSm">Show language source on translated messages</Text><Text color={quiet}>See which language each message was originally sent in</Text></View>
          <Toggle label="Show language source" value={value.showSource} onValueChange={showSource => onChange({ ...value, showSource })} />
        </View>
        <Pressable role="button" onPress={() => setPicking(true)} style={{ minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: space[400], paddingHorizontal: space[500] }}>
          <Icon name="ai-translate-outline" size={24} color={theme.icon.defaultMain} />
          <View style={{ flex: 1, gap: space[50] }}><Text variant="paragraphSm">Translate language</Text><Text color={quiet}>{value.language}</Text></View>
          <Icon name="chevron-right-outline" size={14} color={theme.icon.defaultMain} />
        </Pressable>
      </ScrollView>
    </View>
  )
}
```
