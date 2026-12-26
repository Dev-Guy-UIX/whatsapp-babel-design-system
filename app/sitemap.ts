import type { MetadataRoute } from 'next'
import { site } from '@/src/data/components'
import { nav } from '@/src/nav'

export default function sitemap(): MetadataRoute.Sitemap {
  return [...nav.flatMap(g => g.links.map(l => l.href))].map(path => ({ url: site + (path === '/' ? '' : path) }))
}
