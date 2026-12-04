import { useEffect, useState } from 'react'
import Logo from './Logo.jsx'
import { Arrow } from './Icons.jsx'
import './Navbar.css'

/*
 * Header: the name on the left, the menu links in the bar, and a
 * "Reserve a date" button on the right.
 */

const LINKS = [
  { label: 'About Us', href: '/overview' },
  { label: 'Our Halls', href: '/venues' },
  { label: 'Gallery', href: '/photo-gallery' },
  { label: 'Contact', href: '/get-in-touch' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false) // the links on small screens
  const [onImage, setOnImage] = useState(false) // over a full-screen photo: no glass, just the words
  const [onMint, setOnMint] = useState(false) // over a section the same green as the glass: white bar

  // full-screen photos mark themselves with data-nav-image="1"; the navbar
  // checks whether one lies under it as the page scrolls or the photos change.
  // If any words of that section sit behind the bar, it stays green glass
  // instead, so the words can still be read.
  useEffect(() => {
    let raf = 0
    const TEXT = 'h1, h2, h3, h4, p, li, blockquote, dt, dd, a, button, em'
    const shown = (t) =>
      typeof t.checkVisibility === 'function'
        ? t.checkVisibility({ opacityProperty: true, visibilityProperty: true })
        : true
    // the photo sections also move and fade their words without the page
    // scrolling (the hero's glide, the halls' details), so watch them too
    const watched = new Set()
    const regions = new MutationObserver(() => queue())
    const attach = () =>
      document.querySelectorAll('[data-nav-image]').forEach((el) => {
        if (watched.has(el)) return
        watched.add(el)
        regions.observe(el, { subtree: true, attributes: true, attributeFilter: ['style', 'class'] })
      })
    const check = () => {
      raf = 0
      attach()
      const barEl = document.querySelector('.nav__bar')
      const bar = barEl ? barEl.getBoundingClientRect() : { top: 0, bottom: 84 }
      const mid = (bar.top + bar.bottom) / 2
      const region = [...document.querySelectorAll('[data-nav-image="1"]')].find((el) => {
        const r = el.getBoundingClientRect()
        return r.top <= mid && r.bottom >= mid && r.height > 0
      })
      let over = !!region
      if (region) {
        const rr = region.getBoundingClientRect()
        for (const t of region.querySelectorAll(TEXT)) {
          const r = t.getBoundingClientRect()
          // inside the section's own bounds, overlapping the bar, and visible
          const top = Math.max(r.top, rr.top)
          const bottom = Math.min(r.bottom, rr.bottom)
          if (r.width > 0 && top < bar.bottom && bottom > bar.top && shown(t)) {
            over = false
            break
          }
        }
      }
      setOnImage(over)

      // a section in the same light glass green as the bar: the bar turns
      // white so the two don't run together (the words stay green)
      let mint = false
      if (!over) {
        const behind = document
          .elementsFromPoint(window.innerWidth / 2, mid)
          .filter((el) => !el.closest('.nav'))
        for (const el of behind) {
          const bg = getComputedStyle(el).backgroundColor
          if (bg && bg !== 'transparent' && !/rgba\(.*,\s*0\)$/.test(bg)) {
            mint = bg === 'rgb(230, 242, 235)' && el.getBoundingClientRect().width >= window.innerWidth * 0.5
            break
          }
        }
      }
      setOnMint(mint)
    }
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(check)
    }
    check()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    const watch = new MutationObserver(queue)
    watch.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['data-nav-image'] })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
      watch.disconnect()
      regions.disconnect()
    }
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''} ${open ? 'nav--open' : ''} ${onImage && !open ? 'nav--clear' : ''} ${onMint && !onImage ? 'nav--onmint' : ''}`}>
      <div className="nav__bar">
        <div className="nav__brand">
          <Logo tone="light" />
        </div>

        <nav className="nav__links" id="nav-links" aria-label="Main">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <a href="/event-inquiries" className="btn nav-cta">
            Reserve a date <Arrow width={16} height={16} />
          </a>
          <button
            type="button"
            className="nav__toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="nav-links"
            onClick={() => setOpen(!open)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>

    {/* on phones, "Reserve a date" is a tab fixed to the right edge of the screen */}
    <a href="/event-inquiries" className="side-cta">
      <span>Reserve a date</span>
      <Arrow width={14} height={14} />
    </a>
    </>
  )
}
