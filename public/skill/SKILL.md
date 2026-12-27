---
name: whatsapp-babel-design-system
description: Build Android chat interfaces in React Native with the WhatsApp Babel design system. Use when creating or editing screens, message bubbles, translation or voice message UI, or when turning a frame of the WhatsApp Babel Figma file into code.
---

# WhatsApp Babel Design System

An independent design study by Ulrich UiX that adds translation to WhatsApp on Android. Not affiliated with WhatsApp or Meta.

## Before you write anything

1. Find the component in the catalog below and read its page: `https://whatsapp-babel.vercel.app/components/<name>.md`.
2. If you start from a Figma frame, match layers by name. Figma instance names map to the components in the catalog, and Figma variable names map to tokens (see below).
3. If the files are not in the project yet, download `https://whatsapp-babel.vercel.app/whatsapp-babel-native.zip`. They need React Native 0.77 or later and `react-native-svg`.

## Rules

1. Read colors from `useTheme()`. Never write a hex value in a component.
2. The path of a color is always Brand, then Alias, then Mapped. Components only ever read Mapped.
3. Take sizes from `space`, `radius`, `borderWidth` and `type`. The step is the Figma name: `space[400]` is Number/Scale/400, which is 16.
4. A new kind of message is a new part inside `Bubble`, never a new bubble.
5. Keep the original one tap away wherever something was translated. Say doubt in words, not as a percentage.
6. Every pressable thing reaches 48 by 48 with `hitSlop` and has a `role` and a name.
7. Respect reduced motion with `useReducedMotion()`.
8. Look for an icon in `IconName` before drawing one. Icons sit on a 24 grid with a stroke of 1.5 to 2.

## Token map

A Figma name like `Surface/Primary/Default-outside-tag` becomes `theme.surface.primaryDefaultOutsideTag`: the group first, then the rest in camel case. Spelling mistakes in Figma are corrected in code (Defult is Default, fried is Friend, Tetiary is Tertiary). The full list is in `https://whatsapp-babel.vercel.app/tokens.json`.

| Token | Figma | Light | Dark | Theme 2, light | Theme 3, light |
| --- | --- | --- | --- | --- | --- |
| `theme.surface.primaryMessageBubbleMeBg` | Surface/Primary/Message-Bubble-me-bg | #d8fdd2 | #134d37 | #facce5 | #d5e6fe |
| `theme.surface.messageBubbleFriendBg` | Surface/Message-Bubble-fried-bg | #ffffff | #1f272a | #ffffff | #ffffff |
| `theme.surface.primaryDefault` | Surface/Primary/Defult | #1dab60 | #25be64 | #b80066 | #0064e0 |
| `theme.surface.outsideBg` | Surface/Outside-bg | #ffffff | #0b1014 | #ffffff | #ffffff |
| `theme.surface.chatsBg` | Surface/Chats-BG | #f5f2eb | #13181c | #f5ebf1 | #f5f2eb |
| `theme.text.defaultMainText` | Text/Default/Main-Text | #0b1014 | #e2e8ea | #110d0f | #0b1014 |
| `theme.text.defaultOtherMainSecondary` | Text/Default/other-main-Secondary | #6d7779 | #929ea2 | #64505b | #6d7779 |
| `theme.text.primaryDefault` | Text/Primary/Default | #1dab60 | #25be64 | #b80066 | #0064e0 |
| `theme.icon.primaryBlue` | Icon/Primary/Blue | #1a78dc | #1a78dc | #1a78dc | #1a78dc |

## Catalog

### Atoms

- [Icon](https://whatsapp-babel.vercel.app/components/icon.md): All 164 drawings behind one name. Swap the name and the drawing changes, nothing else moves.
- [Avatar](https://whatsapp-babel.vercel.app/components/avatar.md): A face, or initials when there is no picture. In a chat with Babel on, it carries the ring with two arrows.
- [CountBadge](https://whatsapp-babel.vercel.app/components/count-badge.md): How many messages wait for you, and whether one of them names you.
- [Chip](https://whatsapp-babel.vercel.app/components/chip.md): Filters a list in place.
- [Toggle](https://whatsapp-babel.vercel.app/components/toggle.md): On or off, right away. A check and a minus say which, so color is never alone.
- [TextButton](https://whatsapp-babel.vercel.app/components/text-button.md): The quiet button in the theme color, used in dialogs and under message cards.
- [Fab](https://whatsapp-babel.vercel.app/components/fab.md): Three floating buttons: start a chat, ask Meta AI, and turn on Babel.
- [MessageStatus](https://whatsapp-babel.vercel.app/components/message-status.md): Sending, sent, delivered, read.
- [LanguageBadge](https://whatsapp-babel.vercel.app/components/language-badge.md): Says that a message was translated, from which language, and brings back the original.
- [SoundWave](https://whatsapp-babel.vercel.app/components/sound-wave.md): The shape of a voice, and how far you are in it.
- [Skeleton](https://whatsapp-babel.vercel.app/components/skeleton.md): Keeps the place of words that are on their way, so the chat does not jump.
- [DateTag](https://whatsapp-babel.vercel.app/components/date-tag.md): Marks the start of a day in a chat.

### Molecules

- [Bubble](https://whatsapp-babel.vercel.app/components/bubble.md): The shell around every message: side, color, corners, tail, shadow. You choose what goes inside.
- [ReplyQuote](https://whatsapp-babel.vercel.app/components/reply-quote.md): The message you are answering, small, at the top of your answer.
- [TranslatedText](https://whatsapp-babel.vercel.app/components/translated-text.md): A message in your language, with the original one tap away.
- [VoiceMessage](https://whatsapp-babel.vercel.app/components/voice-message.md): A real voice, what it means, and the words that were heard.
- [Poll](https://whatsapp-babel.vercel.app/components/poll.md): One question, a few answers, and where everybody stands.
- [Attachment](https://whatsapp-babel.vercel.app/components/attachment.md): One card for documents, links, events, calls and contacts.
- [ReactionBar](https://whatsapp-babel.vercel.app/components/reaction-bar.md): Six feelings, one press away.
- [Notice](https://whatsapp-babel.vercel.app/components/notice.md): The app speaking inside the chat.
- [Dialog](https://whatsapp-babel.vercel.app/components/dialog.md): Stops everything for one decision.
- [Menu](https://whatsapp-babel.vercel.app/components/menu.md): A short list of things to do.
- [SearchBar](https://whatsapp-babel.vercel.app/components/search-bar.md): Finds a chat while you type.
- [MessageInput](https://whatsapp-babel.vercel.app/components/message-input.md): Write or speak. The microphone turns into a send button as soon as there are words.

### Organisms

- [TopBar](https://whatsapp-babel.vercel.app/components/top-bar.md): Who you are talking to, and how to call them.
- [BottomNav](https://whatsapp-babel.vercel.app/components/bottom-nav.md): The five places of the app, in a bar that floats over the list.
- [ChatRow](https://whatsapp-babel.vercel.app/components/chat-row.md): A whole conversation in one line.
- [CallRow](https://whatsapp-babel.vercel.app/components/call-row.md): One call, which way it went, and a way to call back.

### Templates

- [ChatScreen](https://whatsapp-babel.vercel.app/components/chat-screen.md): The chat of the prototype. The button above the send button turns Babel on and off.
- [ChatsScreen](https://whatsapp-babel.vercel.app/components/chats-screen.md): The first screen: search, filters, chats, tabs.

## Check your work

- Switch `ThemeProvider` between `brand="main"` (green), `brand="rose"` (pink) and `brand="blue"`, and between `mode="light"` and `mode="dark"`. Nothing should keep its old color.
- Make the text twice as long. Nothing should be cut.
- Read the screen with TalkBack.
