import { useEffect, useState } from 'react'
import heroImg from '../assets/img/hero-gallery.webp'
import './Hero.css'

/*
 * Hero — one photograph of Platinum Hall, with the name standing behind the
 * near pillar. The hero stays pinned and perfectly still while the next part of
 * the page slides up over it like a sheet.
 */

const WORD = ['Sky', 'Square']

export default function Hero() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const t = requestAnimationFrame(() => setReady(true))
    return () => cancelAnimationFrame(t)
  }, [])

  let n = 0 // running letter index for the stagger

  return (
    <section className={`hero ${ready ? 'is-ready' : ''}`} aria-label="Introduction">
      <div className="hero__frame">
        <div className="hero__scene">
          <div className="hero__zoom">
            {/* back plate */}
            <div className="hero__plate">
              <img src={heroImg} alt="" fetchpriority="high" />
            </div>

            {/* the name, between the hall and its pillar */}
            <div className="hero__word-wrap">
              <h1 className="hero__word" aria-label="Sky Square Convention Hall">
                {WORD.map((w) => (
                  <span className="hero__word-part" key={w} aria-hidden="true">
                    {w.split('').map((ch) => (
                      <span className="hero__char-mask" key={n}>
                        <span className="hero__char" style={{ '--i': n++ }}>
                          {ch}
                        </span>
                      </span>
                    ))}
                  </span>
                ))}
              </h1>
            </div>

            {/* the near pillar, in front of the name */}
            <div className="hero__plate hero__plate--pillar" aria-hidden="true">
              <img src={heroImg} alt="" />
            </div>
          </div>
        </div>
        <div className="hero__veil" aria-hidden="true" />
      </div>
    </section>
  )
}
