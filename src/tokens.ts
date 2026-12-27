import data from './data/tokens.json' with { type: 'json' }
import type { Traced } from '@/components/tracer'

type Data = {
  mapped: (Traced & { group: string })[]
  brand: { name: string; value: string }[]
  alias: { name: string; main: string; rose: string; blue: string }[]
  responsive: { name: string; points: string; value: number }[]
  type: { name: string; code: string; fontSize: number; lineHeight: number; fontWeight: string; letterSpacing: number }[]
  shadow: { name: string; code: string; css: string }[]
  gradients: { name: string; code: string; stops: { at: number; color: string; token: string | null }[] }[]
}
export const tokens = data as unknown as Data
export const mapped = tokens.mapped
export const colors = mapped.filter(t => t.group !== 'effect')

/** WCAG 2 contrast between two solid colors. */
export function contrast(a: string, b: string) {
  const light = (hex: string) => { const [r, g, bl] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * r + 0.7152 * g + 0.0722 * bl }
  const [x, y] = [light(a), light(b)].sort((m, n) => n - m)
  return (x + 0.05) / (y + 0.05)
}
