import type { Metadata, Viewport } from 'next'
import { Try } from '@/components/try'

export const metadata: Metadata = { title: 'Try Babel', description: 'Eight chats you can play through. Write, record, react and see how Babel translates a conversation while it happens.', alternates: { canonical: '/try' } }
/* The keyboard of a phone makes the chat shorter instead of covering it. */
export const viewport: Viewport = { width: 'device-width', initialScale: 1, interactiveWidget: 'resizes-content' }

export default function TryPage() {
  return (
    <article className="try-page">
      <Try />
    </article>
  )
}
