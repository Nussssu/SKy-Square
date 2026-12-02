import { useState } from 'react'
import Reveal from '../components/Reveal.jsx'
import { Social } from '../components/Icons.jsx'
import { contact, halls, socials } from '../data/site.js'
import { faqs, hallPages, photos } from '../data/pages.js'
import { Page, PageHero, Head, Specs, PlanBand } from './kit.jsx'
import './pages.css'

/*
 * The smaller pages: rates & fees, current offers, news & media, FAQ and a
 * not-found page. None of them states a price, an offer or news that the
 * venue has not published.
 */

/* ───────── Rates & fees ───────── */
export function Rates() {
  return (
    <Page>
      <PageHero image={photos.hallPremium} title="Rates & Fees" text="A quote shaped around your date and your guests." small />

      <section className="section">
        <div className="container">
          <Head
            title={['Hall', <em key="r">rent</em>]}
            text="Rates depend on the hall, the date and what your event needs, so we share them for your date. Send an enquiry or call us and we will come back quickly."
          />
          <div className="rt-grid">
            {halls.map((h, i) => (
              <Reveal as="article" className="rt-card" key={h.id} delay={i * 120}>
                <h3>
                  {h.name} <em>Hall</em>
                </h3>
                <Specs rows={[...h.specs.slice(0, 2), ['Hall rent', 'Contact us for rates']]} />
                <a className="link" href={hallPages[h.id].slug}>
                  See the hall
                </a>
              </Reveal>
            ))}
          </div>

          <Reveal className="rt-included">
            <h3>With every hall</h3>
            <ul>
              <li>Full air-conditioning</li>
              <li>100+ dedicated parking spaces</li>
              <li>24/7 advanced CCTV surveillance</li>
              <li>In-house catering on request</li>
            </ul>
          </Reveal>

          <div className="rt-actions">
            <a className="btn" href="/event-inquiries">
              Request a quote
            </a>
            <a className="link" href={`tel:${contact.phone}`}>
              Or call {contact.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      <PlanBand />
    </Page>
  )
}

/* ───────── Current offers ───────── */
export function Offers() {
  return (
    <Page>
      <PageHero image={photos.opening} title="Current Offers" text="Opening season at Sky Square." small />
      <section className="section">
        <div className="container of-box">
          <Head
            title={['Offers for our', <em key="o">opening season</em>]}
            text="We open on 16 December 2026. Our opening-season offers will be announced here and on our social pages; reserve your date early to be first in line."
          />
          <div className="rt-actions">
            <a className="btn" href="/event-inquiries">
              Reserve a date
            </a>
            <SocialRow />
          </div>
        </div>
      </section>
      <PlanBand />
    </Page>
  )
}

/* ───────── News & media ───────── */
export function News() {
  return (
    <Page>
      <PageHero image={photos.exteriorNight} title="News & Media" text="Announcements from Sky Square." small />
      <section className="section">
        <div className="container">
          <Reveal as="article" className="nw-feature">
            <div className="nw-feature__img">
              <img src={photos.opening} alt="Sky Square Convention Hall grand opening announcement" loading="lazy" />
            </div>
            <div className="nw-feature__body">
              <p className="nw-feature__date">16 December 2026</p>
              <h2 className="title">
                Grand <em>opening</em>
              </h2>
              <p className="lede">
                Sky Square Convention Hall opens its doors in Uttara on 16 December 2026, with two grand halls, an in-house
                catering team and a restaurant under one roof. Dates are open for enquiries now.
              </p>
              <a className="btn" href="/event-inquiries">
                Reserve a date
              </a>
            </div>
          </Reveal>

          <div className="nw-follow">
            <Head title={['More news', <em key="n">soon</em>]} text="Follow us for announcements, event highlights and press." />
            <SocialRow />
          </div>
        </div>
      </section>
      <PlanBand />
    </Page>
  )
}

/* ───────── FAQ ───────── */
export function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <Page>
      <PageHero image={photos.heroSkyline} title="FAQ" text="Quick answers before you plan." small />
      <section className="section">
        <div className="container fq-wrap">
          <Head title={['Good to', <em key="k">know</em>]} />
          <ul className="fq-list">
            {faqs.map((f, i) => (
              <li key={f.q} className={open === i ? 'is-open' : ''}>
                <button className="fq-q" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                  <span>{f.q}</span>
                  <span className="fq-plus" aria-hidden="true" />
                </button>
                <div className="fq-a">
                  <div>
                    <p>{f.a}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="rt-actions fq-more">
            <a className="btn" href="/event-inquiries">
              Ask us anything
            </a>
            <a className="link" href={`tel:${contact.phone}`}>
              Or call {contact.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
      <PlanBand />
    </Page>
  )
}

/* ───────── Not found ───────── */
export function NotFound() {
  return (
    <Page>
      <PageHero image={photos.heroCeiling} title="Page not found" text="This page has moved or no longer exists." small />
      <section className="section">
        <div className="container of-box">
          <Head title={['Let us', <>take you <em>home.</em></>]} />
          <div className="rt-actions">
            <a className="btn" href="/">
              Back to the home page
            </a>
          </div>
        </div>
      </section>
    </Page>
  )
}

function SocialRow() {
  return (
    <ul className="pg-social" aria-label="Social media">
      {socials.map((s) => (
        <li key={s.name}>
          <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name}>
            <Social name={s.icon} />
          </a>
        </li>
      ))}
    </ul>
  )
}
