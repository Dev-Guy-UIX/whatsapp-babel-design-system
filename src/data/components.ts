/* What a person or an AI needs to know that the code cannot say: when to use it, when not to, and why it is like this. */
export type Level = 'atoms' | 'molecules' | 'organisms' | 'templates'
export type ComponentDoc = {
  slug: string; name: string; file: string; level: Level
  /** The component in Figma: node id, its name there, number of variants. */
  figma: { node: string; name: string; variants: number }
  summary: string; use: string; avoid: string
  /** What the research said, when a finding shaped it. */
  finding?: string
  usage: string
}

export const levels: { id: Level; title: string; text: string }[] = [
  { id: 'atoms', title: 'Atoms', text: 'The smallest parts. They hold one idea and know nothing about messages.' },
  { id: 'molecules', title: 'Molecules', text: 'A few atoms doing one job together: answer, listen, vote, translate.' },
  { id: 'organisms', title: 'Organisms', text: 'Whole pieces of the interface you could point at on a phone.' },
  { id: 'templates', title: 'Templates', text: 'Organisms in their place, with real words in them.' }
]

export const components: ComponentDoc[] = [
  { slug: 'icon', name: 'Icon', file: 'Icon', level: 'atoms', figma: { node: '4191:64452', name: 'Icons', variants: 164 },
    summary: 'All 164 drawings behind one name. Swap the name and the drawing changes, nothing else moves.',
    use: 'Anywhere a sign is faster than a word. Give it a label when it stands alone.', avoid: 'Do not label an icon that sits beside the same word. Screen readers would say it twice. Do not recolor the Meta AI mark: it always keeps its own pink to violet.',
    usage: `<Icon name="ai-translate-outline" size={24} label="Translate" />` },
  { slug: 'avatar', name: 'Avatar', file: 'Avatar', level: 'atoms', figma: { node: '4191:64326', name: 'Profilepicture', variants: 5 },
    summary: 'A face, or initials when there is no picture. In a chat with Babel on, it carries the ring with two arrows.',
    use: 'For people and groups, in rows, bars and voice messages.', avoid: 'Do not use the ring outside the top bar of a translated chat.',
    usage: `<Avatar name="Marcos" size={40} />` },
  { slug: 'count-badge', name: 'CountBadge', file: 'CountBadge', level: 'atoms', figma: { node: '4004:31510', name: 'number of messages', variants: 1 },
    summary: 'How many messages wait for you, and whether one of them names you.',
    use: 'At the end of a chat row.', avoid: 'Do not show zero. No badge already says it.',
    usage: `<CountBadge count={14} mentioned />` },
  { slug: 'chip', name: 'Chip', file: 'Chip', level: 'atoms', figma: { node: '4004:30472', name: 'tag', variants: 3 },
    summary: 'Filters a list in place.', use: 'In one line under the search bar, with the first one selected.', avoid: 'Do not use it to open another screen.',
    usage: `<Chip label="Unread" selected={filter === 'unread'} onPress={() => setFilter('unread')} />` },
  { slug: 'toggle', name: 'Toggle', file: 'Toggle', level: 'atoms', figma: { node: '4007:38491', name: 'Toggle', variants: 2 },
    summary: 'On or off, right away. A check and a minus say which, so color is never alone.',
    use: 'For one setting that takes effect at once.', avoid: 'Do not use it when the person still has to press Save.',
    finding: 'Five people pressed and held every single message to translate it and found it tiring. One switch per chat replaced all of that.',
    usage: `<Toggle label="Translate this chat" value={on} onValueChange={setOn} />` },
  { slug: 'text-button', name: 'TextButton', file: 'TextButton', level: 'atoms', figma: { node: '4141:22829', name: 'Button', variants: 1 },
    summary: 'The quiet button in the theme color, used in dialogs and under message cards.', use: 'Start with a verb: Respond, View votes, Try again.', avoid: 'Do not write OK when you can say what happens.',
    usage: `<TextButton label="Try again" onPress={retry} />` },
  { slug: 'fab', name: 'Fab', file: 'Fab', level: 'atoms', figma: { node: '4191:64271', name: 'Main FAB', variants: 1 },
    summary: 'Three floating buttons: start a chat, ask Meta AI, and turn on Babel.', use: 'main and meta go in the list of chats. babel goes inside a chat, 8 above the send button.', avoid: 'Do not put Meta AI inside a chat. That place belongs to Babel.',
    usage: `<Fab label="New chat" onPress={startChat} />` },
  { slug: 'message-status', name: 'MessageStatus', file: 'MessageStatus', level: 'atoms', figma: { node: '4076:31021', name: 'Message Status', variants: 3 },
    summary: 'Sending, sent, delivered, read.', use: 'Only on your own messages, after the time.', avoid: 'Do not recolor it. Blue means read, and people already know that.',
    usage: `<MessageStatus status="read" />` },
  { slug: 'language-badge', name: 'LanguageBadge', file: 'LanguageBadge', level: 'atoms', figma: { node: '4076:32071', name: 'Reply content/AI translate', variants: 1 },
    summary: 'Says that a message was translated, from which language, and brings back the original.',
    use: 'On every translated message, always in the same place.', avoid: 'Do not show a score like 82%. Nobody knows what to do with it.',
    finding: 'In week six it turned out that WhatsApp already translates. The question stopped being how to translate and became how to be trusted, so doubt is written in words.',
    usage: `<LanguageBadge language="Portuguese" onPress={showOriginal} />` },
  { slug: 'sound-wave', name: 'SoundWave', file: 'SoundWave', level: 'atoms', figma: { node: '4076:27449', name: 'sound wave', variants: 9 },
    summary: 'The shape of a voice, and how far you are in it.', use: 'Inside a voice message. Give it the position of your player, from 0 to 1.', avoid: 'Do not use it as decoration where nothing plays.',
    usage: `<SoundWave progress={position / duration} heard />` },
  { slug: 'skeleton', name: 'Skeleton', file: 'Skeleton', level: 'atoms', figma: { node: '4303:105228', name: 'Lauding bar', variants: 24 },
    summary: 'Keeps the place of words that are on their way, so the chat does not jump.', use: 'As many lines as you expect to receive.', avoid: 'Do not hide the original message while the translation loads.',
    usage: `<Skeleton lines={2} from="friend" />` },
  { slug: 'date-tag', name: 'DateTag', file: 'DateTag', level: 'atoms', figma: { node: '4221:55585', name: 'Date', variants: 1 },
    summary: 'Marks the start of a day in a chat.', use: 'Before the first message of the day.', avoid: 'Do not use it for system messages. That is a Notice.',
    usage: `<DateTag>September 28, 2026</DateTag>` },

  { slug: 'bubble', name: 'Bubble', file: 'Bubble', level: 'molecules', figma: { node: '4110:25729', name: 'Message-bubble', variants: 344 },
    summary: 'The shell around every message: side, color, corners, tail, shadow. You choose what goes inside.',
    use: 'Put parts in it: a ReplyQuote, then the content, then the footer.', avoid: 'Do not add a new kind of bubble. Add a new part.',
    finding: 'The voice bubble went through several tested versions until it felt like WhatsApp. Here a new version only changes what is inside. The shell never moves.',
    usage: `<Bubble from="me" reaction="❤️">
  <ReplyQuote name="Marcos" text="How can I help?" />
  <BubbleText>I’d like to start with 1000 kg.</BubbleText>
  <BubbleFooter time="10:19" status="read" />
</Bubble>` },
  { slug: 'reply-quote', name: 'ReplyQuote', file: 'ReplyQuote', level: 'molecules', figma: { node: '4076:31737', name: 'Reply content', variants: 50 },
    summary: 'The message you are answering, small, at the top of your answer.', use: 'First thing inside a Bubble.', avoid: 'Do not quote more than two lines.',
    usage: `<ReplyQuote name="You" text="Can you do CIF Lagos?" onPress={jumpToMessage} />` },
  { slug: 'translated-text', name: 'TranslatedText', file: 'TranslatedText', level: 'molecules', figma: { node: '4370:227851', name: 'Message-bubble, Low T confidence', variants: 64 },
    summary: 'A message in your language, with the original one tap away.', use: 'For any text message Babel translated.', avoid: 'Do not show both languages at once in a busy chat.',
    finding: 'Once the question became trust, the original had to stay close. It is never more than one tap away, and an unsure translation says so.',
    usage: `<Bubble>
  <TranslatedText
    original="Como posso ajudar?"
    translation="How can I help?"
    language="Portuguese"
    time="10:14"
  />
</Bubble>` },
  { slug: 'voice-message', name: 'VoiceMessage', file: 'VoiceMessage', level: 'molecules', figma: { node: '4303:113482', name: 'Message-bubble, Voice-note-Read', variants: 90 },
    summary: 'A real voice, what it means, and the words that were heard.', use: 'Always keep the recording playable, even when the words fail.', avoid: 'Do not replace the voice with a synthetic one.',
    finding: '21 of 33 people had trouble with audio in another language, but 5 of the first 7 called an AI voice weird. So the recording stays, and the text sits under it. The translation leads, and one tap brings back what was heard.',
    usage: `<Bubble>
  <VoiceMessage
    name="Amina"
    length={12}
    time="09:41"
    language="French"
    transcript="On se voit dimanche ?"
    translation="Shall we meet on Sunday?"
  />
</Bubble>` },
  { slug: 'poll', name: 'Poll', file: 'Poll', level: 'molecules', figma: { node: '4147:28215', name: 'Message-bubble, Pool', variants: 18 },
    summary: 'One question, a few answers, and where everybody stands.', use: 'Keep answers to a few words.', avoid: 'Do not translate the answers and not the question.',
    usage: `<Bubble>
  <Poll question="Lunch on Sunday?" options={options} selected={mine} onVote={vote} />
</Bubble>` },
  { slug: 'attachment', name: 'Attachment', file: 'Attachment', level: 'molecules', figma: { node: '4147:28010', name: 'Message-bubble, Document', variants: 140 },
    summary: 'One card for documents, links, events, calls and contacts.', use: 'Give it an icon or a picture, a title, and the facts that help someone decide to open it.', avoid: 'Do not make a new card for a new kind of file.',
    usage: `<Bubble>
  <Attachment title="Price list" details={['2 pages', '1.5 MB', 'PDF']} />
  <BubbleFooter time="10:20" />
</Bubble>` },
  { slug: 'reaction-bar', name: 'ReactionBar', file: 'Reactions', level: 'molecules', figma: { node: '4221:75483', name: 'Reactions', variants: 1 },
    summary: 'Seven feelings, one press away. The faces arrive one after the other, like a small wave.', use: 'Above a message after a long press. The plus opens more faces.', avoid: 'Do not keep it open once something is chosen.',
    usage: `<ReactionBar selected={mine} onSelect={react} onMore={openEmoji} />` },
  { slug: 'notice', name: 'Notice', file: 'Notice', level: 'molecules', figma: { node: '4147:31583', name: 'Alert', variants: 12 },
    summary: 'The app speaking inside the chat.', use: 'Say what happened and what to do about it.', avoid: 'Do not use the warning tone for news about translation. It is for privacy and safety.',
    finding: '25 things that can go wrong were mapped, each with its own words. This is where most of them are said.',
    usage: `<Notice action={{ label: 'Learn more', onPress: open }}>
  Translation is now off for this chat. Messages show in their original language.
</Notice>` },
  { slug: 'dialog', name: 'Dialog', file: 'Dialog', level: 'molecules', figma: { node: '4303:69769', name: 'Fail Modal', variants: 2 },
    summary: 'Stops everything for one decision.', use: 'When going on without an answer would lose something.', avoid: 'Do not use it for news. That is a Notice.',
    usage: `<Dialog
  title="Download failed"
  confirm={{ label: 'Try again', onPress: retry }}
  cancel={{ label: 'Later', onPress: close }}
>
  Portuguese needs 45 MB. Check your connection.
</Dialog>` },
  { slug: 'menu', name: 'Menu', file: 'Menu', level: 'molecules', figma: { node: '4597:200278', name: 'Menu list', variants: 2 },
    summary: 'A short list of things to do.', use: 'From the three dots, or after a long press on a message.', avoid: 'Do not go past seven or eight lines.',
    usage: `<Menu label="Message options" items={[{ label: 'Reply', icon: 'arrow-top-left-outline', onPress: reply }]} />` },
  { slug: 'search-bar', name: 'SearchBar', file: 'SearchBar', level: 'molecules', figma: { node: '4191:61309', name: 'search-bar', variants: 1 },
    summary: 'Finds a chat while you type.', use: 'Under the title of a tab.', avoid: 'Do not hide it behind an icon on the first tab.',
    usage: `<SearchBar value={query} onChangeText={setQuery} />` },
  { slug: 'message-input', name: 'MessageInput', file: 'MessageInput', level: 'molecules', figma: { node: '4147:31754', name: 'Text inputs', variants: 44 },
    summary: 'Write or speak. The microphone turns into a send button as soon as there are words.', use: 'At the bottom of a chat.', avoid: 'Do not show both buttons at once.',
    finding: '29 of 33 people prefer sending a voice message in some situations, a good reason to keep the microphone as the resting state.',
    usage: `<MessageInput onSend={send} onSendVoice={sendVoice} reply={reply} onCancelReply={cancel} />` },
  { slug: 'voice-recorder', name: 'VoiceRecorder', file: 'VoiceRecorder', level: 'molecules', figma: { node: '4147:31754', name: 'Text inputs, Voice', variants: 44 },
    summary: 'Record, pause, listen, go on, send. The bars follow the voice.', use: 'MessageInput opens it for you when the microphone is pressed.', avoid: 'Do not send when recording stops. People want to listen first.',
    finding: '29 of 33 people prefer sending a voice message in some situations.',
    usage: `<VoiceRecorder onSend={seconds => sendVoice(seconds)} onCancel={close} />` },
  { slug: 'media', name: 'Media', file: 'Media', level: 'molecules', figma: { node: '4111:27091', name: 'Media', variants: 6 },
    summary: 'Photos, videos and stickers. A picture reaches every edge of its bubble.', use: 'Inside a Bubble, with a caption that Babel can translate. One picture without words carries its own time.', avoid: 'Do not leave out the label. It is the only thing a screen reader can say about a photo.',
    usage: `<Bubble>
  <Media sources={photos} more={4} label="Solar panels and their parts" />
  <BubbleFooter time="14:07" />
</Bubble>

<Bubble from="me">
  <Media sources={[photo]} label="The balcony at sunset" time="14:08" status="read" />
</Bubble>` },
  { slug: 'contact-card', name: 'ContactCard', file: 'ContactCard', level: 'molecules', figma: { node: '4562:149510', name: 'Contact not saved modal', variants: 1 },
    summary: 'Who is this? What you share with a number you have not saved.', use: 'At the top of a chat with someone new.', avoid: 'Do not hide Block. It is as easy to reach as Add.',
    usage: `<ContactCard title="+86 138 0013 8000" nickname="~ Wei_GZ_Trading" groups={{ count: 2, name: 'Made in CHINA' }} onAdd={add} onBlock={block} />` },
  { slug: 'summary', name: 'Summary', file: 'Summary', level: 'molecules', figma: { node: '4562:148898', name: '.summary-text', variants: 1 },
    summary: 'Hundreds of unread messages in a few lines, in your language.', use: 'Where the unread messages begin, and only when someone asks for it. The Meta AI mark at the top has its own colors, the same as on the button in the list of chats.', avoid: 'Do not sound complete. Say what may be missing. Do not draw the mark in one flat color or as an outline.',
    usage: `<Summary unread={232} state={state} points={points} note="This summary may be incomplete." onOpen={summarize} onClose={close} />` },
  { slug: 'sheet', name: 'Sheet', file: 'Sheet', level: 'molecules', figma: { node: '4506:140276', name: 'modal', variants: 8 },
    summary: 'An offer or an explanation that slides in from below.', use: 'When Babel notices something and needs a yes, or owes you a reason.', avoid: 'Do not take away the way out. A press outside or a pull down always closes it.',
    finding: 'Babel asks before it translates. This is where it asks.',
    usage: `<Sheet
  title="Read and reply in your own language, Marcos will see his."
  points={[{ icon: 'padlock-plus-outline', text: 'Private & encrypted' }]}
  actions={[{ label: 'Start translating', icon: 'ai-translate-outline', onPress: start }]}
  onClose={close}
/>` },

  { slug: 'top-bar', name: 'TopBar', file: 'TopBar', level: 'organisms', figma: { node: '4150:50412', name: 'Top bar', variants: 7 },
    summary: 'Who you are talking to, and how to call them.', use: 'Once at the top of a screen.', avoid: 'Do not add a fourth action. Use a Menu.',
    usage: `<TopBar title="Marcos" subtitle="Online" actions={actions} onBack={goBack} />` },
  { slug: 'bottom-nav', name: 'BottomNav', file: 'BottomNav', level: 'organisms', figma: { node: '4729:285307', name: 'Bottom Nav Bar', variants: 5 },
    summary: 'The five places of the app, in a bar that floats over the list.', use: 'On the first screen of each tab.', avoid: 'Do not show it inside a chat.',
    usage: `<BottomNav items={tabs} active={tab} onChange={setTab} />` },
  { slug: 'chat-row', name: 'ChatRow', file: 'ChatRow', level: 'organisms', figma: { node: '4191:64558', name: 'Individual chats', variants: 5 },
    summary: 'A whole conversation in one line.', use: 'In a list. Show the kind of message with an icon when it is not text.', avoid: 'Do not let the preview take two lines.',
    usage: `<ChatRow name="Marcos" preview="I can send a sample" time="10:18" unread={2} />` },
  { slug: 'call-row', name: 'CallRow', file: 'CallRow', level: 'organisms', figma: { node: '5511:563273', name: 'Call history row', variants: 3 },
    summary: 'One call, which way it went, and a way to call back.', use: 'In the Calls tab.', avoid: 'Do not rely on red alone. The arrow and its label say missed too.',
    usage: `<CallRow name="Amina" when="Today, 09:11" direction="incoming" missed />` },

  { slug: 'chat-screen', name: 'ChatScreen', file: 'ChatScreen', level: 'templates', figma: { node: '4829:310826', name: 'Chat screen, translated', variants: 1 },
    summary: 'The chat of the prototype. The button above the send button turns Babel on and off.', use: 'As a starting point, and as the test that every part works beside the others.', avoid: 'Do not ship the sample messages.',
    usage: `<ThemeProvider mode="light">
  <ChatScreen />
</ThemeProvider>` },
  { slug: 'conversation', name: 'Conversation', file: 'Conversation', level: 'templates', figma: { node: '4829:310826', name: 'Chat', variants: 1 },
    summary: 'A working chat from a list of messages: translate, reply, react, vote, record.', use: 'As the start of your own chat screen. You own the messages, it owns the gestures.', avoid: 'Do not translate inside it. Give it the original and the translation.',
    usage: `<Conversation
  bar={{ title: 'Marcos', onBack: goBack }}
  messages={messages}
  babel={babel}
  onBabel={setBabel}
  onSend={send}
  onReact={react}
/>` },
  { slug: 'babel-settings', name: 'BabelSettings', file: 'BabelSettings', level: 'templates', figma: { node: '4829:310311', name: 'Translation settings', variants: 1 },
    summary: 'The language you read, and how Babel behaves.', use: 'From the settings of the app and from the first card.', avoid: 'Do not turn Babel on by itself.',
    usage: `<BabelSettings value={settings} onChange={setSettings} onBack={goBack} />` },
  { slug: 'chats-screen', name: 'ChatsScreen', file: 'ChatsScreen', level: 'templates', figma: { node: '4829:307886', name: 'Chat list', variants: 1 },
    summary: 'The first screen: search, filters, chats, tabs.', use: 'As a starting point for the Chats tab.', avoid: 'Do not ship the sample chats.',
    usage: `<ThemeProvider mode="light">
  <ChatsScreen onOpenChat={open} />
</ThemeProvider>` }
]
export const figmaFile = 'https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study'
export const figmaLink = (node: string) => `${figmaFile}?node-id=${node.replace(':', '-')}`
export const site = 'https://babel.ulrich-uix.dev'
