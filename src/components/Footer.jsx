import Logo from './Logo.jsx'
import { Social } from './Icons.jsx'
import { useInView } from '../hooks/useInView.js'
import { contact, nav, socials } from '../data/site.js'
import './Footer.css'

export default function Footer() {
  const [wordRef, wordIn] = useInView({ threshold: 0.3 })
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo tone="light" />
            <p className="footer__tagline">Where elegance meets excellence.</p>
            <ul className="footer__social" aria-label="Social media">
              {socials.map((s) => (
                <li key={s.name}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name}>
                    <Social name={s.icon} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__cols">
            {nav.map((group) => (
              <div className="footer__col" key={group.label}>
                <h4>{group.label}</h4>
                <ul>
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <a href={item.href}>{item.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="footer__contact">
          <address>
            {contact.addressLines.join(', ')}
          </address>
          <div>
            <a href={`tel:${contact.phone}`}>{contact.phoneDisplay}</a>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
        </div>
      </div>

      <div className={`footer__word ${wordIn ? 'is-in' : ''}`} ref={wordRef} aria-hidden="true">
        {'SKY SQUARE'.split('').map((ch, i) => (
          <span key={i} style={{ '--i': i }}>
            {ch === ' ' ? ' ' : ch}
          </span>
        ))}
      </div>

      <div className="container footer__bottom">
        <p>© {year} Sky Square Convention Hall. All rights reserved.</p>
        <a href="#top" className="footer__top-link">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
