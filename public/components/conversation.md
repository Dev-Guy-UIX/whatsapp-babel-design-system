# Conversation

A working chat from a list of messages: translate, reply, react, vote, record.

- Level: templates
- Figma: https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study?node-id=4829-310826 ("Chat", 1 variant)
- Source: https://babel.ulrich-uix.dev/native/Conversation.tsx
- Needs: Attachment, Bubble, DateTag, Dialog, Fab, Fade, Icon, Media, Menu, MessageInput, MessageStatus, motion, Notice, Poll, Reactions, ReplyQuote, ReplyPreview, Skeleton, theme, TopBar, TranslatedText, VoiceMessage, Wallpaper, tokens

## Use it

As the start of your own chat screen. You own the messages, it owns the gestures.

## Avoid

Do not translate inside it. Give it the original and the translation.

## Example

```tsx
<Conversation
  bar={{ title: 'Marcos', onBack: goBack }}
  messages={messages}
  babel={babel}
  onBabel={setBabel}
  onSend={send}
  onReact={react}
/>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| bar (required) | `TopBarProps` |  |  |
| messages (required) | `ChatMessage[]` |  |  |
| people | `Record<string, Person>` |  | Everyone in the chat. With more than one person besides me, names and faces show beside the bubbles. |
| babel (required) | `BabelState` |  |  |
| onBabel (required) | `(next: BabelState) => void` |  | The button above the send button, and the two answers of its question. |
| language | `string` |  | The language you read. |
| draft | `string` |  |  |
| onDraft | `(text: string) => void` |  |  |
| onSend | `(text: string, reply?: ReplyTo) => void` |  |  |
| onSendVoice | `(seconds: number, reply?: ReplyTo) => void` |  |  |
| onRecord | `() => void` |  |  |
| onReact | `(id: string, emoji: string) => void` |  |  |
| onAction | `(id: string, action: MessageAction) => void` |  |  |
| onHold | `(id: string) => void` |  |  |
| onVote | `(id: string, option: string) => void` |  |  |
| onPlay | `(id: string) => void` |  |  |
| onScroll | `(fromTop: number, fromBottom: number) => void` |  |  |
| typing | `string` |  | Who is writing right now. |
| start | `'top' \| 'bottom'` |  | Where the chat opens. |
| placeholder | `string` |  |  |
| children | `ReactNode` |  | A sheet, over everything. |

## Tokens

- `theme.surface.defaultTransparent` is Mapped / Surface/Default-Transparent in Figma
- `theme.surface.chatsBg` is Mapped / Surface/Chats-BG in Figma
- `theme.surface.darkOverlayBg` is Mapped / Surface/Dark-Overlay-bg in Figma
- `theme.icon.defaultOtherMainSecondary` is Mapped / Icon/Default/other-main-Secondary in Figma

## Source

```tsx
import { useEffect, useMemo, useRef, useState, type ComponentRef, type ReactNode } from 'react'
import { Animated, Platform, Pressable, ScrollView, View, type ImageSourcePropType } from 'react-native'
import { Attachment } from './Attachment'
import { Bubble, BubbleFooter, BubbleForwarded, BubbleHint, BubbleText } from './Bubble'
import { DateTag } from './DateTag'
import { Dialog } from './Dialog'
import { Fab } from './Fab'
import { Fade } from './Fade'
import type { IconName } from './Icon'
import { Media, Sticker } from './Media'
import { Menu, type MenuItem } from './Menu'
import { MessageInput } from './MessageInput'
import type { Status } from './MessageStatus'
import { easing, ownLayer, useNativeDriver, useReducedMotion } from './motion'
import { Notice } from './Notice'
import { Poll, type PollOption } from './Poll'
import { ReactionBar } from './Reactions'
import { ReplyQuote } from './ReplyQuote'
import type { ReplyTo } from './ReplyPreview'
import { Skeleton } from './Skeleton'
import { useTheme } from './theme'
import { TopBar, type TopBarProps } from './TopBar'
import { TranslatedText } from './TranslatedText'
import { VoiceMessage } from './VoiceMessage'
import { Wallpaper } from './Wallpaper'
import { space } from './tokens'

export type Person = { name: string; role?: string; source?: ImageSourcePropType }

/** One entry of a chat. Use text for words anyone can read, and original with text when Babel translated them. */
export type ChatMessage = {
  id: string
  /** me, or the key of someone in people. */
  from?: string
  time?: string
  status?: Status
  text?: string
  original?: string
  language?: string
  /** Where the translation of this one message stands. Leave it out when it is ready. */
  phase?: 'original' | 'loading' | 'unavailable'
  /** Babel is not sure, and why. */
  unsure?: string
  reply?: { name: string; text: string; original?: string; icon?: IconName; hint?: boolean; image?: ImageSourcePropType }
  reaction?: string
  reactions?: number
  forwarded?: boolean
  hint?: { icon: IconName; text: string }
  voice?: { length: number; heard?: boolean }
  poll?: { question: string; original?: string; options: (PollOption & { original?: string })[]; selected?: string[] }
  file?: { image?: ImageSourcePropType; title: string; details: string[] }
  link?: { image?: ImageSourcePropType; title: string; description?: string; link: string; large?: boolean }
  event?: { title: string; description: string; actions: string[] }
  photos?: { sources: ImageSourcePropType[]; label: string; more?: number; video?: string; height?: number }
  sticker?: { source: ImageSourcePropType; label: string }
  notice?: { text: string; tone?: 'info' | 'warning' | 'neutral'; icon?: IconName; action?: string; closable?: boolean }
  date?: string
  /** Anything else that belongs in the flow, such as a contact card. */
  node?: ReactNode
}

export type BabelState = 'off' | 'asking' | 'loading' | 'on'
export type MessageAction = 'reply' | 'forward' | 'copy' | 'original' | 'correct' | 'meaning' | 'tone' | 'missing' | 'retry' | 'delete' | 'star'

export type ConversationProps = {
  bar: TopBarProps
  messages: ChatMessage[]
  /** Everyone in the chat. With more than one person besides me, names and faces show beside the bubbles. */
  people?: Record<string, Person>
  babel: BabelState
  /** The button above the send button, and the two answers of its question. */
  onBabel: (next: BabelState) => void
  /** The language you read. */
  language?: string
  draft?: string
  onDraft?: (text: string) => void
  onSend?: (text: string, reply?: ReplyTo) => void
  onSendVoice?: (seconds: number, reply?: ReplyTo) => void
  onRecord?: () => void
  onReact?: (id: string, emoji: string) => void
  onAction?: (id: string, action: MessageAction) => void
  onHold?: (id: string) => void
  onVote?: (id: string, option: string) => void
  onPlay?: (id: string) => void
  onScroll?: (fromTop: number, fromBottom: number) => void
  /** Who is writing right now. */
  typing?: string
  /** Where the chat opens. */
  start?: 'top' | 'bottom'
  placeholder?: string
  /** A sheet, over everything. */
  children?: ReactNode
}

/* Actions in the order of the design. Judging a translation is only offered where there is one. */
const plain: [MessageAction, string, IconName][] = [['reply', 'Reply', 'arrow-top-left-curved-outline'], ['forward', 'Forward', 'arrow-double-top-right-outline'], ['copy', 'Copy', 'copy-outline']]
const judge: [MessageAction, string, IconName][] = [['original', 'See original message', 'arrow-top-left-outline'], ['correct', 'Correct translation', 'thumb-up-outline'], ['meaning', 'The meaning is wrong', 'thumb-down-outline'], ['tone', 'The tone is wrong', 'emoji-sad-outline'], ['missing', 'Some words are missing', 'question-mark-outline']]

/** A whole chat from a list of messages: long press, reactions, answers, voice, and the Babel button. */
export function Conversation({ bar, messages, people = {}, babel, onBabel, language = 'English', draft, onDraft, onSend, onSendVoice, onRecord, onReact, onAction, onHold, onVote, onPlay, onScroll, typing, start = 'bottom', placeholder, children }: ConversationProps) {
  const theme = useTheme()
  const [held, setHeld] = useState<{ id: string; top: number; height: number }>()
  const [size, setSize] = useState({ width: 348, height: 700 })
  const [reply, setReply] = useState<ReplyTo>()
  const [originals, setOriginals] = useState<string[]>([])
  const [foot, setFoot] = useState(64)
  const root = useRef<ComponentRef<typeof View>>(null), scroll = useRef<ComponentRef<typeof ScrollView>>(null)
  const rows = useRef(new Map<string, ComponentRef<typeof View>>()).current
  const known = useRef(new Set(messages.map(message => message.id))).current
  const near = useRef(true), opened = useRef(false), seen = useRef(0)
  const on = babel === 'on' || babel === 'loading', group = Object.keys(people).filter(key => key !== 'me').length > 1

  /* The chat stands still while a message is held, and catches up when it is let go. */
  const holding = useRef(false), moved = useRef(0)
  useEffect(() => {
    const was = holding.current
    holding.current = Boolean(held)
    if (was && !held && near.current) scroll.current?.scrollToEnd({ animated: true })
  }, [held])

  /* A new message, a longer draft or an open reply keeps the end in view, unless you scrolled up to read. */
  const last = messages.at(-1)
  const count = useRef(messages.length)
  useEffect(() => {
    const added = messages.length > count.current
    count.current = messages.length
    if (added && (near.current || last?.from === 'me')) { near.current = true; if (!holding.current) setTimeout(() => scroll.current?.scrollToEnd({ animated: true }), 30) }
  }, [messages.length, last?.from])
  useEffect(() => { if (near.current && opened.current && !holding.current) scroll.current?.scrollToEnd({ animated: true }) }, [foot, typing, last?.phase])

  const measure = (id: string, again?: boolean) => {
    const row = rows.get(id)
    if (!row || !root.current) return
    /* A page may show the chat larger than it is laid out. The window then measures more than the layout, by this much. */
    root.current.measureInWindow((_, rootTop, _rw, rootHeight) => row.measureInWindow((_x, top, _w, height) => {
      const scale = rootHeight / size.height || 1
      const spot = { id, top: (top - rootTop) / scale - (again ? moved.current : 0), height: height / scale }
      /* The menu may have closed in the meantime. Then it stays closed. */
      setHeld(now => again && now?.id !== id ? now : spot)
      if (!again) onHold?.(id)
    }))
  }
  const hold = (message: ChatMessage) => measure(message.id)
  /* When the space changes under an open menu, the faces follow their message. */
  useEffect(() => {
    if (!held) return
    const timer = setTimeout(() => measure(held.id, true), 240)
    return () => clearTimeout(timer)
  }, [size.height])
  const nameOf = (message: ChatMessage) => message.from === 'me' ? 'You' : people[message.from ?? '']?.name ?? bar.title
  const act = (message: ChatMessage, action: MessageAction) => {
    setHeld(undefined)
    if (action === 'reply') setReply({ id: message.id, name: nameOf(message), text: message.voice ? `Voice message (${clock(message.voice.length)})` : (on && !message.phase ? message.text : message.original ?? message.text) ?? message.poll?.question ?? message.file?.title ?? message.photos?.label ?? message.sticker?.label ?? message.link?.title ?? message.event?.title ?? '', voice: Boolean(message.voice), image: message.photos?.sources[0] ?? message.sticker?.source ?? message.file?.image ?? message.link?.image })
    if (action === 'original') setOriginals(list => list.includes(message.id) ? list.filter(id => id !== message.id) : [...list, message.id])
    onAction?.(message.id, action)
  }
  const selected = messages.find(message => message.id === held?.id)
  const translated = selected && on && selected.original !== undefined && !selected.phase && selected.from !== 'me'
  const failed = selected?.phase === 'unavailable' && on
  const items: MenuItem[] = !selected ? [] : [
    ...plain,
    ...(failed ? [['retry', 'Try translating again', 'ai-translate-outline'] as (typeof plain)[number]] : []),
    ...(translated ? judge : [])
  ].map(([action, label, icon]) => ({ icon, label: action === 'original' && originals.includes(selected.id) ? 'See the translation' : label, onPress: () => act(selected, action) }))

  /* The chat glides a little when the menu has no room on either side of the message, and back when it closes. */
  const spot = held && place(held, items.length * 40 + 20, size.height, foot), shift = spot?.shift ?? 0
  moved.current = shift
  const glide = useRef(new Animated.Value(0)).current, reduced = useReducedMotion()
  useEffect(() => { Animated.timing(glide, { toValue: shift, duration: reduced ? 0 : 200, easing: easing.out, useNativeDriver }).start() }, [glide, shift, reduced])

  const list = useMemo(() => messages.map((message, i) => ({ message, grouped: Boolean(message.from) && i > 0 && messages[i - 1].from === message.from })), [messages])
  return (
    <View ref={root} onLayout={event => setSize(event.nativeEvent.layout)} style={{ flex: 1, overflow: 'hidden' }}>
      <Wallpaper />
      <View style={{ zIndex: 1 }}>
        <TopBar {...bar} babel={on} />
        {held && <Selecting onBack={() => setHeld(undefined)} onAction={action => selected && act(selected, action)} />}
      </View>
      <ScrollView
        ref={scroll}
        style={{ flex: 1 }}
        onLayout={() => { if (near.current && opened.current) scroll.current?.scrollToEnd({ animated: false }) }}
        scrollEnabled={!held}
        scrollEventThrottle={32}
        onScroll={({ nativeEvent: e }) => { const below = e.contentSize.height - e.layoutMeasurement.height - e.contentOffset.y; if (below < 60) near.current = true; else if (e.contentOffset.y < seen.current - 2) near.current = false; seen.current = e.contentOffset.y; onScroll?.(e.contentOffset.y, below) }}
        onContentSizeChange={() => { if (opened.current) { if (near.current && !holding.current) scroll.current?.scrollToEnd({ animated: true }); return } opened.current = true; if (start === 'bottom') scroll.current?.scrollToEnd({ animated: false }); else near.current = false }}
        contentContainerStyle={{ flexGrow: 1, paddingTop: space[600], paddingBottom: foot + 38, paddingHorizontal: space[200] }}
      >
        <Animated.View style={{ transform: [{ translateY: glide }] }}>
        {list.map(({ message, grouped }, i) => (
          <Enter key={message.id} fresh={!known.has(message.id)} onDone={() => known.add(message.id)} me={message.from === 'me'}>
            <View testID={message.id} style={{ marginTop: i ? apart(grouped) : 0 }} ref={view => { if (view) rows.set(message.id, view); else rows.delete(message.id) }}>
              <Row message={message} grouped={grouped} group={group} people={people} on={on} loading={babel === 'loading'} title={bar.title} source={bar.source} original={originals.includes(message.id)} onHold={message.from ? () => hold(message) : undefined} onVote={option => onVote?.(message.id, option)} onPlay={() => onPlay?.(message.id)} onRetry={() => onAction?.(message.id, 'retry')} onNotice={() => onAction?.(message.id, 'delete')} />
              {/* After the message, so the color lies over the bubble, the face and the reactions. */}
              {held?.id === message.id && <Highlight color={theme.surface.defaultTransparent} />}
            </View>
          </Enter>
        ))}
        {typing !== undefined && <View style={{ marginTop: list.length ? apart(typing === last?.from) : 0 }}><Bubble grouped={typing === last?.from} sender={group ? people[typing] : undefined}><View style={{ paddingTop: 10, paddingBottom: 6, paddingHorizontal: 14 }}><Typing /></View></Bubble></View>}
        </Animated.View>
      </ScrollView>
      <View style={{ position: 'absolute', right: 0, bottom: 0, left: 0, pointerEvents: 'box-none' }}>
        <Fade color={theme.surface.chatsBg} height={foot + 65} from={0.25} to={0.81} />
        <View style={{ alignItems: 'flex-end', paddingRight: 14, paddingBottom: space[200], pointerEvents: 'box-none' }}>
          <Fab tone="babel" active={babel === 'asking'} label={on ? 'Turn off translation for this chat' : 'Translate this chat'} onPress={() => onBabel(on ? 'off' : 'asking')} />
        </View>
        <View onLayout={event => setFoot(event.nativeEvent.layout.height)} style={{ paddingHorizontal: space[150], paddingBottom: space[400] }}>
          <MessageInput
            placeholder={placeholder}
            value={draft}
            onChangeText={onDraft}
            reply={reply}
            onCancelReply={() => setReply(undefined)}
            onRecord={onRecord}
            onSend={text => { onSend?.(text, reply); setReply(undefined) }}
            onSendVoice={seconds => { onSendVoice?.(seconds, reply); setReply(undefined) }}
          />
        </View>
      </View>
      {spot && selected && <Actions {...spot} width={size.width} items={items} mine={selected.reaction} onClose={() => setHeld(undefined)} onReact={emoji => { setHeld(undefined); onReact?.(selected.id, emoji) }} />}
      {babel === 'asking' && (
        <Appear style={{ position: 'absolute', zIndex: 3, top: 0, right: 0, bottom: 0, left: 0, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.surface.darkOverlayBg }}>
          <Dialog title="Turn on Translate with Babel?" cancel={{ label: 'Cancel', onPress: () => onBabel('off') }} confirm={{ label: 'Turn on', onPress: () => onBabel('loading') }}>{`All messages both text and voice notes will be automatically translated to ${language} in this chat.`}</Dialog>
        </Appear>
      )}
      {children && <View style={{ position: 'absolute', zIndex: 4, top: 0, right: 0, bottom: 0, left: 0, pointerEvents: 'box-none' }}>{children}</View>}
    </View>
  )
}

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`

/** Messages that follow each other from the same person sit close together. Everything else keeps its distance. */
const apart = (grouped: boolean) => grouped ? space[50] : space[200]

type RowProps = { message: ChatMessage; grouped: boolean; group: boolean; people: Record<string, Person>; on: boolean; loading: boolean; title: string; source?: ImageSourcePropType; original: boolean; onHold?: () => void; onVote: (option: string) => void; onPlay: () => void; onRetry: () => void; onNotice: () => void }
function Row({ message: m, grouped, group, people, on, loading: all, title, source, original, onHold, onVote, onPlay, onRetry, onNotice }: RowProps) {
  if (m.node) return <>{m.node}</>
  if (m.date) return <DateTag>{m.date}</DateTag>
  if (m.notice) return <Notice tone={m.notice.tone} icon={m.notice.icon} action={m.notice.action ? { label: m.notice.action } : undefined} onClose={m.notice.closable ? onNotice : undefined}>{m.notice.text}</Notice>
  if (!m.from) return null
  const me = m.from === 'me', time = m.time ?? ''
  const person = me ? undefined : people[m.from ?? '']
  /* Only messages of other people are translated, and only while Babel is on. */
  const foreign = !me && m.original !== undefined
  const loading = foreign && on && (all || m.phase === 'loading')
  const ready = foreign && on && !all && !m.phase
  const translation = ready ? { language: m.language ?? '', lowConfidence: Boolean(m.unsure), reason: m.unsure } : loading ? { language: m.language ?? '', loading } : undefined
  const pick = (text: string, other?: string) => foreign && !ready && other !== undefined ? other : text
  const shell = { from: me ? 'me' as const : 'friend' as const, grouped, reaction: m.reaction, reactionCount: m.reactions, onLongPress: onHold, sender: group && person ? person : undefined }
  if (m.sticker && !m.reply) return <Bubble {...shell} bare><Sticker {...m.sticker} time={time} status={m.status} /></Bubble>
  if (m.hint) return <Bubble {...shell}><BubbleHint icon={m.hint.icon} time={time} status={m.status}>{m.hint.text}</BubbleHint></Bubble>
  const footer = <BubbleFooter time={time} status={m.status} translation={translation} />
  const words = m.text === undefined && m.original === undefined ? null
    : foreign && on && m.phase !== 'original' && m.phase !== 'unavailable'
      ? <TranslatedText original={m.original!} translation={m.text ?? ''} language={m.language ?? ''} time={time} loading={loading} showOriginal={original} lowConfidence={Boolean(m.unsure)} reason={m.unsure} />
      : <><BubbleText>{pick(m.text ?? '', m.original)}</BubbleText><BubbleFooter time={time} status={m.status} translation={on && m.phase === 'unavailable' ? { language: m.language ?? '', lowConfidence: true, reason: 'Translation unavailable', onPress: onRetry } : undefined} /></>
  /* One photo or video without words has its time on the picture. */
  const alone = m.photos?.sources.length === 1 && !words
  return (
    <Bubble {...shell}>
      {m.reply && <ReplyQuote name={m.reply.name} text={!on && m.reply.original ? m.reply.original : m.reply.text} icon={m.reply.icon} hint={m.reply.hint} image={m.reply.image} />}
      {m.forwarded && <BubbleForwarded />}
      {m.voice && <VoiceMessage name={person?.name ?? (me ? 'You' : title)} source={me ? people.me?.source : person?.source ?? source} length={m.voice.length} heard={m.voice.heard} time={time} status={m.status} state={me || !on ? 'none' : m.phase === 'unavailable' ? 'failed' : loading ? 'loading' : ready ? 'ready' : 'none'} language={m.language} transcript={m.original} translation={m.text} showOriginal={original} lowConfidence={Boolean(m.unsure)} reason={m.unsure} onRetry={onRetry} onPlay={onPlay} />}
      {m.poll && (loading
        ? <><View style={{ padding: 8 }}><Skeleton lines={3} width={230} /></View>{footer}</>
        : <Poll question={pick(m.poll.question, m.poll.original)} options={m.poll.options.map(({ original: other, ...option }) => ({ ...option, label: pick(option.label, other) }))} selected={m.poll.selected} onVote={onVote} time={time} status={m.status} translation={translation} />)}
      {m.file && <Attachment {...m.file} width={236} />}
      {m.link && <Attachment {...m.link} />}
      {m.sticker && <Sticker {...m.sticker} />}
      {m.event && <Attachment icon="calendar-outline" title={m.event.title} description={m.event.description} width={248} actions={m.event.actions.map(label => ({ label }))}>{footer}</Attachment>}
      {m.photos && <Media sources={m.photos.sources} label={m.photos.label} more={m.photos.more} video={m.photos.video} height={m.photos.height} time={alone ? time : undefined} status={m.status} />}
      {!m.voice && !m.poll && !m.event && !alone && (words ?? footer)}
    </Bubble>
  )
}

type Listen = (type: string, listener: (event: any) => void, capture: boolean) => void
const barHeight = 48, edge = 12, header = 56

/** Where a long press opens. The faces always touch the message they belong to. Only the menu looks for room: under it as designed, else above it, over the top bar if it must. */
function place(held: { top: number; height: number }, menuHeight: number, height: number, foot: number) {
  /* Over the top of the message, but a short one keeps its words in view. */
  const wish = held.top + Math.max(4 - barHeight, Math.min(22, held.height - barHeight - 44))
  const bar = Math.max(header, Math.min(wish, height - foot - barHeight - 8))
  const under = (at: number) => Math.min(at + 82, Math.max(at + barHeight + 8, height - edge - menuHeight))
  const lowest = Math.max(header, height - edge - menuHeight - barHeight - 8), highest = 8 + menuHeight + 8
  if (bar <= lowest) return { bar, menu: under(bar), shift: 0 }
  if (bar >= highest) return { bar, menu: bar - 8 - menuHeight, shift: 0 }
  const down = highest - bar, up = bar - lowest
  return down < up && held.top + held.height + down <= height - foot - 8 ? { bar: highest, menu: 8, shift: down } : { bar: lowest, menu: under(lowest), shift: -up }
}

/** The bar and the menu of a long press. */
function Actions({ bar, menu, width, items, mine, onReact, onClose }: { bar: number; menu: number; width: number; items: MenuItem[]; mine?: string; onReact: (emoji: string) => void; onClose: () => void }) {
  /* In a browser, lifting the finger that opened this counts as a click, and would close it again. Only a new touch counts. */
  useEffect(() => {
    if (Platform.OS !== 'web') return
    const page = (globalThis as unknown as { document: { addEventListener: Listen; removeEventListener: Listen } }).document
    let ready = false
    const press = () => { ready = true }
    const click = (event: { detail: number; stopPropagation: () => void; preventDefault: () => void }) => { if (!ready && event.detail > 0) { event.stopPropagation(); event.preventDefault() } }
    page.addEventListener('pointerdown', press, true); page.addEventListener('click', click, true)
    return () => { page.removeEventListener('pointerdown', press, true); page.removeEventListener('click', click, true) }
  }, [])
  const left = Math.max(8, Math.min(width - 300, 58))
  return (
    <Pressable aria-label="Close" onPress={onClose} style={{ position: 'absolute', zIndex: 2, top: 48, right: 0, bottom: 0, left: 0, ...({ cursor: 'auto' } as object) }}>
      <View style={{ position: 'absolute', left, top: bar - 48, zIndex: 1 }}><ReactionBar selected={mine} onSelect={onReact} up={menu < bar} /></View>
      <Appear delay={110} rise={menu < bar ? -8 : 8} style={{ position: 'absolute', right: 12, top: menu - 48, width: 188 }}><Menu label="Message options" items={items} /></Appear>
    </Pressable>
  )
}

function Selecting({ onBack, onAction }: { onBack: () => void; onAction: (action: MessageAction) => void }) {
  return (
    <Appear style={{ position: 'absolute', top: 0, right: 0, left: 0 }}>
      <TopBar kind="selection" title="1 selected" onBack={onBack} actions={[
        { icon: 'arrow-top-left-curved-outline', label: 'Reply', onPress: () => onAction('reply') },
        { icon: 'bin-outline', label: 'Delete', onPress: () => onAction('delete') },
        { icon: 'star-outline', label: 'Star', onPress: () => onAction('star') },
        { icon: 'padlock-outline', label: 'Keep', onPress: onBack },
        { icon: 'menu-line-vertical-outline', label: 'More', onPress: onBack }
      ]} />
    </Appear>
  )
}

function Highlight({ color }: { color: string }) {
  return <Appear style={{ position: 'absolute', top: -4, bottom: -4, left: -8, right: -8, backgroundColor: color, pointerEvents: 'none' }} />
}

/** Fades in, with a small rise if you ask for one. */
function Appear({ delay = 0, rise = 0, style, children }: { delay?: number; rise?: number; style?: object; children?: ReactNode }) {
  const reduced = useReducedMotion()
  const show = useRef(new Animated.Value(0)).current
  useEffect(() => {
    const enter = Animated.timing(show, { toValue: 1, delay: reduced ? 0 : delay, duration: reduced ? 0 : 160, easing: easing.out, useNativeDriver })
    enter.start()
    return () => enter.stop()
  }, [show, delay, reduced])
  return <Animated.View style={[style, { opacity: show, transform: [{ translateY: show.interpolate({ inputRange: [0, 1], outputRange: [-rise, 0] }) }] }]}>{children}</Animated.View>
}

/** A message that just arrived grows out of its own side. The ones that were there do not move. */
function Enter({ fresh, me, onDone, children }: { fresh: boolean; me: boolean; onDone: () => void; children: ReactNode }) {
  const reduced = useReducedMotion()
  const born = useRef(fresh).current
  const show = useRef(new Animated.Value(fresh ? 0 : 1)).current
  const [moving, setMoving] = useState(fresh)
  useEffect(() => {
    onDone()
    if (born) Animated.timing(show, { toValue: 1, duration: reduced ? 0 : 260, easing: easing.out, useNativeDriver }).start(({ finished }) => { if (finished) setMoving(false) })
  }, [])
  if (!born) return <>{children}</>
  return <Animated.View style={[{ opacity: show, transform: [{ translateY: show.interpolate({ inputRange: [0, 1], outputRange: [18, 0] }) }, { translateX: show.interpolate({ inputRange: [0, 1], outputRange: [me ? 14 : -14, 0] }) }] }, moving && ownLayer]}>{children}</Animated.View>
}

function Typing() {
  const theme = useTheme()
  const reduced = useReducedMotion()
  const dots = useRef([0, 1, 2].map(() => new Animated.Value(0))).current
  useEffect(() => {
    if (reduced) return
    const loop = Animated.loop(Animated.stagger(140, dots.map(dot => Animated.sequence([
      Animated.timing(dot, { toValue: 1, duration: 260, easing: easing.inOut, useNativeDriver }),
      Animated.timing(dot, { toValue: 0, duration: 260, easing: easing.inOut, useNativeDriver })
    ]))))
    loop.start()
    return () => loop.stop()
  }, [dots, reduced])
  return (
    <View role="status" aria-label="Writing" style={[{ flexDirection: 'row', gap: space[100] }, !reduced && ownLayer]}>
      {dots.map((dot, i) => <Animated.View key={i} style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: theme.icon.defaultOtherMainSecondary, opacity: dot.interpolate({ inputRange: [0, 1], outputRange: [0.4, 1] }), transform: [{ translateY: dot.interpolate({ inputRange: [0, 1], outputRange: [0, -3] }) }] }} />)}
    </View>
  )
}
```
