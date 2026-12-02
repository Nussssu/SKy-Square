import { useEffect, useRef, useState } from 'react'
import Logo from './Logo.jsx'
import { Arrow, Social } from './Icons.jsx'
import { contact, grandOpening, socials } from '../data/site.js'
import img from '../assets/images.js'
import './Navbar.css'

/*
 * Header — no bar of links: the name at the top left and a Menu button on the
 * right. The button opens a full-screen menu: the places on the right, centred,
 * and a square photo on the left that changes with the place pointed at.
 */

const PLACES = [
  { label: 'Our Halls', href: '/venues', photo: img.hallPlatinum },
  { label: 'Weddings & Holud', href: '/events/wedding', photo: img.weddingCouple },
  { label: 'Fairs & Exhibitions', href: '/events/fair-exhibitions', photo: img.expo },
  { label: 'Catering & Restaurant', href: '/catering', photo: img.catering },
  { label: 'Photo Gallery', href: '/photo-gallery', photo: img.banquetLights },
  { label: 'About Us', href: '/overview', photo: img.entrance },
  { label: 'Rates & Offers', href: '/rate-and-fees', photo: img.hallPremium },
  { label: 'Contact', href: '/get-in-touch', photo: img.exteriorNight },
]

function daysUntil(date) {
  return Math.ceil((date.getTime() - Date.now()) / 86400000)
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)
  const [active, setActive] = useState(0) // which place's photo fills the arch
  const buttonRef = useRef(null)
  const days = daysUntil(grandOpening)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : ''
    const onKey = (e) => {
      if (e.key === 'Escape' && menu) {
        setMenu(false)
        if (buttonRef.current) buttonRef.current.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menu])

  const close = () => setMenu(false)
  const tab = menu ? 0 : -1

  return (
    <>
      <header className={`nav ${scrolled && !menu ? 'nav--scrolled' : ''} ${menu ? 'nav--menu' : ''}`}>
        {days > 0 && (
          <div className="nav__notice">
            <div className="container nav__notice-inner">
              <span className="nav__notice-dot" aria-hidden="true" />
              <span>
                Grand opening · <strong>16 December 2026</strong>
                <span className="nav__notice-count"> · {days} {days === 1 ? 'day' : 'days'} to go</span>
              </span>
              <a href="/event-inquiries" className="nav__notice-link">
                Reserve a date <Arrow width={14} height={14} />
              </a>
            </div>
          </div>
        )}

        <div className="nav__bar">
          <div className="nav__brand">
            <Logo tone="light" />
          </div>
        </div>
      </header>

      {/* the Menu button, always at hand on the right */}
      <button
        ref={buttonRef}
        className={`menu-btn ${scrolled && !menu ? 'is-raised' : ''} ${days > 0 ? 'has-notice' : ''} ${
          menu ? 'is-open' : ''
        }`}
        aria-label={menu ? 'Close menu' : 'Open menu'}
        aria-expanded={menu}
        aria-controls="site-menu"
        onClick={() => setMenu(!menu)}
      >
        <span className="menu-btn__label">{menu ? 'Close' : 'Menu'}</span>
        <span className="menu-btn__icon" aria-hidden="true">
          <span />
          <span />
        </span>
      </button>

      {/* the full-screen menu */}
      <div id="site-menu" className={`drawer menu ${menu ? 'is-open' : ''}`} aria-hidden={!menu}>
        <div className="menu__inner">
          <div className="menu__side" aria-hidden="true">
            <div className="menu__arch">
              {PLACES.map((p, i) => (
                <img key={p.href} src={p.photo} alt="" className={active === i ? 'is-active' : ''} loading="lazy" />
              ))}
            </div>
          </div>

          <div className="menu__rule" aria-hidden="true" />

          <nav className="menu__main" aria-label="Menu">
            <ul className="menu__list">
              {PLACES.map((p, i) => (
                <li key={p.href} style={{ '--i': i }}>
                  <a
                    href={p.href}
                    tabIndex={tab}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={close}
                  >
                    {p.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="menu__contact" style={{ '--i': PLACES.length }}>
              <p>
                T: <a href={`tel:${contact.phone}`} tabIndex={tab}>{contact.phoneDisplay}</a>
              </p>
              <p>
                E: <a href={`mailto:${contact.email}`} tabIndex={tab}>{contact.email}</a>
              </p>
              <div className="menu__social">
                {socials.map((s) => (
                  <a key={s.name} href={s.href} target="_blank" rel="noreferrer" aria-label={s.name} tabIndex={tab}>
                    <Social name={s.icon} />
                  </a>
                ))}
              </div>
            </div>
          </nav>
        </div>
      </div>
    </>
  )
}
