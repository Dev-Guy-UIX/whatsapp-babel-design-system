import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { Providers } from '@/components/providers'
import { Shell } from '@/components/shell'
import { themeScript } from '@/components/theme-switch'
import { site } from '@/src/data/components'
import './theme.css'
import './globals.css'

const description = 'React Native components, tokens and 164 icons for a chat app where everyone writes in their own language. Play with each part, then take the code or the Figma design.'
export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: { default: 'WhatsApp Babel Design System', template: '%s | WhatsApp Babel Design System' },
  description,
  openGraph: { type: 'website', siteName: 'WhatsApp Babel Design System', title: 'WhatsApp Babel Design System', description, images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'B, the Japanese letter a, B, E, L: WhatsApp Babel Design System' }] },
  twitter: { card: 'summary_large_image' }
}
export const viewport: Viewport = { width: 'device-width', initialScale: 1 }

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-brand="main" data-mode="light" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/roboto-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body><Providers><Shell>{children}</Shell></Providers></body>
    </html>
  )
}
