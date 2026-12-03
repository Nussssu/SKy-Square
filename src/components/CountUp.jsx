import { useEffect, useState } from 'react'
import { useInView, prefersReducedMotion } from '../hooks/useInView.js'

/**
 * A number that counts up from 0 to `value` once it scrolls into view,
 * fast at first and settling softly on the final figure.
 */
export default function CountUp({ value, duration = 1800, delay = 0 }) {
  const [ref, inView] = useInView({ threshold: 0.5 })
  const [shown, setShown] = useState(() => (prefersReducedMotion() ? value : 0))

  useEffect(() => {
    if (!inView || prefersReducedMotion()) {
      if (inView) setShown(value)
      return undefined
    }
    let raf = 0
    let start = 0
    const timer = setTimeout(() => {
      const tick = (now) => {
        if (!start) start = now
        const t = Math.min(1, (now - start) / duration)
        const eased = 1 - Math.pow(1 - t, 4) // ease-out
        setShown(Math.round(value * eased))
        if (t < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }, delay)
    return () => {
      clearTimeout(timer)
      cancelAnimationFrame(raf)
    }
  }, [inView, value, duration, delay])

  return (
    <span ref={ref} className="count-up" aria-label={value.toLocaleString('en-US')}>
      <span aria-hidden="true">{shown.toLocaleString('en-US')}</span>
    </span>
  )
}
