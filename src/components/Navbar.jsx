import { useEffect, useRef, useState } from 'react'
import Logo from './Logo.jsx'
import { Arrow, ArrowUpRight, Chevron, Phone, Plus } from './Icons.jsx'
import { contact, grandOpening, nav } from '../data/site.js'
import './Navbar.css'

function daysUntil(date) {
  return Math.ceil((date.getTime() - Date.now()) / 86400000)
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(null) // desktop dropdown index
  const [menu, setMenu] = useState(false) // mobile menu
  const [acc, setAcc] = useState(0) // mobile accordion index
  const lastY = useRef(0)
  const closeTimer = useRef(0)
  const days = daysUntil(grandOpening)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 40)
      setHidden(y > 520 && y > lastY.current + 4)
      if (y < lastY.current - 4 || y < 520) setHidden(false)
      lastY.current = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && (setMenu(false), setOpen(null))
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menu])

  const enter = (i) => {
    clearTimeout(closeTimer.current)
    setOpen(i)
  }
  const leave = () => {
    closeTimer.current = setTimeout(() => setOpen(null), 140)
  }

  const solid = (scrolled || open !== null) && !menu

  return (
    <>
      <header className={`nav ${solid ? 'nav--solid' : ''} ${hidden && !menu ? 'nav--hidden' : ''}`}>
        {days > 0 && (
          <div className="nav__notice">
            <div className="container nav__notice-inner">
              <span className="nav__notice-dot" aria-hidden="true" />
              <span>
                Grand opening · <strong>16 December 2026</strong>
                <span className="nav__notice-count"> — {days} {days === 1 ? 'day' : 'days'} to go</span>
              </span>
              <a href="/event-inquiries" className="nav__notice-link">
                Reserve a date <Arrow width={14} height={14} />
              </a>
            </div>
          </div>
        )}

        <div className="container nav__bar">
          <Logo tone={solid ? 'green' : 'light'} />

          <nav className="nav__menu" aria-label="Primary">
            <ul>
              {nav.map((group, i) => (
                <li key={group.label} onMouseEnter={() => enter(i)} onMouseLeave={leave}>
                  <button
                    className={`nav__trigger ${open === i ? 'is-open' : ''}`}
                    aria-expanded={open === i}
                    onClick={() => setOpen(open === i ? null : i)}
                  >
                    {group.label}
                    <Chevron />
                  </button>
                  <div className={`nav__panel ${open === i ? 'is-open' : ''}`}>
                    <ul>
                      {group.items.map((item, j) => (
                        <li key={item.href} style={{ '--i': j }}>
                          <a href={item.href}>
                            <span className="nav__panel-label">
                              {item.label}
                              <ArrowUpRight width={14} height={14} />
                            </span>
                            <span className="nav__panel-note">{item.note}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav__actions">
            <a className="nav__phone" href={`tel:${contact.phone}`}>
              <Phone width={16} height={16} />
              <span>{contact.phoneDisplay}</span>
            </a>
            <a className="btn nav__cta" href="/event-inquiries">
              Book a visit
            </a>
            <button
              className={`nav__burger ${menu ? 'is-open' : ''}`}
              aria-label={menu ? 'Close menu' : 'Open menu'}
              aria-expanded={menu}
              onClick={() => setMenu(!menu)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div className={`drawer ${menu ? 'is-open' : ''}`} aria-hidden={!menu}>
        <div className="drawer__inner container">
          <ul className="drawer__groups">
            {nav.map((group, i) => (
              <li key={group.label} className={acc === i ? 'is-open' : ''} style={{ '--i': i }}>
                <button className="drawer__head" onClick={() => setAcc(acc === i ? -1 : i)} aria-expanded={acc === i}>
                  <span>{group.label}</span>
                  <Plus />
                </button>
                <div className="drawer__body">
                  <div>
                    {group.items.map((item) => (
                      <a key={item.href} href={item.href} onClick={() => setMenu(false)}>
                        {item.label}
                      </a>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="drawer__foot">
            <a href={`tel:${contact.phone}`}>{contact.phoneDisplay}</a>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <a className="btn btn--brass" href="/event-inquiries">
              Book a visit <Arrow />
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
