'use client'
import { useSyncExternalStore } from 'react'
import { Icon } from '@/native/Icon'
import type { Brand } from '@/native/tokens'

const listeners = new Set<() => void>()
const subscribe = (fn: () => void) => { listeners.add(fn); return () => { listeners.delete(fn) } }
const read = (key: 'brand' | 'mode') => () => document.documentElement.dataset[key]!
export const useBrand = () => useSyncExternalStore(subscribe, read('brand'), () => 'main') as Brand
export const useMode = () => useSyncExternalStore(subscribe, read('mode'), () => 'light') as 'light' | 'dark'
export function setTheme(key: 'brand' | 'mode', value: string) {
  document.documentElement.dataset[key] = value
  try { localStorage.setItem('babel-' + key, value) } catch { /* private window */ }
  listeners.forEach(fn => fn())
}

/** Runs before the first paint, so a saved dark theme never flashes white. */
export const themeScript = `try{var d=document.documentElement.dataset,b=localStorage.getItem('babel-brand'),m=localStorage.getItem('babel-mode');if(b==='rose'||b==='blue')d.brand=b;if(m==='dark'||(!m&&matchMedia('(prefers-color-scheme: dark)').matches))d.mode='dark'}catch(e){}`

/** The names people see. In Figma these are Main theme, Theme 2 and Theme 3. */
export const colors = [['main', 'Green'], ['rose', 'Pink'], ['blue', 'Blue']] as const
export const modes = [['light', 'Light'], ['dark', 'Dark']] as const

/** One button that says what it is. Every choice in the panel is named and drawn with its own real colors. */
export function ThemeSwitch() {
  const brand = useBrand(), mode = useMode()
  return (
    <div className="theme">
      <button type="button" className="theme-button" popoverTarget="theme-panel" aria-label={`Theme: ${colors.find(c => c[0] === brand)![1].toLowerCase()}, ${mode}`}>
        <i aria-hidden /><span>Theme</span><Icon name="chevron-down-outline" size={14} />
      </button>
      <div id="theme-panel" popover="auto" role="dialog" aria-label="Theme">
        <fieldset className="theme-colors">
          <legend>Color</legend>
          {colors.map(([value, label]) => <Choice key={value} group="site-color" label={label} on={brand === value} brand={value} mode={mode} onChoose={() => setTheme('brand', value)} />)}
        </fieldset>
        <fieldset>
          <legend>Brightness</legend>
          {modes.map(([value, label]) => <Choice key={value} group="site-brightness" label={label} on={mode === value} brand={brand} mode={value} onChoose={() => setTheme('mode', value)} />)}
        </fieldset>
        <p>Changes this site and every example in it.</p>
      </div>
    </div>
  )
}

function Choice({ group, label, on, brand, mode, onChoose }: { group: string; label: string; on: boolean; brand: string; mode: string; onChoose: () => void }) {
  return (
    <label className="theme-choice">
      <span className="theme-chat" data-brand={brand} data-mode={mode} aria-hidden><b /><b /></span>
      <span className="theme-name"><input type="radio" name={group} checked={on} onChange={onChoose} />{label}</span>
    </label>
  )
}

/** Green, Pink or Blue, for one preview or for the whole site. */
export function ColorSegments({ label, value, onChange }: { label: string; value: string; onChange: (value: Brand) => void }) {
  return (
    <div className="segments" role="group" aria-label={label}>
      {colors.map(([id, name]) => <button key={id} type="button" aria-pressed={value === id} onClick={() => onChange(id)}><i className="dot" data-brand={id} data-mode="light" aria-hidden />{name}</button>)}
    </div>
  )
}
