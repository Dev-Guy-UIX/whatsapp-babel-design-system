import { useSyncExternalStore } from 'react'
import type { BabelPreferences, BabelState, ChatMessage, MessageAction, Person, ReplyTo, SheetProps } from '@/native'

/** What the person using the prototype did. */
export type Act = { type: string; id?: string; text?: string; value?: string }
export type Coach = { at: number; text: string; say?: string; point?: string; again?: string }
export type State = {
  screen: 'chats' | 'chat' | 'settings'
  /** Where the settings lead back to. */
  back?: 'chats' | 'chat'
  babel: BabelState
  messages: ChatMessage[]
  typing?: string
  draft: string
  sheet?: Omit<SheetProps, 'onClose' | 'image'> & { image?: SheetProps['image']; key: string }
  coach: Coach
  finished: boolean
  settings: BabelPreferences
}
type Incoming = Omit<ChatMessage, 'id' | 'from'> & { id?: string }
type Rule = [RegExp, string, Incoming]
class Stopped extends Error {}

/** Runs one scenario as a story: say something, wait for the person, react. A new run stops the old one. */
export class Director {
  state: State
  private listeners = new Set<() => void>()
  private acts: Act[] = []
  private waiting?: { test: (act: Act) => boolean; done: (act: Act) => void }
  private stopped = false
  private n = 0
  private typed?: ReturnType<typeof setInterval>
  private clock = 0
  private pad = 2
  constructor(start: Partial<State>, public people: Record<string, Person>, time: string) {
    const [h, m] = time.split(':').map(Number); this.clock = h * 60 + m; this.pad = time.indexOf(':')
    this.state = { screen: 'chat', babel: 'off', messages: [], draft: '', finished: false, coach: { at: 0, text: '' }, settings: { receive: 'manual', showSource: true, language: 'English' }, ...start }
  }
  subscribe = (fn: () => void) => { this.listeners.add(fn); return () => { this.listeners.delete(fn) } }
  read = () => this.state
  set = (part: Partial<State>) => { if (this.stopped) return; this.state = { ...this.state, ...part }; this.listeners.forEach(fn => fn()) }
  stop = () => { this.stopped = true; clearInterval(this.typed); this.waiting = undefined }
  run = (story: (t: Director) => Promise<void>) => { story(this).catch(error => { if (!(error instanceof Stopped)) throw error }) }

  /* ---------- for the story ---------- */
  wait = (ms: number) => new Promise<void>((done, fail) => setTimeout(() => this.stopped ? fail(new Stopped()) : done(), ms))
  /** Show the next instruction. Whatever was done before it does not count. */
  step = (at: number, text: string, more: Omit<Coach, 'at' | 'text'> = {}) => { this.acts = []; this.set({ coach: { at, text, ...more } }) }
  /** Wait until the person does one of these. Use type:id to be exact. */
  until = (...names: string[]) => {
    const test = (act: Act) => names.some(name => name === act.type || name === `${act.type}:${act.id ?? act.value}`)
    const found = this.acts.findIndex(test)
    if (found >= 0) return Promise.resolve(this.acts.splice(found, 1)[0])
    return new Promise<Act>(done => { this.waiting = { test, done } })
  }
  time = () => { const now = `${String(Math.floor(this.clock / 60) % 24).padStart(this.pad, '0')}:${String(this.clock % 60).padStart(2, '0')}`; return now }
  add = (message: Omit<ChatMessage, 'id'> & { id?: string }) => { const id = message.id ?? `new-${this.n++}`; this.set({ messages: [...this.state.messages, { ...message, id }] }); return id }
  change = (id: string, part: Partial<ChatMessage>) => this.set({ messages: this.state.messages.map(m => m.id === id ? { ...m, ...part } : m) })
  /** Someone writes. With Babel on, their own words arrive first and the translation follows. */
  incoming = async (from: string, message: Incoming, { typing = 1300, keep }: { typing?: number; keep?: ChatMessage['phase'] } = {}) => {
    this.set({ messages: this.state.messages.map(m => m.from === 'me' && m.status && m.status !== 'read' ? { ...m, status: 'read' } : m) })
    await this.wait(350)
    this.set({ typing: from }); await this.wait(typing); this.set({ typing: undefined })
    this.clock++
    const foreign = message.original !== undefined && this.state.babel === 'on'
    const id = this.add({ time: this.time(), ...message, from, phase: foreign ? 'original' : undefined })
    if (foreign && !message.voice) await this.wait(900)
    if (foreign) await this.translate(id, keep)
    return id
  }
  translate = async (id: string, end?: ChatMessage['phase']) => { this.change(id, { phase: 'loading' }); await this.wait(1300); this.change(id, { phase: end }) }
  /** Answers by looking for words. Good enough to feel natural, and honest about being a script. */
  answer = async (text: string, rules: Rule[], otherwise: [string, Incoming]) => { const rule = rules.find(([words]) => words.test(text)); const [from, message] = rule ? [rule[1], rule[2]] : otherwise; return this.incoming(from, message) }
  sheet = async (sheet: State['sheet']) => { this.set({ sheet }) }
  finish = async (at: number, text: string, rules: Rule[], otherwise: [string, Incoming][]) => {
    this.step(at, text); this.set({ finished: true })
    for (let i = 0; ; i++) { const act = await this.until('send', 'voice'); if (i < 6) await this.answer(act.text ?? '', rules, otherwise[i % otherwise.length]) }
  }

  /* ---------- for the screen ---------- */
  act = (act: Act) => {
    if (this.stopped) return
    if (this.waiting?.test(act)) { const { done } = this.waiting; this.waiting = undefined; done(act) }
    else this.acts.push(act)
  }
  private quote = (reply?: ReplyTo) => reply && { name: reply.name, text: reply.text, icon: reply.voice ? 'microphone-outline' as const : undefined, image: reply.image }
  private sent = (id: string) => { [['sent', 350], ['delivered', 800]].forEach(([status, ms]) => setTimeout(() => { const m = this.state.messages.find(m => m.id === id); if (m && m.status !== 'read') this.change(id, { status: status as 'sent' }) }, ms as number)) }
  /* What was suggested is done, so the button for it goes. */
  private answered = () => { clearInterval(this.typed); this.set({ draft: '', coach: { ...this.state.coach, say: undefined, point: undefined } }) }
  send = (text: string, reply?: ReplyTo) => { this.answered(); this.sent(this.add({ from: 'me', text, time: this.time(), status: 'sending', reply: this.quote(reply) })); this.act({ type: 'send', text, id: reply?.id }) }
  voice = (seconds: number, reply?: ReplyTo) => { this.answered(); this.sent(this.add({ from: 'me', voice: { length: seconds }, time: this.time(), status: 'sending', reply: this.quote(reply) })); this.act({ type: 'voice', id: reply?.id }) }
  react = (id: string, emoji: string) => {
    const m = this.state.messages.find(m => m.id === id), others = (m?.reactions ?? 1) > 1
    this.change(id, m?.reaction === emoji && !others ? { reaction: undefined } : others ? { reaction: m?.reaction?.includes(emoji) ? m.reaction : (m?.reaction ?? '') + emoji, reactions: (m?.reactions ?? 1) + 1 } : { reaction: emoji })
    this.act({ type: 'react', id, value: emoji })
  }
  vote = (id: string, option: string) => { const m = this.state.messages.find(m => m.id === id); if (m?.poll) this.change(id, { poll: { ...m.poll, selected: m.poll.selected?.includes(option) ? [] : [option] } }); this.act({ type: 'vote', id }) }
  babel = (next: BabelState) => {
    const from = this.state.babel
    this.set({ babel: next })
    if (next === 'asking') this.act({ type: 'ask' })
    if (next === 'loading') setTimeout(() => { if (this.state.babel === 'loading') { this.set({ babel: 'on' }); this.act({ type: 'on' }) } }, 1700)
    if (next === 'off' && from === 'asking') this.act({ type: 'cancel' })
    if (next === 'off' && from !== 'asking') { this.add({ notice: { text: 'Translation is now off for this chat. Messages show in their original language.', action: 'Learn more' } }); this.act({ type: 'off' }) }
  }
  action = (id: string, action: MessageAction) => {
    const m = this.state.messages.find(m => m.id === id); if (!m) return
    if (action === 'copy') navigator.clipboard?.writeText((this.state.babel === 'on' ? m.text : m.original ?? m.text) ?? '').catch(() => {})
    if (action === 'delete') { if (m.notice) this.set({ messages: this.state.messages.filter(x => x.id !== id) }); else this.change(id, { hint: { icon: 'delete-outline', text: 'This message was deleted.' }, reaction: undefined }) }
    if (action === 'retry') this.act({ type: 'retry', id })
    else if (['correct', 'meaning', 'tone', 'missing'].includes(action)) { this.add({ notice: { tone: 'neutral', text: action === 'correct' ? 'Thank you. This helps the next translation.' : 'Thank you. The words you marked will be checked. The original is always one press away.' } }); this.act({ type: 'judge', id, value: action }) }
    else this.act({ type: action, id })
  }
  /** Writes the suggestion into the field, letter by letter, so you see it grow. */
  write = (text: string) => {
    clearInterval(this.typed); let i = 0; const pace = Math.max(1, Math.ceil(text.length / 60))
    this.typed = setInterval(() => { i += pace; this.set({ draft: text.slice(0, i) }); if (i >= text.length) clearInterval(this.typed) }, 26)
  }
  draft = (draft: string) => { clearInterval(this.typed); this.set({ draft }) }
}
export const useDirector = (director: Director) => useSyncExternalStore(director.subscribe, director.read, director.read)
