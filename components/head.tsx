import type { ReactNode } from 'react'
import { Icon, type IconName } from '@/components/icon'

/** The header of every page. It is the one from the sheets in the Figma file. */
export function Head({ title, children, icon, trail }: { title: string; children: ReactNode; icon: IconName; trail: string }) {
  return (
    <header className="head">
      <div className="ghost"><Icon name={icon} size={220} color="currentColor" cutout="var(--surface-mainSecondaryCommunityIcon)" /></div>
      <p>{trail}</p>
      <h1>{title}</h1>
      <div className="lede">{children}</div>
    </header>
  )
}
