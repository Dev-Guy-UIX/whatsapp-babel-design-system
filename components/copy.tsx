'use client'
import { useRef, useState } from 'react'
import { Icon } from '@/native/Icon'

export function Copy({ text, label = 'Copy', className = 'copy' }: { text: string | (() => Promise<string>); label?: string; className?: string }) {
  const [state, setState] = useState<'idle' | 'done' | 'failed'>('idle')
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const copy = async () => {
    try { await navigator.clipboard.writeText(typeof text === 'string' ? text : await text()); setState('done') } catch { setState('failed') }
    clearTimeout(timer.current); timer.current = setTimeout(() => setState('idle'), 1800)
  }
  return (
    <button type="button" className={className} onClick={copy}>
      <Icon name={state === 'done' ? 'check-outline' : 'copy-outline'} size={16} color="currentColor" /><span aria-live="polite">{state === 'done' ? 'Copied' : state === 'failed' ? 'Could not copy' : label}</span>
    </button>
  )
}
