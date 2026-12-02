import Reveal from '../components/Reveal.jsx'
import { contact, facts, principles } from '../data/site.js'
import { about, photos } from '../data/pages.js'
import { Page, PageHero, Head, Story, ContactList, PlanBand } from './kit.jsx'
import './pages.css'

/*
 * About Sky Square — one page for everything: who we are, our mandate, vision,
 * mission and values, the team, joining us, and where to find us.
 * The old About links (/mission-and-values, /our-team, /join-us) open this page
 * at the right part.
 */

const ANCHORS = { '/mission-and-values': 'mission', '/our-team': 'team', '/join-us': 'careers' }

export default function About() {
  const anchor = ANCHORS[window.location.pathname.replace(/\/+$/, '')]

  return (
    <Page anchor={anchor}>
      <PageHero image={photos.exteriorNight} title="About Sky Square" text="Where every occasion becomes memorable." />

      {/* overview */}
      <Story lead="Welcome to Sky Square" text={about.overview[0]} image={photos.interiorTables} alt="Banquet tables set beneath warm lights">
        <p>{about.overview[1]}</p>
      </Story>

      {/* the house in numbers */}
      <section className="ab-facts">
        <div className="container ab-facts__grid">
          {facts.map((f, i) => (
            <Reveal className="ab-fact" key={f.label} delay={i * 100}>
              <strong>
                {f.value.toLocaleString('en-US')}
                {f.suffix}
                {f.unit && <small> {f.unit}</small>}
              </strong>
              <span>{f.label}</span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* mandate, vision, mission and values */}
      <section className="section pg-tint" id="mission">
        <div className="container">
          <Reveal as="p" className="ab-mandate">
            {about.mandate}
          </Reveal>
          <div className="ab-mvv">
            <Reveal className="ab-mvv__item">
              <h3>Our vision</h3>
              <p>{about.vision}</p>
            </Reveal>
            <Reveal className="ab-mvv__item" delay={100}>
              <h3>Our mission</h3>
              {about.mission.map((m) => (
                <p key={m}>{m}</p>
              ))}
            </Reveal>
            <Reveal className="ab-mvv__item" delay={200}>
              <h3>Our values</h3>
              <p>{about.values}</p>
            </Reveal>
          </div>

          <ol className="ab-values">
            {principles.map((p, i) => (
              <Reveal as="li" key={p.k} delay={i * 90}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                <h4>{p.k}</h4>
                <p>{p.v}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* the team */}
      <section className="section" id="team">
        <div className="container">
          <Head title={['The people behind', <>every <em>event.</em></>]} text="A team of hospitality professionals who look after every guest as one of their own." />
          <div className="ab-team">
            {about.team.map((m, i) => (
              <Reveal className="ab-person" key={m.name} delay={(i % 4) * 90}>
                <div className="ab-person__photo">
                  <img src={m.photo} alt={m.name} loading="lazy" />
                </div>
                <h3>{m.name}</h3>
                <p>{m.role}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* joining us */}
      <section className="ab-careers" id="careers">
        <div className="container ab-careers__inner">
          <div>
            <Reveal as="h2" className="title">
              Join <em>our team</em>
            </Reveal>
            <Reveal as="p" className="lede" delay={120}>
              We are always glad to hear from warm, professional people who love hospitality, from the kitchen to the
              hall floor. Send us your CV and tell us how you would like to help.
            </Reveal>
          </div>
          <Reveal delay={200}>
            <a className="btn" href={`mailto:${contact.email}?subject=${encodeURIComponent('Career at Sky Square')}`}>
              Send your CV
            </a>
          </Reveal>
        </div>
      </section>

      {/* where to find us */}
      <section className="section" id="visit">
        <div className="container pg-split">
          <div>
            <Head title={['In the heart', <>of <em>Uttara.</em></>]} align="left" />
            <ContactList />
            <a className="link ab-dir" href={contact.directions} target="_blank" rel="noopener noreferrer">
              Get directions
            </a>
          </div>
          <Reveal variant="mask" className="ab-map">
            <iframe title="Sky Square Convention Hall on the map" src={contact.mapEmbed} loading="lazy" />
          </Reveal>
        </div>
      </section>

      <PlanBand />
    </Page>
  )
}
