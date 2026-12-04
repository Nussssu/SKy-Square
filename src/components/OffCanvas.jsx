import { useEffect, useRef, useState } from 'react'
import { Arrow } from './Icons.jsx'

/**
 * Phones: an off-canvas slider — the row runs off the right edge and can be
 * swiped, with arrows above it and dots centred below. The child must be the
 * row itself (it gets the `ocs-track` class in its own markup). On larger
 * screens the arrows and dots are hidden and the row is laid out as usual.
 */
export default function OffCanvas({ count, label = 'item', children }) {
  const wrapRef = useRef(null)
  const [at, setAt] = useState(0)

  const track = () => wrapRef.current?.querySelector('.ocs-track')
  const offsets = (t) => {
    const items = [...t.children]
    return items.map((it) => it.offsetLeft - items[0].offsetLeft)
  }

  useEffect(() => {
    const t = track()
    if (!t) return undefined
    const onScroll = () => {
      const offs = offsets(t)
      const x = t.scrollLeft
      let best = 0
      offs.forEach((o, i) => {
        if (Math.abs(o - x) < Math.abs(offs[best] - x)) best = i
      })
      // at the very end of the row, the last card counts as shown
      if (x + t.clientWidth >= t.scrollWidth - 2) best = offs.length - 1
      setAt(best)
    }
    t.addEventListener('scroll', onScroll, { passive: true })
    return () => t.removeEventListener('scroll', onScroll)
  }, [])

  const go = (i) => {
    const t = track()
    if (!t) return
    const n = Math.max(0, Math.min(count - 1, i))
    t.scrollTo({ left: offsets(t)[n], behavior: 'smooth' })
    setAt(n)
  }

  return (
    <div className="ocs" ref={wrapRef}>
      <div className="sl-arrows ocs__arrows">
        <button type="button" className="sl-arrow sl-arrow--prev" aria-label={`Previous ${label}`} disabled={at === 0} onClick={() => go(at - 1)}>
          <Arrow />
        </button>
        <button type="button" className="sl-arrow" aria-label={`Next ${label}`} disabled={at === count - 1} onClick={() => go(at + 1)}>
          <Arrow />
        </button>
      </div>
      {children}
      <div className="sl-dots ocs__dots">
        {Array.from({ length: count }, (_, i) => (
          <button type="button" key={i} className={`sl-dot ${i === at ? 'is-on' : ''}`} aria-label={`Show ${label} ${i + 1}`} onClick={() => go(i)} />
        ))}
      </div>
    </div>
  )
}
