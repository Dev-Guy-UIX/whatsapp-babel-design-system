'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Icon } from '@/native/Icon'
import { nav } from '@/src/nav'
import { ThemeSwitch } from './theme-switch'

export function Logo() {
  return <span className="logo" aria-hidden><b>B</b><i>あ</i><b>BEL</b></span>
}

export function Shell({ children }: { children: ReactNode }) {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  const search = useRef<HTMLDialogElement>(null)
  useEffect(() => { setOpen(false) }, [path])
  useEffect(() => {
    const keys = (event: KeyboardEvent) => {
      const typing = (event.target as HTMLElement).closest?.('input,textarea,select,[contenteditable]')
      if ((event.key === 'k' && (event.metaKey || event.ctrlKey)) || (event.key === '/' && !typing)) { event.preventDefault(); if (!search.current?.open) search.current?.showModal() }
      if (event.key === 'Escape') setOpen(false)
    }
    addEventListener('keydown', keys)
    return () => removeEventListener('keydown', keys)
  }, [])
  return (
    <>
      <a className="skip" href="#main">Skip to the content</a>
      <header className="bar">
        <button type="button" className="round only-small" aria-expanded={open} aria-controls="nav" aria-label={open ? 'Close the menu' : 'Open the menu'} onClick={() => setOpen(value => !value)}><Icon name={open ? 'cross-outline' : 'menu-outline'} size={22} /></button>
        <Link href="/" className="home" aria-label="WhatsApp Babel Design System, home"><Logo /><span>Design System</span></Link>
        <button type="button" className="find" onClick={() => search.current?.showModal()}><Icon name="search-outline" size={18} /><span>Search</span><kbd>/</kbd></button>
        <ThemeSwitch />
      </header>
      <nav id="nav" className={open ? 'side open' : 'side'} aria-label="Pages">
        {nav.map(group => (
          <div key={group.title}>
            <p>{group.title}</p>
            <ul>{group.links.map(link => <li key={link.href}><Link href={link.href} aria-current={path === link.href ? 'page' : undefined}>{link.label}{link.chip && <em className="new">{link.chip}</em>}</Link></li>)}</ul>
          </div>
        ))}
      </nav>
      <div className="page">
        <main id="main" tabIndex={-1}>{children}</main>
        <footer>
          {/* Google cut "Not affiliated with" from the start of this note, so none of it is quoted in search results. */}
          <div className="foot" data-nosnippet="">
            <p>An independent design study by <a href="https://ulrich-uix.dev">Ulrich UiX</a>, a product designer in Yaoundé. Not affiliated with or endorsed by WhatsApp or Meta. WhatsApp and other names and logos belong to their owners. The code is open source under the <a href="https://github.com/Dev-Guy-UIX/whatsapp-babel-design-system/blob/main/LICENSE">MIT License</a>.</p>
            <p className="foot-links"><a href="https://ulrich-uix.dev/blogs/whatsapp-babel-design-system/">How it was made</a><a href="https://ulrich-uix.dev/projects/whatsapp-babel/">Case study</a><a href="https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study">Figma file</a><a href="https://github.com/Dev-Guy-UIX/whatsapp-babel-design-system">GitHub</a><a href="/llms.txt">llms.txt</a></p>
            <p>© 2027 Ulrich UiX</p>
          </div>
        </footer>
      </div>
      <Search dialog={search} />
    </>
  )
}

const all = nav.flatMap(group => group.links.map(link => ({ ...link, group: group.title })))

function Search({ dialog }: { dialog: React.RefObject<HTMLDialogElement | null> }) {
  const router = useRouter()
  const [query, setQuery] = useState('')
  const [at, setAt] = useState(0)
  const found = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean)
    const score = (l: (typeof all)[number]) => { const label = l.label.toLowerCase(), rest = `${label} ${l.group} ${l.text ?? ''}`.toLowerCase(); return words.every(w => rest.includes(w)) ? words.some(w => label.startsWith(w)) ? 0 : words.some(w => label.includes(w)) ? 1 : 2 : 9 }
    return all.map(l => [score(l), l] as const).filter(([s]) => s < 9).sort((a, b) => a[0] - b[0]).map(([, l]) => l).slice(0, 9)
  }, [query])
  const go = (href: string) => { dialog.current?.close(); setQuery(''); setAt(0); router.push(href) }
  return (
    <dialog ref={dialog} className="search" aria-label="Search the design system" onClick={event => { if (event.target === dialog.current) dialog.current?.close() }}>
      <div>
        <label><Icon name="search-outline" size={20} />
          <input autoFocus value={query} placeholder="Bubble, color, dark mode…" aria-label="Search" role="combobox" aria-expanded aria-controls="found" aria-activedescendant={found[at] ? `found-${at}` : undefined}
            onChange={event => { setQuery(event.target.value); setAt(0) }}
            onKeyDown={event => {
              if (event.key === 'ArrowDown') { event.preventDefault(); setAt(i => Math.min(found.length - 1, i + 1)) }
              if (event.key === 'ArrowUp') { event.preventDefault(); setAt(i => Math.max(0, i - 1)) }
              if (event.key === 'Enter' && found[at]) go(found[at].href)
            }} />
          <button type="button" onClick={() => dialog.current?.close()}>Esc</button>
        </label>
        <ul id="found" role="listbox" aria-label="Results">
          {found.map((link, i) => <li key={link.href} id={`found-${i}`} role="option" aria-selected={i === at} onMouseMove={() => setAt(i)} onClick={() => go(link.href)}><span>{link.label}</span><small>{link.group}</small></li>)}
        </ul>
        {!found.length && <p>Nothing has that name. Try a simpler word, such as voice or color.</p>}
      </div>
    </dialog>
  )
}
