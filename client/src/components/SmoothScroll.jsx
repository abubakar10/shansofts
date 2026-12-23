import { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

// Shared instance so ScrollToTop (route changes, #anchors) can drive the same scroller.
let lenisInstance = null
export const getLenis = () => lenisInstance

/**
 * Lenis smooth scrolling (wheel/trackpad). Touch devices keep native scrolling,
 * and users who prefer reduced motion get the browser default. Runs only in the
 * browser (useEffect), so prerendered HTML is unaffected.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // expo-out
      smoothWheel: true,
      anchors: { offset: -96 }, // keep in-page anchor targets clear of the sticky header
      autoRaf: true,
    })
    lenisInstance = lenis
    document.documentElement.classList.add('has-lenis')

    return () => {
      lenis.destroy()
      lenisInstance = null
      document.documentElement.classList.remove('has-lenis')
    }
  }, [])

  return null
}
