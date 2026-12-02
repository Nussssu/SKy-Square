import Logo from './Logo.jsx'
import { Social } from './Icons.jsx'
import { contact, nav, socials } from '../data/site.js'
import './Footer.css'

export default function Footer() {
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
                {/* Contact shows only the address, phone and email, not page links */}
                {group.label !== 'Contact' && (
                  <ul>
                    {group.items.map((item) => (
                      <li key={item.href}>
                        <a href={item.href}>{item.label}</a>
                      </li>
                    ))}
                  </ul>
                )}
                {group.label === 'Contact' && (
                  <div className="footer__reach">
                    <address>
                      {contact.addressLines.map((l) => (
                        <span key={l}>{l}</span>
                      ))}
                    </address>
                    <a href={`tel:${contact.phone}`}>{contact.phoneDisplay}</a>
                    <a href={`mailto:${contact.email}`}>{contact.email}</a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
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
