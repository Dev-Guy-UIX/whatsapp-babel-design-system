'use client'
import { useState, type ReactNode } from 'react'
import { View } from 'react-native'
import * as B from '@/native'
import { iconData } from '@/native/icon-data'
import { people } from '@/native/people'
import { art, photos } from '@/native/pictures'

export type Value = string | number | boolean
export type Values = Record<string, Value>
export type Control = { prop: string; label?: string; value: Value; options?: Value[]; max?: number }
type Demo = { controls: Control[]; fixed?: Record<string, string>; wrap?: (jsx: string, values: Values) => string; code?: (values: Values) => string; render: (values: any, set: (prop: string, value: Value) => void) => ReactNode; stage?: 'chat' | 'app' | 'phone' }

const say = { original: 'Olá! Obrigado pelo interesse em nossos produtos. Como posso ajudar?', translation: 'Hello! Thank you for your interest in our products. How can I help?' }
const none = () => {}
const inBubble = (jsx: string, v: Values) => `<Bubble${v.from === 'me' ? ' from="me"' : ''}>\n${jsx.replace(/^/gm, '  ')}\n</Bubble>`
const who: Control = { prop: 'from', value: 'friend', options: ['friend', 'me'] }

function PollDemo({ from }: { from: B.From }) {
  const [mine, setMine] = useState<string[]>([])
  return <B.Bubble from={from}><B.Poll time="10:20" question="Lunch on Sunday?" selected={mine} onVote={id => setMine(list => list.includes(id) ? [] : [id])} options={[{ id: 'a', label: 'Ndolé', votes: 5 }, { id: 'b', label: 'Eru', votes: 3 }, { id: 'c', label: 'Poulet DG', votes: 4 }]} /></B.Bubble>
}
function RecorderDemo() {
  const [run, setRun] = useState(0)
  return <View style={{ width: '100%', maxWidth: 348 }}><B.VoiceRecorder key={run} onCancel={() => setRun(run + 1)} onSend={() => setRun(run + 1)} /></View>
}
function SheetDemo({ title, caption }: { title: string; caption: string }) {
  const [run, setRun] = useState(0)
  return <View style={{ flex: 1, overflow: 'hidden' }}><B.Wallpaper /><B.Sheet key={run} title={title} caption={caption} image={art.languages} imageSize={{ width: 200, height: 120 }} onClose={() => setTimeout(() => setRun(run + 1), 500)} points={[{ icon: 'padlock-plus-outline', text: 'Private & encrypted' }, { icon: 'phone-smart-check-outline', text: 'Turn off anytime' }, { icon: 'ai-translate-outline', text: 'Translate and transcribe Voice notes' }]} link={{ label: 'How does this work?' }} actions={[{ label: 'Enable Translation', icon: 'ai-translate-outline' }]} /></View>
}
function SettingsDemo() {
  const [value, setValue] = useState<B.BabelPreferences>({ receive: 'manual', showSource: true, language: 'English' })
  return <B.BabelSettings value={value} onChange={setValue} />
}
const tabs: B.NavItem[] = [{ id: 'chats', label: 'Chats', icon: 'chat-outline', activeIcon: 'chat-filled', badge: 8 }, { id: 'updates', label: 'Updates', icon: 'updates-outline', activeIcon: 'updates-filled' }, { id: 'communities', label: 'Communities', icon: 'user-groups-outline', activeIcon: 'user-groups-filled', badge: 'dot' }, { id: 'calls', label: 'Calls', icon: 'phone-outline', activeIcon: 'phone-filled', badge: 5 }, { id: 'you', label: 'You' }]
const iconNames = Object.keys(iconData) as B.IconName[]

export const demos: Record<string, Demo> = {
  icon: { controls: [{ prop: 'name', value: 'ai-translate-outline', options: iconNames }, { prop: 'size', value: 64, max: 96 }], render: v => <B.Icon {...v} label={v.name} /> },
  avatar: { controls: [{ prop: 'name', value: 'Amina Njoya' }, { prop: 'size', value: 45, options: [24, 32, 40, 45] }, { prop: 'babel', label: 'Show Babel', value: false }],
    code: v => `<Avatar name="${v.name}" size={${v.size}}${v.babel ? ' babel' : ''} />`, render: v => <B.Avatar name={v.name} size={v.size} babel={v.babel} /> },
  'count-badge': { controls: [{ prop: 'count', value: 14, max: 120 }, { prop: 'mentioned', value: true }], render: v => <B.CountBadge {...v} /> },
  chip: { controls: [{ prop: 'label', value: 'Unread' }, { prop: 'selected', value: true }], render: (v, set) => <B.Chip {...v} onPress={() => set('selected', !v.selected)} /> },
  toggle: { controls: [{ prop: 'value', value: true }, { prop: 'disabled', value: false }], fixed: { label: '"Translate this chat"', onValueChange: '{setValue}' }, render: (v, set) => <B.Toggle {...v} label="Translate this chat" onValueChange={x => set('value', x)} /> },
  'text-button': { controls: [{ prop: 'label', value: 'View votes' }, { prop: 'disabled', value: false }], render: v => <B.TextButton {...v} onPress={none} /> },
  fab: { controls: [{ prop: 'tone', value: 'babel', options: ['main', 'meta', 'babel'] }, { prop: 'active', value: false }], fixed: { label: '"Translate this chat"' }, render: v => <B.Fab {...v} label={v.tone === 'main' ? 'New chat' : v.tone === 'meta' ? 'Ask Meta AI' : 'Translate this chat'} onPress={none} /> },
  'message-status': { controls: [{ prop: 'status', value: 'read', options: ['sending', 'sent', 'delivered', 'read'] }, { prop: 'size', value: 32, max: 48 }], render: v => <B.MessageStatus {...v} /> },
  'language-badge': { controls: [{ prop: 'language', value: 'Portuguese', options: ['Portuguese', 'French', 'Arabic', 'Fulfulde'] }, { prop: 'showingOriginal', value: false }, { prop: 'lowConfidence', value: false }], render: (v, set) => <B.LanguageBadge {...v} onPress={() => set('showingOriginal', !v.showingOriginal)} /> },
  'sound-wave': { controls: [{ prop: 'progress', value: 40, max: 100 }, { prop: 'heard', value: false }], code: v => `<SoundWave progress={${Number(v.progress) / 100}}${v.heard ? ' heard' : ''} />`, render: v => <B.SoundWave progress={v.progress / 100} heard={v.heard} /> },
  skeleton: { controls: [{ prop: 'lines', value: 2, options: [1, 2, 3] }, who], stage: 'chat', render: v => <B.Bubble from={v.from}><View style={{ paddingTop: 4, paddingHorizontal: 10, paddingBottom: 6 }}><B.Skeleton lines={v.lines} from={v.from} /></View></B.Bubble> },
  'date-tag': { controls: [{ prop: 'children', label: 'Text', value: 'September 28, 2026' }], stage: 'chat', render: v => <B.DateTag>{v.children}</B.DateTag> },

  bubble: { controls: [who, { prop: 'text', value: 'I’d like to start with 1000 kg. Can you do CIF Lagos?' }, { prop: 'reply', value: true }, { prop: 'grouped', value: false }, { prop: 'reaction', value: '❤️', options: ['', '❤️', '👍', '😂'] }, { prop: 'failed', value: false }], stage: 'chat',
    code: v => `<Bubble${v.from === 'me' ? ' from="me"' : ''}${v.grouped ? ' grouped' : ''}${v.reaction ? ` reaction="${v.reaction}"` : ''}${v.failed ? ' onRetry={retry}' : ''}>\n${v.reply ? '  <ReplyQuote name="Marcos" text="We have batches of 500 kg and 1000 kg." />\n' : ''}  <BubbleText>${v.text}</BubbleText>\n  <BubbleFooter time="10:19"${v.from === 'me' ? ' status="read"' : ''} />\n</Bubble>`,
    render: v => <B.Bubble from={v.from} grouped={v.grouped} reaction={v.reaction || undefined} onRetry={v.failed ? none : undefined}>{v.reply && <B.ReplyQuote name="Marcos" text="We have batches of 500 kg and 1000 kg." />}<B.BubbleText>{v.text}</B.BubbleText><B.BubbleFooter time="10:19" status={v.from === 'me' ? 'read' : undefined} /></B.Bubble> },
  'reply-quote': { controls: [who, { prop: 'name', value: 'Marcos', options: ['Marcos', 'You'] }, { prop: 'text', value: 'How can I help?' }], stage: 'chat', code: v => inBubble(`<ReplyQuote name="${v.name}" text="${v.text}" />\n<BubbleText>I need 1000 kg.</BubbleText>\n<BubbleFooter time="10:19" />`, v),
    render: v => <B.Bubble from={v.from}><B.ReplyQuote name={v.name} text={v.text} /><B.BubbleText>I need 1000 kg.</B.BubbleText><B.BubbleFooter time="10:19" /></B.Bubble> },
  'translated-text': { controls: [who, { prop: 'loading', value: false }, { prop: 'lowConfidence', value: false }], fixed: { original: `"${say.original}"`, translation: `"${say.translation}"`, language: '"Portuguese"', time: '"10:14"' }, wrap: inBubble, stage: 'chat',
    render: v => <B.Bubble from={v.from}><B.TranslatedText {...say} language="Portuguese" time="10:14" loading={v.loading} lowConfidence={v.lowConfidence} /></B.Bubble> },
  'voice-message': { controls: [who, { prop: 'state', value: 'ready', options: ['none', 'loading', 'ready', 'failed'] }, { prop: 'heard', value: false }, { prop: 'lowConfidence', value: false }], fixed: { name: '"Amina"', length: '{12}', time: '"09:41"', language: '"French"', transcript: '"On se voit dimanche après l’église ?"', translation: '"Shall we meet on Sunday after church?"' }, wrap: inBubble, stage: 'chat',
    render: v => <B.Bubble from={v.from}><B.VoiceMessage name="Amina" length={12} time="09:41" language="French" transcript="On se voit dimanche après l’église ?" translation="Shall we meet on Sunday after church?" state={v.state} heard={v.heard} lowConfidence={v.lowConfidence} onRetry={none} /></B.Bubble> },
  poll: { controls: [who], stage: 'chat', code: v => inBubble(`<Poll\n  time="10:20"\n  question="Lunch on Sunday?"\n  options={[\n    { id: 'a', label: 'Ndolé', votes: 5 },\n    { id: 'b', label: 'Eru', votes: 3 },\n    { id: 'c', label: 'Poulet DG', votes: 4 }\n  ]}\n  selected={mine}\n  onVote={vote}\n/>`, v), render: v => <PollDemo from={v.from} /> },
  attachment: { controls: [who, { prop: 'kind', value: 'event', options: ['event', 'document', 'link', 'large link', 'call', 'contact'] }], stage: 'chat',
    code: v => inBubble({ event: `<Attachment\n  icon="calendar-outline"\n  title="Product demo"\n  description="Mon Jun 1, 09:00, Douala"\n  actions={[{ label: 'Respond', icon: 'chevron-down-outline' }, { label: 'Add to calendar' }]}\n>\n  <BubbleFooter time="10:20" />\n</Attachment>`, document: `<Attachment image={firstPage} title="Demo spec" details={['8 pages', '750 KB', 'PDF']} />\n<BubbleFooter time="10:20" />`, link: `<Attachment image={photo} title="Folding solar kit" description="60 W, fits in a bag" link="example.com" />\n<BubbleFooter time="10:20" />`, 'large link': `<Attachment large image={photo} title="Folding solar kit" description="60 W, fits in a bag" link="example.com" />\n<BubbleFooter time="10:20" />`, call: `<Attachment icon="phone-arrow-down-left-filled" title="Voice Call" details={['9 min']} />\n<BubbleFooter time="10:20" />`, contact: `<Attachment contact title="Marcos" actions={[{ label: 'Message' }, { label: 'Save contact' }]}>\n  <BubbleFooter time="10:20" />\n</Attachment>` }[v.kind as string]!, v),
    render: v => <B.Bubble from={v.from}>{v.kind === 'event' ? <B.Attachment icon="calendar-outline" title="Product demo" description="Mon Jun 1, 09:00, Douala" actions={[{ label: 'Respond', icon: 'chevron-down-outline' }, { label: 'Add to calendar' }]}><B.BubbleFooter time="10:20" /></B.Attachment> : v.kind === 'contact' ? <B.Attachment contact title="Marcos" actions={[{ label: 'Message' }, { label: 'Save contact' }]}><B.BubbleFooter time="10:20" /></B.Attachment> : <>{v.kind === 'document' ? <B.Attachment image={photos.demoSpec} title="Demo spec" details={['8 pages', '750 KB', 'PDF']} /> : v.kind === 'link' || v.kind === 'large link' ? <B.Attachment large={v.kind === 'large link'} image={photos.solarKit} title="Folding solar kit" description="60 W, fits in a bag" link="example.com" /> : <B.Attachment icon="phone-arrow-down-left-filled" title="Voice Call" details={['9 min']} />}<B.BubbleFooter time="10:20" /></>}</B.Bubble> },
  'reaction-bar': { controls: [{ prop: 'selected', value: '❤️', options: ['', '👍', '❤️', '😂', '😮', '😢', '🙏', '🥂'] }], fixed: { onSelect: '{react}' }, stage: 'chat', render: (v, set) => <B.ReactionBar selected={v.selected} onSelect={emoji => set('selected', emoji === v.selected ? '' : emoji)} /> },
  notice: { controls: [{ prop: 'tone', value: 'info', options: ['info', 'warning', 'neutral'] }, { prop: 'children', label: 'Text', value: 'This chat is now using secure service from Meta to translate text and voice notes.' }], fixed: { action: "{{ label: 'Learn more', onPress: open }}" }, stage: 'chat', render: v => <B.Notice tone={v.tone} action={{ label: 'Learn more', onPress: none }}>{v.children}</B.Notice> },
  dialog: { controls: [{ prop: 'title', value: 'Download failed' }, { prop: 'children', label: 'Text', value: 'Portuguese needs 45 MB. Check your connection.' }, { prop: 'cancel', label: 'Second button', value: true }], code: v => `<Dialog\n  title="${v.title}"\n  confirm={{ label: 'Try again', onPress: retry }}${v.cancel ? "\n  cancel={{ label: 'Later', onPress: close }}" : ''}\n>\n  ${v.children}\n</Dialog>`, render: v => <B.Dialog title={v.title} confirm={{ label: 'Try again' }} cancel={v.cancel ? { label: 'Later' } : undefined}>{v.children}</B.Dialog> },
  menu: { controls: [{ prop: 'icons', value: true }], code: v => `<Menu\n  label="Message options"\n  items={[\n${[['Reply', 'arrow-top-left-outline'], ['Copy', 'copy-outline'], ['See original message', 'arrow-top-left-curved-outline'], ['Correct translation', 'thumb-up-outline'], ['The meaning is wrong', 'thumb-down-outline'], ['The tone is wrong', 'emoji-worried-outline'], ['Some words are missing', 'question-mark-outline']].map(([l, i]) => `    { label: '${l}'${v.icons ? `, icon: '${i}'` : ''} }`).join(',\n')}\n  ]}\n/>`, render: v => <B.Menu label="Message options" items={([['Reply', 'arrow-top-left-outline'], ['Copy', 'copy-outline'], ['See original message', 'arrow-top-left-curved-outline'], ['Correct translation', 'thumb-up-outline'], ['The meaning is wrong', 'thumb-down-outline'], ['The tone is wrong', 'emoji-worried-outline'], ['Some words are missing', 'question-mark-outline']] as [string, B.IconName][]).map(([label, icon]) => ({ label, icon: v.icons ? icon : undefined }))} /> },
  'search-bar': { controls: [{ prop: 'value', value: '' }, { prop: 'placeholder', value: 'Ask Meta AI or Search' }], fixed: { onChangeText: '{setValue}' }, stage: 'app', render: (v, set) => <B.SearchBar {...v} onChangeText={x => set('value', x)} /> },
  'message-input': { controls: [{ prop: 'placeholder', value: 'Message' }], fixed: { onSend: '{send}', onSendVoice: '{sendVoice}' }, stage: 'chat', render: v => <B.MessageInput {...v} onSendVoice={none} /> },
  'voice-recorder': { controls: [], stage: 'chat', code: () => '<VoiceRecorder onSend={send} onCancel={close} />', render: () => <RecorderDemo /> },
  media: { controls: [who, { prop: 'kind', label: 'Kind', value: 'photos', options: ['photo', 'photos', 'video', 'sticker'] }, { prop: 'caption', label: 'Words', value: '' }, { prop: 'reply', label: 'Answers a photo', value: false }, { prop: 'grouped', value: false }], stage: 'chat',
    code: v => {
      const status = v.from === 'me' ? ' status="read"' : '', time = `time="14:07"${status}`, footer = `\n<BubbleFooter ${time} />`, quote = v.reply ? '<ReplyQuote name="Amara" text="Photo" icon="image-outline" image={photo} />\n' : ''
      const own = v.kind !== 'photos' && !v.caption
      const jsx = v.kind === 'sticker' ? `<Sticker source={sticker} label="Two people hugging"${v.reply ? ' />' + footer : ` ${time} />`}` : `<Media ${v.kind === 'photos' ? 'sources={photos} more={4}' : v.kind === 'video' ? 'sources={[frame]} video="0:10"' : 'sources={[photo]}'} label="${v.kind === 'photo' ? 'The balcony at sunset' : 'Solar panels'}"${own ? ` ${time} />` : ' />' + (v.caption ? `\n<BubbleText>${v.caption}</BubbleText>` : '') + footer}`
      return `<Bubble${v.from === 'me' ? ' from="me"' : ''}${v.grouped ? ' grouped' : ''}${v.kind === 'sticker' && !v.reply ? ' bare' : ''}>\n${(quote + jsx).replace(/^/gm, '  ')}\n</Bubble>`
    },
    render: v => {
      const status = v.from === 'me' ? 'read' as const : undefined, footer = <B.BubbleFooter time="14:07" status={status} />
      const quote = v.reply && <B.ReplyQuote name="Amara" text="Photo" icon="image-outline" image={photos.balcony} />
      if (v.kind === 'sticker') return v.reply ? <B.Bubble from={v.from} grouped={v.grouped}>{quote}<B.Sticker source={photos.hug} label="Two people hugging" />{footer}</B.Bubble> : <B.Bubble from={v.from} grouped={v.grouped} bare><B.Sticker source={photos.hug} label="Two people hugging" time="14:07" status={status} /></B.Bubble>
      const own = v.kind !== 'photos' && !v.caption
      return <B.Bubble from={v.from} grouped={v.grouped}>{quote}<B.Media sources={v.kind === 'photos' ? [photos.panel1, photos.panel2, photos.panel3, photos.panel4] : [v.kind === 'video' ? photos.solarKit : photos.balcony]} more={v.kind === 'photos' ? 4 : 0} video={v.kind === 'video' ? '0:10' : undefined} label={v.kind === 'photo' ? 'The balcony at sunset' : 'Solar panels'} time={own ? '14:07' : undefined} status={status} />{v.caption ? <B.BubbleText>{v.caption}</B.BubbleText> : null}{!own && footer}</B.Bubble>
    } },
  'contact-card': { controls: [{ prop: 'title', value: '+86 138 0013 8000' }, { prop: 'nickname', value: '~ Wei_GZ_Trading' }], fixed: { groups: "{{ count: 2, name: 'Made in CHINA For Exports' }}", onAdd: '{add}', onBlock: '{block}' }, stage: 'chat', render: v => <B.ContactCard {...v} source={people.wei} groups={{ count: 2, name: 'Made in CHINA For Exports ✈️🚢' }} /> },
  summary: { controls: [{ prop: 'state', value: 'open', options: ['closed', 'loading', 'open'] }, { prop: 'unread', value: 232, max: 999 }], fixed: { points: '{points}', onOpen: '{summarize}', onClose: '{close}' }, stage: 'chat', render: (v, set) => <B.Summary unread={v.unread} state={v.state} onOpen={() => set('state', 'open')} onClose={() => set('state', 'closed')} points={['Group is debating whether the penalty save was legal', 'Final watch party planned for Sunday, 3pm']} note="This summary may be incomplete there’s a high number of unread messages." /> },
  sheet: { controls: [{ prop: 'title', value: 'Read and reply in your own language, Marcos will see his.' }, { prop: 'caption', value: 'Marcos messages in Spanish. You speak English.' }], fixed: { image: '{globe}', points: '{points}', actions: '{actions}', onClose: '{close}' }, stage: 'phone', render: v => <SheetDemo {...v} /> },

  'top-bar': { controls: [{ prop: 'title', value: 'Marcos' }, { prop: 'subtitle', value: 'Online' }, { prop: 'kind', value: 'chat', options: ['chat', 'selection', 'tab'] }, { prop: 'babel', label: 'Show Babel', value: false }], fixed: { actions: '{actions}', onBack: '{goBack}' }, stage: 'app', render: v => <B.TopBar {...v} actions={[{ icon: 'video-outline', label: 'Video call' }, { icon: 'phone-outline', label: 'Call' }, { icon: 'menu-line-vertical-outline', label: 'More' }]} /> },
  'bottom-nav': { controls: [{ prop: 'active', value: 'chats', options: tabs.map(t => t.id) }], fixed: { items: '{tabs}', onChange: '{setActive}' }, stage: 'app', render: (v, set) => <B.BottomNav items={tabs} active={v.active} onChange={id => set('active', id)} /> },
  'chat-row': { controls: [{ prop: 'name', value: 'Marcos' }, { prop: 'preview', value: 'If you like, I can send a sample this week.' }, { prop: 'unread', value: 2, max: 120 }, { prop: 'mentioned', value: false }, { prop: 'pinned', value: false }, { prop: 'status', value: '', options: ['', 'sending', 'sent', 'delivered', 'read'] }], fixed: { time: '"10:18"' }, stage: 'app', render: v => <B.ChatRow {...v} status={v.status || undefined} time="10:18" onPress={none} /> },
  'call-row': { controls: [{ prop: 'name', value: 'Amina' }, { prop: 'direction', value: 'incoming', options: ['incoming', 'outgoing'] }, { prop: 'missed', value: true }, { prop: 'video', value: false }, { prop: 'note', value: 'Silenced by Do Not Disturb' }], fixed: { when: '"Today, 09:11"' }, stage: 'app', render: v => <B.CallRow {...v} when="Today, 09:11" /> },

  'chat-screen': { controls: [], stage: 'phone', render: () => <B.ChatScreen /> },
  conversation: { controls: [], stage: 'phone', code: () => '<Conversation\n  bar={{ title: "Marcos", onBack: goBack }}\n  messages={messages}\n  babel={babel}\n  onBabel={setBabel}\n  onSend={send}\n  onReact={react}\n/>', render: () => <B.ChatScreen /> },
  'babel-settings': { controls: [], stage: 'phone', code: () => '<BabelSettings value={settings} onChange={setSettings} onBack={goBack} />', render: () => <SettingsDemo /> },
  'chats-screen': { controls: [], stage: 'phone', render: () => <B.ChatsScreen /> }
}

const attribute = (prop: string, value: Value) => {
  if (value === false || value === '' || prop === 'children') return null
  if (value === true) return prop
  return typeof value === 'number' ? `${prop}={${value}}` : `${prop}="${value}"`
}
export function codeFor(slug: string, name: string, v: Values) {
  const demo = demos[slug]
  if (demo.code) return demo.code(v)
  const own = demo.controls.filter(c => !(demo.wrap && c.prop === 'from')).map(c => attribute(c.prop, v[c.prop])).filter(Boolean) as string[]
  if (slug === 'toggle') own[0] = 'value={value}', v.disabled || own.splice(1)
  const parts = [...Object.entries(demo.fixed ?? {}).map(([k, x]) => `${k}=${x}`), ...own]
  const line = parts.join(' '), long = line.length > 62
  const open = long ? `<${name}\n${parts.map(p => '  ' + p).join('\n')}\n` : `<${name}${line ? ' ' + line : ''}`
  const jsx = typeof v.children === 'string' ? `${open}>\n  ${v.children}\n</${name}>` : `${open}${long ? '' : ' '}/>`
  return demo.wrap ? demo.wrap(jsx, v) : jsx
}
