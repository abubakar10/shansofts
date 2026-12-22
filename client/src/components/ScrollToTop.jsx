import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getLenis } from './SmoothScroll'

export default function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const lenis = getLenis()
    if (hash) {
      // Allow the destination page to render, then scroll to the anchor (services SEO hubs).
      const id = hash.replace('#', '')
      const timer = window.setTimeout(() => {
        const el = document.getElementById(id)
        if (el && lenis) lenis.scrollTo(el, { offset: -96 })
        else if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        else if (lenis) lenis.scrollTo(0, { immediate: true })
        else window.scrollTo({ top: 0, behavior: 'instant' })
      }, 80)
      return () => window.clearTimeout(timer)
    }
    // New page: jump to the top instantly (no long smooth scroll between routes).
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
    else window.scrollTo({ top: 0, behavior: 'instant' })
    return undefined
  }, [pathname, hash])

  return null
}
