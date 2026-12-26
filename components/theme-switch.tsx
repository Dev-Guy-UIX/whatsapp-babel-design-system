'use client'
import { useSyncExternalStore } from 'react'
import { Icon } from '@/native/Icon'

const listeners = new Set<() => void>()
const subscribe = (fn: () => void) => { listeners.add(fn); return () => { listeners.delete(fn) } }
const read = (key: 'brand' | 'mode') => () => document.documentElement.dataset[key]!
export const useBrand = () => useSyncExternalStore(subscribe, read('brand'), () => 'main') as 'main' | 'rose'
export const useMode = () => useSyncExternalStore(subscribe, read('mode'), () => 'light') as 'light' | 'dark'
export function setTheme(key: 'brand' | 'mode', value: string) {
  document.documentElement.dataset[key] = value
  try { localStorage.setItem('babel-' + key, value) } catch { /* private window */ }
  listeners.forEach(fn => fn())
}

/** Runs before the first paint, so a saved dark theme never flashes white. */
export const themeScript = `try{var d=document.documentElement.dataset,b=localStorage.getItem('babel-brand'),m=localStorage.getItem('babel-mode');if(b==='rose')d.brand=b;if(m==='dark'||(!m&&matchMedia('(prefers-color-scheme: dark)').matches))d.mode='dark'}catch(e){}`

export function ThemeSwitch() {
  const brand = useBrand(), mode = useMode()
  return (
    <div className="switches">
      <button type="button" className="round" onClick={() => setTheme('brand', brand === 'main' ? 'rose' : 'main')} aria-label={`Color theme: ${brand === 'main' ? 'green' : 'pink'}. Change it`} title="Change the Alias theme">
        <span className="swap"><i /><i /></span>
      </button>
      <button type="button" className="round" onClick={() => setTheme('mode', mode === 'light' ? 'dark' : 'light')} aria-label={mode === 'light' ? 'Use dark mode' : 'Use light mode'} title="Change the Mapped mode">
        <Icon name="theme-star-outline" size={20} />
      </button>
    </div>
  )
}
