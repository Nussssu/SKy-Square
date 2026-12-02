import Reveal from '../components/Reveal.jsx'
import { ArrowUpRight } from '../components/Icons.jsx'
import { halls } from '../data/site.js'
import { hallPages, photos } from '../data/pages.js'
import { Page, PageHero, Head, Specs, Cards, PlanBand } from './kit.jsx'
import './pages.css'

/* Venues: the two halls side by side, then what comes with them. */
export default function Venues() {
  return (
    <Page>
      <PageHero image={photos.hallPlatinum2} title="Our Venues" text="Two grand halls, one standard of care." />

      <section className="section">
        <div className="container">
          <Head
            title={['Two grand halls,', <><em>endless</em> celebrations.</>]}
            text="Fully air-conditioned, beautifully lit and flexible enough for a wedding on Friday and a product launch on Monday."
          />
          <div className="vn-compare">
            {halls.map((h, i) => (
              <Reveal as="article" className="vn-hall" key={h.id} delay={i * 120}>
                <a href={hallPages[h.id].slug} className="vn-hall__img" aria-label={`Discover ${h.name} Hall`}>
                  <img src={h.image} alt={h.alt} loading="lazy" />
                  <span className="pg-card__go" aria-hidden="true">
                    <ArrowUpRight width={16} height={16} />
                  </span>
                </a>
                <p className="vn-hall__index">{h.index}</p>
                <h3 className="vn-hall__name">
                  {h.name} <em>{h.sub}</em>
                </h3>
                <p className="vn-hall__text">{h.text}</p>
                <Specs rows={[...h.specs, ['Hall rent', 'Contact us for rates']]} />
                <a href={hallPages[h.id].slug} className="link vn-hall__link">
                  Discover {h.name}
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section ab-soft">
        <div className="container">
          <Head title={['Comes with', <><em>every</em> hall.</>]} />
          <Cards
            cols={4}
            items={[
              { title: '100+ parking spaces', text: 'Dedicated parking, so your guests arrive without the hassle.', image: photos.parking },
              { title: '24/7 CCTV', text: 'Advanced CCTV surveillance around the clock.', image: photos.cctv },
              { title: 'In-house catering', text: 'Menus for weddings, holud nights and corporate events.', image: photos.catering, href: '/catering' },
              { title: 'Sky Square Restaurant', text: 'Fine dining for family, friends and business guests.', image: photos.restaurant, href: '/restaurant' },
            ]}
          />
        </div>
      </section>

      <PlanBand />
    </Page>
  )
}
