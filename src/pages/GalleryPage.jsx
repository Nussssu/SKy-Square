import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { galleryGroups, photos } from '../data/pages.js'
import { Page, PageHero, Head, PlanBand } from './kit.jsx'
import './pages.css'

/* The gallery: choose an occasion, browse its photos, open any one large. */
export default function GalleryPage() {
  const [group, setGroup] = useState(galleryGroups[0].id)
  const [open, setOpen] = useState(null) // index of the photo shown large
  const list = galleryGroups.find((g) => g.id === group).photos

  useEffect(() => {
    if (open === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowRight') setOpen((i) => (i + 1) % list.length)
      if (e.key === 'ArrowLeft') setOpen((i) => (i - 1 + list.length) % list.length)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open, list.length])

  return (
    <Page>
      <PageHero image={photos.banquetLights} title="Gallery" text="Moments from our halls." small />

      <section className="section">
        <div className="container">
          <Head title={[<>Moments at <em>Sky Square</em></>]} />

          <div className="gl-tabs" role="tablist" aria-label="Choose an occasion">
            {galleryGroups.map((g) => (
              <button
                key={g.id}
                role="tab"
                aria-selected={group === g.id}
                className={`gl-tab ${group === g.id ? 'is-on' : ''}`}
                onClick={() => setGroup(g.id)}
              >
                {g.label}
              </button>
            ))}
          </div>

          <div className="gl-grid" key={group}>
            {list.map((src, i) => (
              <button
                key={i}
                className="gl-item"
                style={{ '--i': i }}
                onClick={() => setOpen(i)}
                aria-label={`Open photo ${i + 1}`}
              >
                <img src={src} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* the opened photo sits on top of everything, the header and menu included */}
      {open !== null && createPortal(
        <div className="gl-box" role="dialog" aria-modal="true" aria-label="Photo" onClick={() => setOpen(null)}>
          <img src={list[open]} alt="" onClick={(e) => e.stopPropagation()} />
          <button className="gl-box__close" onClick={() => setOpen(null)} aria-label="Close">
            ×
          </button>
          {list.length > 1 && (
            <>
              <button
                className="gl-box__nav gl-box__nav--prev"
                aria-label="Previous photo"
                onClick={(e) => {
                  e.stopPropagation()
                  setOpen((open - 1 + list.length) % list.length)
                }}
              >
                ‹
              </button>
              <button
                className="gl-box__nav gl-box__nav--next"
                aria-label="Next photo"
                onClick={(e) => {
                  e.stopPropagation()
                  setOpen((open + 1) % list.length)
                }}
              >
                ›
              </button>
            </>
          )}
        </div>,
        document.body,
      )}

      <PlanBand />
    </Page>
  )
}
