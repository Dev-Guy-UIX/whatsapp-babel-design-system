import type { Metadata } from 'next'
import { Head } from '@/components/head'
import { IconLibrary } from '@/components/icon-library'
import facts from '@/src/data/facts.json'

export const metadata: Metadata = { title: 'Icons', description: `${facts.icons} icons drawn by hand on a 24 grid. Search, look at the construction, copy React Native or SVG.`, alternates: { canonical: '/foundations/icons' } }
export default function Page() {
  return (
    <article>
      <Head title="Icons" trail="Foundations" icon="camera-outline"><p>{facts.iconNames} subjects, {facts.icons} drawings. No official library was published to start from, so each one was drawn again by looking closely at the app.</p></Head>
      <IconLibrary />
      <section className="split three">
        <div><h3>One frame</h3><p>24 by 24, with a little air around the drawing. Round and square shapes are sized to look equal, not to measure equal.</p></div>
        <div><h3>One weight</h3><p>Most lines are between 1.5 and 2 thick. Dense drawings take the thinner one.</p></div>
        <div><h3>One property</h3><p>In Figma every icon is a variant of the same component. Choose another name in the right panel and it swaps in place. In code, change <code>name</code>.</p></div>
      </section>
    </article>
  )
}
