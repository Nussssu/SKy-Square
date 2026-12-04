import Reveal from '../components/Reveal.jsx'
import { contact } from '../data/site.js'
import { photos } from '../data/pages.js'
import { Page, PageHero, Head, Story, Band } from './kit.jsx'
import './pages.css'

/* Sky Square Restaurant: fine dining on site. */
export default function Restaurant() {
  return (
    <Page>
      <PageHero image={photos.restaurant} title="Sky Square Restaurant" text="Fine dining, warmly served." />

      <Story
        lead="Sky Square Restaurant"
        text="A warm, elegant setting for family, friends and business guests, with a thoughtfully prepared menu and a professional team that makes every meal feel like an occasion."
        image={photos.restaurant2}
        alt="The restaurant's dining room"
      />

      <section className="section ab-soft rs-table">
        <div className="container">
          <Head title={['A table', <><em>for you.</em></>]} />
          <div className="rs-photos">
            {[photos.restaurant, photos.interiorTables, photos.restaurant2].map((p, i) => (
              <Reveal variant="mask" key={i} delay={i * 120} className={`rs-photo rs-photo--${i}`}>
                <img src={p} alt="" loading="lazy" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Band
        image={photos.interiorTables}
        title="For reservations"
        text={`Call us on ${contact.phoneDisplay} to book your table.`}
        cta={{ href: `tel:${contact.phone}`, label: 'Call to reserve' }}
      />
    </Page>
  )
}
