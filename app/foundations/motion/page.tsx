import type { Metadata } from 'next'
import { Head } from '@/components/head'
import { Code } from '@/components/code'
import { MotionDemo } from '@/components/motion-demo'

export const metadata: Metadata = { title: 'Motion', description: 'Three speeds, one curve, and a way out for people who prefer stillness.', alternates: { canonical: '/foundations/motion' } }
export default function Page() {
  return (
    <article>
      <Head title="Motion" trail="Foundations" icon="arrow-top-right-circle-outline"><p>Movement answers a question: did it work, where did it go, is this still the same message? If it answers nothing, it is left out.</p></Head>
      <section><h2>See it</h2><MotionDemo /></section>
      <section><h2>Stillness</h2><p>When someone turns off animations in Android, every component here stops moving and still says the same thing.</p><Code title="Any component">{`const reduced = useReducedMotion()

Animated.timing(slide, {
  toValue: on ? 1 : 0,
  duration: reduced ? 0 : duration.base,
  easing: easing.out,
  useNativeDriver
}).start()`}</Code><p>Figma has no motion variables in this file yet. These values live in <a href="/native/motion.ts">motion.ts</a> until it does.</p></section>
    </article>
  )
}
