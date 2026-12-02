import { useEffect } from 'react'

/**
 * Smooth wheel scrolling for the whole page.
 * Each wheel step sets a target; the page eases towards it every frame, so every
 * scroll-linked effect moves together, with no jumps and no overshoot.
 * Touch, keyboard, scrollbar and anchor links keep working natively.
 * Off for touch-only devices and for people who prefer reduced motion.
 */
export function useSmoothScroll({ ease = 0.1 } = {}) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(pointer: fine)').matches) return

    let target = window.scrollY
    let current = target
    let raf = 0
    let ours = false // true while we are the ones moving the page

    const max = () => document.documentElement.scrollHeight - window.innerHeight

    const loop = () => {
      const d = target - current
      if (Math.abs(d) < 0.5) {
        current = target
        raf = 0
      } else {
        current += d * ease
        raf = requestAnimationFrame(loop)
      }
      ours = true
      window.scrollTo({ top: current, behavior: 'instant' })
    }

    const onWheel = (e) => {
      if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return // pinch-zoom / sideways scroll
      if (e.target.closest && e.target.closest('.drawer')) return // the mobile menu scrolls on its own
      e.preventDefault()
      if (document.documentElement.classList.contains('is-loading')) return // the hero loader is playing
      const unit = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? window.innerHeight : 1
      if (!raf) current = window.scrollY
      target = Math.min(max(), Math.max(0, target + e.deltaY * unit))
      if (!raf) raf = requestAnimationFrame(loop)
    }

    // any scroll we did not cause (keys, scrollbar, links) becomes the new resting point
    const onScroll = () => {
      if (ours) {
        ours = false
        return
      }
      cancelAnimationFrame(raf)
      raf = 0
      target = current = window.scrollY
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('scroll', onScroll)
    }
  }, [ease])
}
