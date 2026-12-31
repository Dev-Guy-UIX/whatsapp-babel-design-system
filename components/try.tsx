'use client'
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { StatusBar } from '@/components/status-bar'
import { BabelSettings, BabelWords, ChatsScreen, Conversation, Icon, sampleChats, Sheet } from '@/native'
import { art, photos } from '@/native/pictures'
import { Director, useDirector, type State } from '@/src/try/director'
import { scenarios, type Scenario } from '@/src/try/scenarios'

const picture = (s: Scenario) => (s.source as { uri: string }).uri
const query = '(min-width: 1000px)'
const useWide = () => useSyncExternalStore(fn => { const m = matchMedia(query); m.addEventListener('change', fn); return () => m.removeEventListener('change', fn) }, () => matchMedia(query).matches, () => null)

/** The page: choose a chat, then play it. On a computer beside the list, on a phone over the whole screen. */
export function Try() {
  const wide = useWide()
  const [id, setId] = useState<string>()
  const [run, setRun] = useState(0)
  const [tried, setTried] = useState<string[]>([])
  const pushed = useRef(false)
  useEffect(() => {
    const read = () => { const hash = location.hash.slice(1); setId(scenarios.some(s => s.id === hash) ? hash : undefined) }
    read(); try { setTried(JSON.parse(localStorage.getItem('babel-tried') ?? '[]')) } catch { /* private window */ }
    addEventListener('popstate', read); addEventListener('hashchange', read)
    return () => { removeEventListener('popstate', read); removeEventListener('hashchange', read) }
  }, [])
  const choose = (next: string) => {
    if (wide || id) history.replaceState(null, '', '#' + next)
    else {
      history.pushState(null, '', '#' + next); pushed.current = true
      /* On phones that allow it, even the browser gets out of the way. */
      if (matchMedia('(pointer: coarse)').matches) document.documentElement.requestFullscreen?.({ navigationUI: 'hide' }).catch(() => {})
    }
    setId(next); setRun(n => n + 1)
  }
  const close = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
    if (pushed.current) { pushed.current = false; history.back() } else history.replaceState(null, '', location.pathname)
    setId(undefined)
  }, [])
  const done = useCallback((which: string) => setTried(list => { if (list.includes(which)) return list; const next = [...list, which]; try { localStorage.setItem('babel-tried', JSON.stringify(next)) } catch { /* private window */ } return next }), [])
  const active = scenarios.find(s => s.id === id) ?? (wide ? scenarios[0] : undefined)
  const play = active && wide !== null && <Play key={`${active.id}-${run}`} scenario={active} full={!wide} onDone={done} onRestart={() => setRun(n => n + 1)} onClose={close} onNext={() => choose(scenarios[(scenarios.indexOf(active) + 1) % scenarios.length].id)} />
  return (
    <div className="try">
      <div className="try-side">
      <header className="try-head"><h1>Try Babel</h1><p>Pick a chat and step into it. You get a goal, and people who answer in their own language.</p></header>
      <ul className="try-list" aria-label="Choose a chat">
        {scenarios.map(s => (
          <li key={s.id} data-chat={s.id}>
            <button type="button" aria-current={wide && s === active ? 'true' : undefined} onClick={() => choose(s.id)}>
              <span className="try-face"><img src={picture(s)} width={48} height={48} alt="" />{tried.includes(s.id) && <i aria-label="Done"><Icon name="check-outline" size={12} color="var(--panel)" /></i>}</span>
              <span className="try-what"><strong>{s.title}</strong><span>{s.promise}</span><small>{s.languages} · {s.minutes} min</small></span>
              <span className="try-go" aria-hidden><Icon name="chevron-right-outline" size={16} color="currentColor" /></span>
            </button>
          </li>
        ))}
      </ul>
      <p className="try-note">A guided prototype. Answers and translations are written in advance. Nothing you type or say leaves this page, and the microphone is not used.</p>
      </div>
      {wide === false ? play && createPortal(<Full onClose={close} label={active!.title}>{play}</Full>, document.body) : <div className="try-stage">{play}</div>}
    </div>
  )
}

/** Covers the page on a phone, follows the keyboard, and keeps the page behind it still. */
function Full({ onClose, label, children }: { onClose: () => void; label: string; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = box.current!, others = [...document.body.children].filter(e => e !== el && e.tagName !== 'SCRIPT' && !(e as HTMLElement).inert) as HTMLElement[]
    const meta = document.querySelector<HTMLMetaElement>('meta[name=viewport]'), before = meta?.content, view = window.visualViewport
    others.forEach(e => { e.inert = true })
    document.documentElement.classList.add('playing')
    /* The text of the design is 12 pixels. iPhones would zoom in on it and never come back. */
    const apple = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
    if (meta) meta.content = `width=device-width, initial-scale=1, interactive-widget=resizes-content${apple ? ', maximum-scale=1' : ''}`
    const fit = () => { if (!view) return; el.style.height = `${view.height}px`; el.style.transform = `translateY(${view.offsetTop}px)`; el.classList.toggle('short', view.height < 520) }
    const keys = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    fit(); view?.addEventListener('resize', fit); view?.addEventListener('scroll', fit); addEventListener('keydown', keys); el.focus()
    return () => { others.forEach(e => { e.inert = false }); document.documentElement.classList.remove('playing'); if (meta && before) meta.content = before; view?.removeEventListener('resize', fit); view?.removeEventListener('scroll', fit); removeEventListener('keydown', keys) }
  }, [onClose])
  return <div ref={box} className="play-full" role="dialog" aria-modal="true" aria-label={label} tabIndex={-1}>{children}</div>
}

type PlayProps = { scenario: Scenario; full: boolean; onDone: (id: string) => void; onRestart: () => void; onClose: () => void; onNext: () => void }
function Play({ scenario: s, full, onDone, onRestart, onClose, onNext }: PlayProps) {
  /* The story starts in the effect, so a strict double mount only starts it again. */
  const make = () => new Director({ screen: s.start.screen ?? 'chat', babel: s.start.babel ?? 'off', messages: s.start.messages, settings: { receive: 'manual', showSource: true, language: s.id === 'couple' ? 'Italian' : 'English' } }, s.people, s.time)
  const [director, setDirector] = useState(make)
  useEffect(() => { const d = make(); setDirector(d); d.run(s.story); return d.stop }, [s])
  /* Pictures that arrive later in the story are there when they are needed. */
  useEffect(() => { for (const source of [...Object.values(s.people).map(p => p.source), ...Object.values(photos), ...Object.values(art)]) if (source) new Image().src = (source as { uri: string }).uri }, [s])
  const state = useDirector(director), { coach, finished } = state
  useEffect(() => { if (finished) onDone(s.id) }, [finished, onDone, s.id])
  const last = s === scenarios.at(-1)
  const help = (
    <>
      {coach.say && !finished && <button type="button" className="coach-type" onClick={() => director.write(coach.say!)}><Icon name="pencil-outline" size={16} color="currentColor" />Type it for me</button>}
      {coach.again && <button type="button" className="coach-type" onClick={() => director.act({ type: 'again' })}>{coach.again}</button>}
      {finished && <button type="button" className="coach-type" onClick={onNext}>{last ? 'Back to the first chat' : 'Next chat'}</button>}
      {finished && <button type="button" className="coach-quiet" onClick={onRestart}>Play again</button>}
    </>
  )
  return (
    <div className="run" onClickCapture={event => { const target = (event.target as HTMLElement).closest('[aria-label*="Show the original"]'); if (target) director.act({ type: 'badge', id: target.closest('[data-testid]')?.getAttribute('data-testid') ?? undefined }) }}>
      {full ? (
        <div className="coach-top">
          <div className="coach-bars" role="progressbar" aria-label="Progress" aria-valuemin={0} aria-valuemax={s.steps.length} aria-valuenow={coach.at}>{s.steps.map((step, i) => <i key={step} data-on={i < coach.at ? 'done' : i === coach.at ? 'now' : undefined} />)}</div>
          <div className="coach-line">
            <div aria-live="polite"><strong>{finished ? 'You did it' : s.steps[coach.at]}</strong><p key={coach.text}>{coach.text}</p></div>
            <button type="button" className="coach-x" aria-label="Close and go back to the list" onClick={onClose}><Icon name="cross-outline" size={18} color="currentColor" /></button>
          </div>
          <div className="coach-help">{help}</div>
        </div>
      ) : (
        <aside className="coach">
          <p className="coach-you">{s.you}</p>
          <h2>{s.title}</h2>
          <ol>
            {s.steps.map((step, i) => (
              <li key={step} data-on={i < coach.at ? 'done' : i === coach.at ? 'now' : undefined} aria-current={i === coach.at ? 'step' : undefined}>
                <i aria-hidden>{i < coach.at ? <Icon name="check-outline" size={12} color="currentColor" /> : i + 1}</i>
                <div><strong>{step}</strong>{i === coach.at && !finished && <div aria-live="polite"><p key={coach.text}>{coach.text}</p>{help}</div>}</div>
              </li>
            ))}
          </ol>
          {finished ? <div className="coach-end" aria-live="polite"><strong>You did it</strong><p>{coach.text}</p>{help}<p className="coach-more">The chat stays open. Keep writing if you like.</p></div> : <button type="button" className="coach-quiet" onClick={onRestart}>Start again</button>}
        </aside>
      )}
      <Device scenario={s} director={director} state={state} full={full} />
    </div>
  )
}

const Words = ({ value, children }: { value: Scenario['words']; children: ReactNode }) => value ? <BabelWords.Provider value={value}>{children}</BabelWords.Provider> : children

function Device({ scenario: s, director: d, state, full }: { scenario: Scenario; director: Director; state: State; full: boolean }) {
  const screen = useRef<HTMLDivElement>(null)
  const row = useMemo(() => ({ name: s.name, source: s.source, preview: '', time: s.time, unread: 2, ...s.row, ...(s.id === 'discovery' ? sampleChats.find(chat => chat.name === s.name) : null) }), [s])
  const chats = useMemo(() => [row, ...sampleChats.filter(chat => chat.name !== row.name)], [row])
  const bar = useMemo(() => ({ title: s.name, subtitle: s.subtitle, source: s.source, actions: s.actions, onBack: () => d.set({ screen: 'chats' }) }), [s, d])
  /* Some phones leave broken stripes in a chat that changed while the keyboard closed. Once things are quiet, the chat is drawn again in full. The change itself cannot be seen. */
  const { messages, typing } = state
  useEffect(() => {
    if (!full) return
    let timer: ReturnType<typeof setTimeout>, frame = 0
    const redraw = () => {
      const list = [...screen.current?.querySelectorAll<HTMLElement>('[data-view=chat] *') ?? []].find(e => getComputedStyle(e).overflowY === 'auto' && e.clientHeight > 100)?.firstElementChild as HTMLElement | undefined
      if (!list) return
      list.style.opacity = '.999'
      frame = requestAnimationFrame(() => { frame = requestAnimationFrame(() => { list.style.opacity = '' }) })
    }
    const later = () => { clearTimeout(timer); timer = setTimeout(redraw, 450) }
    later(); window.visualViewport?.addEventListener('resize', later)
    return () => { clearTimeout(timer); cancelAnimationFrame(frame); window.visualViewport?.removeEventListener('resize', later); const lists = screen.current?.querySelectorAll<HTMLElement>('[style*="0.999"]'); lists?.forEach(e => { e.style.opacity = '' }) }
  }, [full, messages, typing])
  return (
    <div className={full ? 'device full' : 'device'}>
      {!full && <StatusBar time={s.time} offline={state.messages.some(m => m.id === 'offline' && m.notice?.icon === 'wifi-off-outline')} />}
      <div className="device-in" ref={screen}>
        <Words value={s.words}>
          <div className="view" key={state.screen} data-view={state.screen}>
            {state.screen === 'chats' && <ChatsScreen chats={chats} onOpenChat={name => { if (name === row.name) { d.set({ screen: 'chat' }); d.act({ type: 'open' }) } else d.set({ coach: { ...state.coach, text: `This one is only for show. Open ${row.name} to go on.` } }) }} onSettings={() => d.set({ screen: 'settings', back: 'chats' })} />}
            {state.screen === 'settings' && <BabelSettings value={state.settings} onChange={settings => d.set({ settings })} onBack={() => { d.set({ screen: state.back ?? 'chat' }); d.act({ type: 'back' }) }} />}
            {state.screen === 'chat' && (
              <Conversation
                bar={bar} messages={state.messages} people={s.people} babel={state.babel} typing={state.typing} start={s.start.from} placeholder={s.placeholder} language={state.settings.language}
                draft={state.draft} onDraft={d.draft} onBabel={d.babel} onSend={d.send} onSendVoice={d.voice} onReact={d.react} onAction={d.action} onVote={d.vote}
                onHold={id => d.act({ type: 'hold', id })} onPlay={id => d.act({ type: 'play', id })} onScroll={(_, below) => { if (below < 90) d.act({ type: 'bottom' }) }}
              >
                {state.sheet && <Sheet {...state.sheet} key={state.sheet.key} onClose={() => { d.set({ sheet: undefined }); d.act({ type: 'dismiss' }) }} />}
              </Conversation>
            )}
          </div>
        </Words>
        <Pointer screen={screen} find={state.coach.point} onFits={() => d.act({ type: 'bottom' })} />
      </div>
    </div>
  )
}

/** A soft ring around the thing to press. When that thing is out of sight, a small button leads to it. */
function Pointer({ screen, find, onFits }: { screen: React.RefObject<HTMLDivElement | null>; find?: string; onFits: () => void }) {
  const [spot, setSpot] = useState<{ x: number; y: number; w: number; h: number } | 'up' | 'down'>()
  const fits = useRef(0)
  useEffect(() => {
    setSpot(undefined)
    const look = () => {
      const root = screen.current; if (!root || document.hidden) return
      const list = [...root.querySelectorAll<HTMLElement>('[data-view=chat] *')].find(e => e.scrollHeight > 0 && getComputedStyle(e).overflowY === 'auto' && e.clientHeight > 200)
      if (list && list.scrollHeight <= list.clientHeight + 4) { if (++fits.current === 12) onFits() } else fits.current = 0
      const target = find ? [...root.querySelectorAll<HTMLElement>(find)].at(-1) : undefined
      if (!target) return setSpot(undefined)
      const box = root.getBoundingClientRect(), r = target.getBoundingClientRect()
      const top = r.top - box.top, bottom = r.bottom - box.top
      if (list?.contains(target)) { if (bottom < 90) return setSpot('up'); if (top > box.height - 110) return setSpot('down') }
      /* Something may lie over it: a sheet, a menu, a question. Then the ring waits. */
      const over = document.elementFromPoint(r.x + Math.min(r.width / 2, 60), Math.min(Math.max(r.y + r.height / 2, box.top + 60), box.bottom - 20))
      if (!over || !(target.contains(over) || over.contains(target))) return setSpot(undefined)
      const next = { x: Math.round(r.x - box.x), y: Math.round(top), w: Math.round(r.width), h: Math.round(r.height) }
      setSpot(old => typeof old === 'object' && old.x === next.x && old.y === next.y && old.w === next.w && old.h === next.h ? old : next)
    }
    const timer = setInterval(look, 220)
    return () => clearInterval(timer)
  }, [find, screen])
  if (!spot) return null
  if (typeof spot === 'string') return <button type="button" className={`lead ${spot}`} onClick={() => { const e = [...screen.current?.querySelectorAll<HTMLElement>(find!) ?? []].at(-1); let list = e?.parentElement; while (list && getComputedStyle(list).overflowY !== 'auto') list = list.parentElement; if (e && list) { const a = e.getBoundingClientRect(), b = list.getBoundingClientRect(); list.scrollBy({ top: a.top + a.height / 2 - b.top - b.height / 2, behavior: 'smooth' }) } }}><Icon name={spot === 'up' ? 'arrow-up-outline' : 'arrow-down-outline'} size={14} color="currentColor" />{spot === 'up' ? 'Up here' : 'Down here'}</button>
  const small = spot.w < 64 && spot.h < 64, pad = small ? 5 : 2
  return <span aria-hidden className="ring" style={{ left: spot.x - pad, top: spot.y - pad, width: spot.w + pad * 2, height: spot.h + pad * 2, borderRadius: small ? 99 : 18 }} />
}
