# ChatsScreen

The first screen: search, filters, chats, tabs.

- Level: templates
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4191-64558 ("Individual chats", 5 variants)
- Source: https://whatsapp-babel.vercel.app/native/ChatsScreen.tsx
- Needs: BottomNav, ChatRow, Chip, Fab, SearchBar, Text, theme, TopBar, tokens

## Use it

As a starting point for the Chats tab.

## Avoid

Do not ship the sample chats.

## Example

```tsx
<ThemeProvider mode="light">
  <ChatsScreen onOpenChat={open} />
</ThemeProvider>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| onOpenChat | `(name: string) => void` |  |  |

## Tokens

- `theme.surface.outsideBg` is Mapped / Surface/Outside-bg in Figma
- `theme.text.defaultOtherMainSecondary` is Mapped / Text/Default/other-main-Secondary in Figma

## Source

```tsx
import { useState } from 'react'
import { ScrollView, View } from 'react-native'
import { BottomNav } from './BottomNav'
import { ChatRow, type ChatRowProps } from './ChatRow'
import { Chip } from './Chip'
import { Fab } from './Fab'
import { SearchBar } from './SearchBar'
import { Text } from './Text'
import { useTheme } from './theme'
import { TopBar } from './TopBar'
import { space } from './tokens'

type Chat = ChatRowProps & { group?: boolean }
const chats: Chat[] = [
  { name: 'Marcos', preview: 'If you like, I can send a sample this week.', previewIcon: 'microphone-filled', time: '10:18', unread: 2 },
  { name: 'Famille Douala', preview: 'Tantine: On mange à quelle heure ?', time: '09:59', unread: 14, mentioned: true, group: true },
  { name: 'Amina', preview: 'Inshallah, see you on Sunday', time: '09:41', status: 'read' },
  { name: 'Design crit', preview: 'Which bubble reads better?', previewIcon: 'poll-outline', time: '08:20', status: 'delivered', pinned: true, group: true },
  { name: 'Chidi', preview: 'Photo', previewIcon: 'image-outline', time: 'Yesterday', status: 'sent' }
]
const filters = ['All', 'Unread', 'Groups']

export function ChatsScreen({ onOpenChat }: { onOpenChat?: (name: string) => void }) {
  const theme = useTheme()
  const [filter, setFilter] = useState('All')
  const [query, setQuery] = useState('')
  const [tab, setTab] = useState('chats')
  const shown = chats.filter(chat => (filter === 'All' || (filter === 'Unread' && chat.unread) || (filter === 'Groups' && chat.group)) && chat.name.toLowerCase().includes(query.toLowerCase()))
  return (
    <View style={{ flex: 1, backgroundColor: theme.surface.outsideBg }}>
      <TopBar kind="tab" title="WhatsApp Babel" actions={[{ icon: 'camera-outline', label: 'Camera' }, { icon: 'menu-line-vertical-outline', label: 'More' }]} />
      <View style={{ gap: space[250], paddingHorizontal: space[300], paddingBottom: space[150] }}>
        <SearchBar value={query} onChangeText={setQuery} />
        <View style={{ flexDirection: 'row', gap: space[150] }}>{filters.map(name => <Chip key={name} label={name} selected={name === filter} onPress={() => setFilter(name)} />)}</View>
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 90 }}>
        {shown.map(({ group, ...chat }) => <ChatRow key={chat.name} {...chat} onPress={() => onOpenChat?.(chat.name)} />)}
        {!shown.length && <Text color={theme.text.defaultOtherMainSecondary} style={{ textAlign: 'center', padding: space[800] }}>No chats here. Try another filter.</Text>}
      </ScrollView>
      <View style={{ position: 'absolute', right: 16, bottom: 94 }}><Fab label="New chat" /></View>
      <View style={{ position: 'absolute', left: 10, right: 10, bottom: 12 }}><BottomNav
        active={tab}
        onChange={setTab}
        items={[
          { id: 'chats', label: 'Chats', icon: 'chat-outline', activeIcon: 'chat-filled', badge: 16 },
          { id: 'updates', label: 'Updates', icon: 'updates-outline', activeIcon: 'updates-filled' },
          { id: 'communities', label: 'Communities', icon: 'user-groups-outline', activeIcon: 'user-groups-filled', badge: 'dot' },
          { id: 'calls', label: 'Calls', icon: 'phone-outline', activeIcon: 'phone-filled', badge: 5 },
          { id: 'you', label: 'You' }
        ]}
      /></View>
    </View>
  )
}
```
