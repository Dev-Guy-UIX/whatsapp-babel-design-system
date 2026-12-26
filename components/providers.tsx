'use client'
import { useServerInsertedHTML } from 'next/navigation'
import type { ReactNode } from 'react'
import { StyleSheet } from 'react-native'
import { ThemeProvider } from '@/native/theme'
import { webTheme } from '@/src/web-theme'

export function Providers({ children }: { children: ReactNode }) {
  useServerInsertedHTML(() => {
    const sheet = (StyleSheet as unknown as { getSheet(): { id: string; textContent: string } }).getSheet()
    return <style id={sheet.id} dangerouslySetInnerHTML={{ __html: sheet.textContent }} />
  })
  return <ThemeProvider theme={webTheme}>{children}</ThemeProvider>
}
