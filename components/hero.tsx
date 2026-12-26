'use client'
import { useEffect, useRef, useState } from 'react'
import { ChatScreen } from '@/native/ChatScreen'

/* The first letter of six ways of writing. */
const letters = [['あ', 'Japanese'], ['A', 'Latin'], ['ع', 'Arabic'], ['अ', 'Hindi'], ['አ', 'Amharic'], ['아', 'Korean']]
export function Wordmark() {
  const [at, setAt] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let timer: ReturnType<typeof setInterval> | undefined
    const watch = new IntersectionObserver(([entry]) => { clearInterval(timer); if (entry.isIntersecting) timer = setInterval(() => { if (!document.hidden) setAt(i => (i + 1) % letters.length) }, 2200) })
    watch.observe(ref.current!)
    return () => { watch.disconnect(); clearInterval(timer) }
  }, [])
  return <span ref={ref} className="wordmark" aria-hidden><b>B</b><i><em key={at}>{letters[at][0]}</em></i><b>B</b><b>E</b><b>L</b></span>
}

export function Phone({ children }: { children?: React.ReactNode }) {
  return <div className="phone"><div className="phone-in">{children ?? <ChatScreen />}</div></div>
}
