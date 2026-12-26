'use client'
import { useState } from 'react'
import * as B from '@/native'

const speeds = [['quick', 120, 'A press answers at once'], ['base', 200, 'A switch or a tab moves'], ['slow', 320, 'Words change language']] as const
export function MotionDemo() {
  const [run, setRun] = useState(0), [on, setOn] = useState(true), [tab, setTab] = useState('chats'), [bar, setBar] = useState(0)
  return (
    <>
      <div className="speeds">
        <button type="button" className="main-button" onClick={() => setRun(n => n + 1)}>Play the three speeds</button>
        <ul>{speeds.map(([name, ms, text]) => <li key={name}><code>duration.{name}</code><div><i key={run} className={run ? 'go' : ''} style={{ animationDuration: `${ms}ms` }} /></div><small>{ms} ms. {text}.</small></li>)}</ul>
      </div>
      <div className="motions">
        <figure><div><B.Toggle label="Translate this chat" value={on} onValueChange={setOn} /></div><figcaption>The knob slides, its sign changes with it. Press it.</figcaption></figure>
        <figure><div key={bar}><B.ReactionBar /></div><figcaption>Faces arrive 35 ms apart. <button type="button" className="link" onClick={() => setBar(n => n + 1)}>Play again</button></figcaption></figure>
        <figure><div><B.Bubble><B.TranslatedText original="On se voit dimanche ?" translation="Shall we meet on Sunday?" language="French" time="09:41" /></B.Bubble></div><figcaption>Only the words fade. The bubble stays, so you know it is the same message.</figcaption></figure>
        <figure><div className="full"><B.BottomNav active={tab} onChange={setTab} items={[{ id: 'chats', label: 'Chats', icon: 'chat-outline', activeIcon: 'chat-filled' }, { id: 'updates', label: 'Updates', icon: 'updates-outline', activeIcon: 'updates-filled' }, { id: 'calls', label: 'Calls', icon: 'phone-outline', activeIcon: 'phone-filled' }]} /></div><figcaption>The pill grows from the middle of the tab you chose.</figcaption></figure>
      </div>
    </>
  )
}
