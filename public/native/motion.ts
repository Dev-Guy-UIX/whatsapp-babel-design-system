import { useEffect, useState } from 'react'
import { AccessibilityInfo, Easing, Platform } from 'react-native'

/** Figma has no motion variables yet, so these live in code. */
export const duration = { quick: 120, base: 200, slow: 320 } as const
export const easing = { out: Easing.bezier(0.2, 0, 0, 1), inOut: Easing.bezier(0.4, 0, 0.2, 1) } as const

/** The native driver runs animations off the JS thread. The web has no such driver. */
export const useNativeDriver = Platform.OS !== 'web'

/** In a browser, a part that moves inside a long chat gets its own layer while it moves. Without it, every frame redraws a piece of the chat, and some phones then show broken stripes. */
export const ownLayer = (Platform.OS === 'web' ? { willChange: 'opacity, transform' } : null) as object | null

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    let mounted = true
    AccessibilityInfo.isReduceMotionEnabled().then(value => { if (mounted) setReduced(value) })
    const listener = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduced)
    return () => { mounted = false; listener?.remove() }
  }, [])
  return reduced
}
