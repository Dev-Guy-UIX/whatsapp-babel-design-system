# ChatsScreen

The first screen: search, filters, chats, tabs.

- Level: templates
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4829-307886 ("Chat list", 1 variant)
- Source: https://whatsapp-babel.vercel.app/native/ChatsScreen.tsx
- Needs: BottomNav, ChatRow, Chip, Fab, Fade, Menu, people, SearchBar, Text, theme, TopBar, tokens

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
| chats | `Chat[]` | `sampleChats` |  |
| onOpenChat | `(name: string) => void` |  |  |
| onSettings | `() => void` |  | Settings, in the menu of the three dots. |

## Tokens

- `theme.surface.outsideBg` is Mapped / Surface/Outside-bg in Figma
- `theme.surface.messageBubbleFriendReplyBg` is Mapped / Surface/Message-Bubble-frend-Reply-bg in Figma
- `theme.text.defaultOtherMainSecondary` is Mapped / Text/Default/other-main-Secondary in Figma

## Source

```tsx
import { useState } from 'react'
import { Pressable, ScrollView, View } from 'react-native'
import { BottomNav } from './BottomNav'
import { ChatRow, type ChatRowProps } from './ChatRow'
import { Chip } from './Chip'
import { Fab } from './Fab'
import { Fade } from './Fade'
import { Menu } from './Menu'
import { people } from './people'
import { SearchBar } from './SearchBar'
import { Text } from './Text'
import { useTheme } from './theme'
import { TopBar } from './TopBar'
import { space } from './tokens'

export type Chat = ChatRowProps & { lists?: string[] }
/* The list of the prototype. */
export const sampleChats: Chat[] = [
  { name: 'Ulrich UiX ⚜️ (You)', source: people.ulrich, preview: 'Congratulations, your Tickets to Config2026, we are hoping to see you', previewIcon: 'image-filled', time: 'Yesterday', status: 'read', pinned: true, lists: ['Favorites'] },
  { name: 'FOF Yaoundé 🎄', source: people.fofYaounde, community: 'Friends of Figma Yaoundé', by: 'you', preview: 'Guy’s I’m a speaker at Pycon, where I’m gonna be talking about design', previewIcon: 'image-filled', time: 'Yesterday', status: 'delivered', pinned: true, lists: ['Favorites', 'Mentors'] },
  { name: 'World Cup 2026', source: people.worldCup, group: 'Official VAR Room 🍻⚽🔥', preview: 'OK!!!!!!! I need the VAR’s take RIGHT NOW', previewIcon: 'image-filled', time: '13:15', unread: 1200, mentioned: true },
  { name: 'Marcos Enrique @Tesla AI', source: people.marcos, preview: 'Bien, hermano, 👍🏻 sigue con el increíble trabajo hasta ahora', previewIcon: 'document-filled', time: '13:00', unread: 2, lists: ['Projects 🛠️'] },
  { name: 'Lacolloc Community', source: people.lacolloc, group: 'FOF Douala', preview: 'Serge reacted ✨ to “Guy’s I’m a speaker at Pycon”', time: '12:52', unread: 28 },
  { name: 'La Grande Famille Nzuzi', source: people.nzuzi, by: 'Grandma Nzuzi', preview: 'Voice message (1:14)', previewIcon: 'microphone-filled', time: '10:30', unread: 20, lists: ['Favorites'] },
  { name: 'MBOA Digital Hub', source: people.mboa, group: 'Marketing', preview: '🚨We are HIRING UX Designers', previewIcon: 'image-filled', time: '12:47', unread: 43, mentioned: true, lists: ['Projects 🛠️'] },
  { name: 'Interaction Design Foundation (IxDF)', source: people.ixdf, group: 'Announcement', preview: 'This group was mentioned.', time: '11:42', unread: 340, mentioned: true, lists: ['Mentors'] },
  { name: 'Y Combinator', source: people.yCombinator, group: 'YC@26', preview: 'Ghram reacted ✨ to “Updates on my project”', time: '11:30', unread: 468 }
]
const filters: { name: string; count?: number }[] = [{ name: 'All' }, { name: 'Unread', count: 120 }, { name: 'Favorites', count: 3 }, { name: 'Projects 🛠️', count: 35 }, { name: 'Mentors', count: 10 }]
const more = ['New group', 'New community', 'Broadcast lists', 'Linked devices', 'Starred', 'Read all', 'Settings']

export type ChatsScreenProps = {
  chats?: Chat[]
  onOpenChat?: (name: string) => void
  /** Settings, in the menu of the three dots. */
  onSettings?: () => void
}

export function ChatsScreen({ chats = sampleChats, onOpenChat, onSettings }: ChatsScreenProps) {
  const theme = useTheme()
  const [filter, setFilter] = useState('All')
  const [query, setQuery] = useState('')
  const [tab, setTab] = useState('chats')
  const [menu, setMenu] = useState(false)
  const shown = chats.filter(chat => (filter === 'All' || (filter === 'Unread' ? chat.unread : chat.lists?.includes(filter))) && chat.name.toLowerCase().includes(query.toLowerCase()))
  return (
    <View style={{ flex: 1, backgroundColor: theme.surface.outsideBg }}>
      <View style={{ paddingBottom: space[300], borderBottomWidth: 1, borderColor: theme.surface.messageBubbleFriendReplyBg }}>
        <TopBar kind="tab" title="WhatsApp" actions={[{ icon: 'camera-outline', label: 'Camera' }, { icon: 'menu-line-vertical-outline', label: 'More', onPress: () => setMenu(true) }]} />
        <View style={{ paddingHorizontal: space[250] }}><SearchBar value={query} onChangeText={setQuery} /></View>
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 110 }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexGrow: 0 }} contentContainerStyle={{ gap: space[150], alignItems: 'center', paddingTop: space[250], paddingBottom: space[400], paddingHorizontal: 13 }}>
          {filters.map(({ name, count }) => <Chip key={name} label={name} count={count} selected={name === filter} onPress={() => setFilter(name)} />)}
        </ScrollView>
        {shown.map(({ lists, ...chat }) => <ChatRow key={chat.name} {...chat} onPress={() => onOpenChat?.(chat.name)} />)}
        {!shown.length && <Text color={theme.text.defaultOtherMainSecondary} style={{ textAlign: 'center', padding: space[800] }}>No chats here. Try another filter.</Text>}
      </ScrollView>
      <Fade color={theme.surface.outsideBg} height={140} to={0.56} />
      <View style={{ position: 'absolute', right: 13, bottom: 105, alignItems: 'center', gap: space[400] }}>
        <Fab tone="meta" label="Ask Meta AI" />
        <Fab label="New chat" />
      </View>
      <View style={{ position: 'absolute', left: 10, right: 10, bottom: 23 }}>
        <BottomNav
          active={tab}
          onChange={setTab}
          items={[
            { id: 'chats', label: 'Chats', icon: 'chat-outline', activeIcon: 'chat-filled', badge: 120 },
            { id: 'updates', label: 'Updates', icon: 'updates-outline', activeIcon: 'updates-filled' },
            { id: 'communities', label: 'Communities', icon: 'user-groups-outline', activeIcon: 'user-groups-filled', badge: 'dot' },
            { id: 'calls', label: 'Calls', icon: 'phone-outline', activeIcon: 'phone-filled', badge: 5 },
            { id: 'you', label: 'You', source: people.ulrich }
          ]}
        />
      </View>
      {menu && (
        <Pressable aria-label="Close the menu" onPress={() => setMenu(false)} style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, alignItems: 'flex-end', paddingTop: 44, paddingRight: 5 }}>
          <View><Menu label="More" items={more.map(label => ({ label, fresh: label === 'Settings', onPress: () => { setMenu(false); if (label === 'Settings') onSettings?.() } }))} /></View>
        </Pressable>
      )}
    </View>
  )
}
```
