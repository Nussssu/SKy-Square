import { useEffect, useRef } from 'react'
import journey1 from '../assets/img/journey-1.jpg'
import journey2 from '../assets/img/journey-2.jpg'
import './Hero.css'

/*
 * Hero: "Through the space". A pinned canvas photo journey: as the page
 * scrolls, the camera flies through a portal in each photograph into the
 * next one (Arrival → The Hall).
 */

const SOURCES = [journey1, journey2]

// Portal positions in normalized coordinates of original photographs, not screen coordinates.
const PORTALS = [
  { x: 0.486, y: 0.462, w: 0.071, h: 0.082 },
]

const LABELS = [
  ['', 'Beyond the <em>ordinary.</em>', 'A space above the city, designed for unforgettable occasions.'],
  ['', 'Step into <em>possibility.</em>', 'Discover a setting for your most meaningful moments.'],
]

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x))
const smooth = (x) => {
  x = clamp(x)
  return x * x * (3 - 2 * x)
}
// a softer ease than smoothstep: it starts and settles more gently
const smoother = (x) => {
  x = clamp(x)
  return x * x * x * (x * (x * 6 - 15) + 10)
}
const mix = (a, b, t) => a + (b - a) * t
const ease = smooth // the design file's easing for the end transition

export default function Hero() {
  const rootRef = useRef(null)

  useEffect(() => {
    const root = rootRef.current
    const $ = (s) => root.querySelector(s)
    const canvas = $('.journey__view')
    const ctx = canvas.getContext('2d')
    const copy = $('.journey__copy')
    const shade = $('.journey__shade')
    const heading = $('.journey__heading')
    const desc = $('.journey__desc')
    const meter = $('.journey__meter')
    const foot = $('.journey__foot')
    const paper = $('.journey__paper')
    const stage = $('.journey__stage')
    const endPhoto = $('.journey__endphoto')
    const endCopy = $('.journey__endcopy')

    const images = SOURCES.map((s) => {
      const i = new Image()
      i.src = s
      return i
    })

    let W = 1
    let H = 1
    let dpr = 1
    let target = 0 // where the scroll says the journey is
    let progress = 0 // where the journey is drawn; glides towards target every frame
    let raf = 0
    let shownIdx = -1
    let live = true

    function cover(img, w, h) {
      const s = Math.max(w / img.naturalWidth, h / img.naturalHeight)
      return {
        w: img.naturalWidth * s,
        h: img.naturalHeight * s,
        x: (w - img.naturalWidth * s) / 2,
        y: (h - img.naturalHeight * s) / 2,
      }
    }

    function drawCover(img, x, y, w, h) {
      const b = cover(img, w, h)
      ctx.save()
      ctx.beginPath()
      ctx.rect(x, y, w, h)
      ctx.clip()
      ctx.drawImage(img, x + b.x, y + b.y, b.w, b.h)
      ctx.restore()
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      W = canvas.clientWidth
      H = canvas.clientHeight
      canvas.width = Math.round(W * dpr)
      canvas.height = Math.round(H * dpr)
      render()
    }

    function render() {
      if (images.some((i) => !i.complete || !i.naturalWidth)) return
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.imageSmoothingEnabled = true
      ctx.imageSmoothingQuality = 'high'
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const q = reduced ? 0 : clamp(progress, 0, 1)
      // the end (as in the design file): the last (2nd) photograph, still full
      // screen, closes in to a framed photo on the right while the cream
      // paper fades in behind it and the words rise in on the left
      const u = reduced ? (progress > 1.5 ? 1 : 0) : clamp(progress - 1, 0, 1)
      let e = ease((u - 0.22) / 0.76)
      if (reduced) e = e > 0.5 ? 1 : 0
      const showEnd = u > 0
      paper.style.display = endPhoto.style.display = endCopy.style.display = showEnd ? 'block' : 'none'
      // the navbar goes clear over the photos and back to glass once the white page comes in
      const onImage = !(showEnd && e > 0.5) ? '1' : '0'
      if (stage.dataset.navImage !== onImage) stage.dataset.navImage = onImage
      if (showEnd) {
        const mobile = window.innerWidth < 701
        const top = mobile ? 49 : 13
        const left = mobile ? 6 : 52
        const right = 6
        const bt = mobile ? 9 : 13
        // desktop: no fade; the paper is solid from the first moment and the
        // photo's closing edges work as a mask that uncovers it (phones keep the fade)
        paper.style.opacity = mobile ? e : e > 0 ? 1 : 0
        endPhoto.style.clipPath = `inset(${top * e}% ${right * e}% ${bt * e}% ${left * e}% round ${e * 2}px)`
        endPhoto.style.opacity = e > 0 ? 1 : 0
        endCopy.style.opacity = ease((e - 0.55) / 0.45)
        endCopy.style.transform = `translateY(${(1 - e) * 65}px)`
        endCopy.style.pointerEvents = e > 0.7 ? 'auto' : 'none'
        foot.style.color = e > 0.7 ? '#133c2c' : ''
      } else {
        foot.style.color = ''
      }
      ctx.fillStyle = '#10271e'
      ctx.fillRect(0, 0, W, H)
      const n = Math.min(1, Math.floor(q + 1e-8))
      const t = n === 1 ? 0 : q - n
      const img = images[n]
      const b = cover(img, W, H)
      let textAlpha = 1
      let idx = n

      if (n === 1 || reduced) {
        drawCover(img, 0, 0, W, H)
      } else {
        const r = PORTALS[n]
        const px = b.x + r.x * b.w
        const py = b.y + r.y * b.h
        const pw = r.w * b.w
        const ph = r.h * b.h
        const cx = px + pw / 2
        const cy = py + ph / 2
        // The camera is a single transform applied to the photo AND its embedded portal.
        const travel = smoother((t - 0.12) / 0.8)
        const endScale = Math.max(W / pw, H / ph) * 1.015
        const z = Math.exp(Math.log(endScale) * travel)
        const ox = mix(W / 2, cx, travel)
        const oy = mix(H / 2, cy, travel)
        const tx = W / 2 - ox * z
        const ty = H / 2 - oy * z
        ctx.save()
        ctx.translate(tx, ty)
        ctx.scale(z, z)
        ctx.drawImage(img, b.x, b.y, b.w, b.h)

        const open = smoother(t / 0.19)
        if (open > 0) {
          ctx.save()
          ctx.beginPath()
          ctx.rect(px, py, pw, ph)
          ctx.clip()
          ctx.globalAlpha = open // inner scene stays registered to the opening while the camera moves
          const innerW = W / z
          const innerH = H / z
          const destW = mix(pw, innerW, travel)
          const destH = mix(ph, innerH, travel)
          drawCover(images[n + 1], cx - destW / 2, cy - destH / 2, destW, destH)
          ctx.restore()
          ctx.strokeStyle = `rgba(255,226,166,${0.8 * open * (1 - travel)})`
          ctx.lineWidth = 1.2 / z
          ctx.strokeRect(px, py, pw, ph)
        }
        ctx.restore()

        // At the threshold, align the embedded photograph exactly with the next full viewport.
        const finish = smoother((t - 0.88) / 0.12)
        if (finish > 0) {
          ctx.globalAlpha = finish
          drawCover(images[n + 1], 0, 0, W, H)
          ctx.globalAlpha = 1
        }
        textAlpha = 1 - smoother(t / 0.2)
        if (t > 0.8) {
          idx = n + 1
          textAlpha = smoother((t - 0.8) / 0.2)
        }
      }

      // the words change only while they are hidden, and only when they need to
      if (idx !== shownIdx) {
        shownIdx = idx
        heading.innerHTML = LABELS[idx][1]
        desc.textContent = LABELS[idx][2]
      }
      copy.style.opacity = textAlpha.toFixed(3)
      copy.style.transform = `translateY(${(1 - textAlpha) * 18}px)`
      shade.style.opacity = String((0.23 + 0.77 * textAlpha) * (1 - e))
      // the hero's words are gone right at the start of the reveal, so they never
      // show through the background coming in behind the photo
      if (showEnd) copy.style.opacity = (textAlpha * (1 - smoother(e / 0.2))).toFixed(3)
      meter.style.transform = `scaleX(${q.toFixed(4)})`
      meter.style.opacity = (1 - e).toFixed(3) // the line goes as the end section comes in
    }

    // each frame the drawn journey glides a little closer to the scroll
    // position, so the zoom never jumps, whatever the wheel or trackpad does
    function tick() {
      const d = target - progress
      if (Math.abs(d) < 0.0004) {
        progress = target
        raf = 0
      } else {
        progress += d * 0.075 // a gentle glide: the scene eases after the scroll
        raf = requestAnimationFrame(tick)
      }
      render()
    }

    // the first 200vh of scrolling walk from the first room into the second
    // (0 → 1), the next 80vh hold the second photo full screen, then 160vh
    // play the end transition (1 → 2); the last 60vh keep the end pinned so
    // the glide finishes before the section scrolls away
    function readScroll() {
      const h = canvas.clientHeight
      const y = Math.max(0, -root.getBoundingClientRect().top)
      // reduced motion: no walk, the end simply appears half way down
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return y > h * 0.5 ? 2 : 0
      const walk = h * 2
      const hold = h * 0.8
      if (y <= walk) return y / walk
      if (y <= walk + hold) return 1
      return 1 + clamp((y - walk - hold) / (h * 1.6))
    }

    function onScroll() {
      target = readScroll()
      if (!raf) raf = requestAnimationFrame(tick)
    }

    const onResize = () => {
      target = progress = readScroll() // no glide after a resize
      resize()
    }
    window.addEventListener('resize', onResize)
    window.addEventListener('scroll', onScroll, { passive: true })
    Promise.all(images.map((i) => i.decode()))
      .then(() => live && onResize())
      .catch(() => {})

    return () => {
      live = false
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <section className="journey" ref={rootRef} aria-label="Introduction">
      <div className="journey__stage">
        <canvas className="journey__view" aria-label="Architectural photo journey through Sky Square" />
        <div className="journey__shade" />
        <div className="journey__copy">
          <h1 className="journey__heading">
            Beyond the <em>ordinary.</em>
          </h1>
          <p className="journey__desc">A space above the city, designed for unforgettable occasions.</p>
        </div>
        {/* the end of the journey, as in the design file */}
        <div className="journey__paper" />
        <img className="journey__endphoto" src={journey2} alt="Sky Square grand hall" />
        <div className="journey__endcopy" id="about">
          <h2>
            Space sets the mood of <em>the moment.</em>
          </h2>
          <p>From an intimate holud to a grand reception, discover a setting for every occasion.</p>
          <a href="https://skysquareconventionhall.com/event-inquiries">PLAN YOUR EVENT ↗</a>
        </div>
        <div className="journey__foot">
        </div>
        <div className="journey__meter" />
      </div>
    </section>
  )
}
