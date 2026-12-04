import Reveal from '../components/Reveal.jsx'
import { halls } from '../data/site.js'
import { hallPages } from '../data/pages.js'
import { Page, PageHero, Head, Story, Specs, Cards, Band, PlanBand } from './kit.jsx'
import './pages.css'

/* One page per hall: the photo, its story, its details and photos, then the other hall. */
export default function Hall({ id }) {
  const hall = halls.find((h) => h.id === id)
  const more = hallPages[id]
  const other = halls.find((h) => h.id !== id)

  return (
    <Page>
      <PageHero image={more.hero} title={`${hall.name} Hall`} text={`${hall.index} · ${hall.sub}`} />

      <Story lead={hall.name} text={more.story} image={more.photos[1]} alt={hall.alt} />

      <section className="section hl-details">
        <div className="container pg-split">
          <div>
            <Head title={[<>The <em>details</em></>]} align="left" />
            <Specs rows={[...hall.specs, ['Hall rent', more.rent]]} />
            <ul className="hl-uses">
              {more.uses.map((u) => (
                <li key={u}>{u}</li>
              ))}
            </ul>
            <a className="btn hl-cta" href="/event-inquiries">
              Enquire about this hall
            </a>
          </div>
          <div className="hl-photos">
            {more.photos.map((p, i) => (
              <Reveal variant="mask" key={i} delay={i * 120} className={`hl-photo hl-photo--${i}`}>
                <img src={p} alt="" loading="lazy" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Band
        image={hallPages[other.id].hero}
        title={`Also at Sky Square: ${other.name} Hall`}
        text={other.text}
        cta={{ href: hallPages[other.id].slug, label: `Discover ${other.name}` }}
      />

      <section className="section">
        <div className="container">
          <Head title={['Everything else,', <><em>already</em> handled.</>]} />
          <Cards
            slider
            items={[
              { title: 'In-house catering', text: 'Wedding, holud and corporate menus.', image: hallPages.premium.photos[2], href: '/catering' },
              { title: 'Photo gallery', text: 'Moments from our halls.', image: hallPages.platinum.photos[1], href: '/photo-gallery' },
              { title: 'Rates & fees', text: 'Ask us for rates for your date.', image: hallPages.platinum.photos[2], href: '/rate-and-fees' },
            ]}
          />
        </div>
      </section>

      <PlanBand />
    </Page>
  )
}
