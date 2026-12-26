import Link from 'next/link'
import { Head } from '@/components/head'

export default function NotFound() {
  return <article><Head title="Lost in translation" trail="404" icon="emoji-worried-outline"><p>This page does not exist, or it moved.</p></Head><p><Link className="main-button" href="/components">See the components</Link></p></article>
}
