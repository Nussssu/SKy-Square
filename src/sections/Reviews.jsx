import { useEffect, useRef } from 'react'
import { Lines } from '../components/Reveal.jsx'
import Reveal from '../components/Reveal.jsx'
import { useMarquee } from '../hooks/useMarquee.js'
import './Reviews.css'

/*
 * Reviews — "Words from our guests": a row of cards in soft colours (the
 * guest's name, the occasion, the stars, a short quote) that glides on its
 * own and can be dragged with the mouse.
 *
 */

// the card colour: a light gold
const COLORS = ['#f3eacf']

// PLACEHOLDERS: replace the names and quotes with real guest reviews (with their permission)
const REVIEWS = [
  { name: 'Tanvir Ahmed', tag: 'Corporate', quote: 'Every detail felt thoughtfully organised.' },
  { name: 'Nusrat & Rafi', tag: 'Wedding', quote: 'A beautiful beginning to our forever.' },
  { name: 'Farhana Islam', tag: 'Birthday', quote: 'A celebration filled with smiles and surprises.' },
  { name: 'Sabrina Karim', tag: 'Holud', quote: 'Full of colour, and the team handled every little thing.' },
  { name: 'Mahmud Hasan', tag: 'Exhibition', quote: 'Plenty of space and smooth logistics from start to finish.' },
  { name: 'Ayesha & Kamal', tag: 'Anniversary', quote: 'A wonderful way to celebrate our journey.' },
  { name: 'Rezaul Karim', tag: 'Catering', quote: 'Superb food, served with real care and warmth.' },
]

function Card({ r, color, hidden }) {
  return (
    <li className="review" style={{ '--card': color }} aria-hidden={hidden || undefined}>
      <p className="review__name">{r.name}</p>
      <p className="review__tag">{r.tag}</p>
      <p className="review__stars" aria-label="5 out of 5 stars">
        ★★★★★
      </p>
      <blockquote className="review__quote">“{r.quote}”</blockquote>
    </li>
  )
}

export default function Reviews() {
  const trackRef = useRef(null)
  const sectionRef = useRef(null)
  useMarquee(trackRef, { speed: 38 })

  // the same space below the cards as there is above the title: the space
  // above is this section's top padding plus the room the occasions band
  // leaves under its cards, which changes with the screen height
  useEffect(() => {
    const section = sectionRef.current
    const fit = () => {
      const inner = document.querySelector('.band__inner')
      const row = document.querySelector('.band__row')
      if (!section || !inner || !row) return
      // where the cards end (the row's own box, which never moves up or down,
      // less its bottom padding), so a card's reveal animation doesn't skew it
      const cardsBottom = row.getBoundingClientRect().bottom - (parseFloat(getComputedStyle(row).paddingBottom) || 0)
      const leftover = Math.max(0, inner.getBoundingClientRect().bottom - cardsBottom)
      // from the section's top edge to the title's first letters
      const title = section.querySelector('.reviews__title')
      const top = title ? title.getBoundingClientRect().top - section.getBoundingClientRect().top : 0
      section.style.paddingBottom = `${Math.round(leftover + top)}px`
    }
    fit()
    window.addEventListener('resize', fit)
    window.addEventListener('load', fit)
    return () => {
      window.removeEventListener('resize', fit)
      window.removeEventListener('load', fit)
    }
  }, [])

  return (
    <section className="section reviews" id="reviews" aria-label="Words from our guests" ref={sectionRef}>
      <div className="container reviews__head">
        <Lines className="title reviews__title" lines={[<>Words from <em>our guests</em></>]} />
      </div>

      <Reveal variant="fade" className="reviews__rail">
        <ul className="reviews__track" ref={trackRef}>
          {[...REVIEWS, ...REVIEWS].map((r, i) => (
            <Card key={i} r={r} color={COLORS[(i % REVIEWS.length) % COLORS.length]} hidden={i >= REVIEWS.length} />
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
