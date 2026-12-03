import { useEffect } from 'react'

/**
 * A row that glides sideways on its own and can also be dragged with the mouse
 * (or a finger). The track must hold its items twice, so the loop is seamless.
 * speed: pixels per second; reverse: glide to the right instead of the left.
 * It pauses while the mouse rests on it, and after a drag it coasts to a stop
 * before gliding on again.
 */
export function useMarquee(trackRef, { speed = 40, reverse = false } = {}) {
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const box = track.parentElement
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let x = 0
    let half = 0
    let vel = 0 // coasting speed after a drag, px/s
    let hover = false
    let drag = null
    let justDragged = false
    let visible = true
    let raf = 0
    let last = performance.now()

    const measure = () => {
      half = track.scrollWidth / 2
    }
    const wrap = () => {
      if (half <= 0) return
      while (x <= -half) x += half
      while (x > 0) x -= half
    }

    const frame = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (!drag) {
        if (Math.abs(vel) > 6) {
          x += vel * dt
          vel *= Math.pow(0.03, dt) // the coast fades out
        } else {
          vel = 0
          if (!hover && !reduced) x += (reverse ? 1 : -1) * speed * dt
        }
      }
      wrap()
      track.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`
      raf = visible ? requestAnimationFrame(frame) : 0
    }
    const start = () => {
      if (!raf) {
        last = performance.now()
        raf = requestAnimationFrame(frame)
      }
    }

    const onDown = (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return
      drag = { startX: e.clientX, x0: x, lastX: e.clientX, lastT: performance.now(), moved: false, id: e.pointerId }
      vel = 0
    }
    const onMove = (e) => {
      if (!drag || e.pointerId !== drag.id) return
      const dx = e.clientX - drag.startX
      if (!drag.moved && Math.abs(dx) > 4) {
        drag.moved = true
        box.setPointerCapture(e.pointerId)
        box.classList.add('is-dragging')
      }
      if (!drag.moved) return
      const now = performance.now()
      const dt = Math.max(1, now - drag.lastT) / 1000
      vel = (e.clientX - drag.lastX) / dt
      drag.lastX = e.clientX
      drag.lastT = now
      x = drag.x0 + dx
    }
    const onUp = (e) => {
      if (!drag || e.pointerId !== drag.id) return
      justDragged = drag.moved
      if (drag.moved && performance.now() - drag.lastT > 80) vel = 0 // held still before letting go
      vel = Math.max(-3000, Math.min(3000, vel))
      drag = null
      box.classList.remove('is-dragging')
    }
    // a drag never counts as a click on what is under it
    const onClick = (e) => {
      if (justDragged) {
        e.preventDefault()
        e.stopPropagation()
        justDragged = false
      }
    }
    const onEnter = (e) => {
      if (e.pointerType === 'mouse') hover = true
    }
    const onLeave = () => {
      hover = false
    }

    measure()
    box.addEventListener('pointerdown', onDown)
    box.addEventListener('pointermove', onMove)
    box.addEventListener('pointerup', onUp)
    box.addEventListener('pointercancel', onUp)
    box.addEventListener('click', onClick, true)
    box.addEventListener('pointerenter', onEnter)
    box.addEventListener('pointerleave', onLeave)
    window.addEventListener('resize', measure)
    window.addEventListener('load', measure)
    // only run while the row is on screen
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) {
        measure()
        start()
      }
    })
    io.observe(box)
    start()

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      box.removeEventListener('pointerdown', onDown)
      box.removeEventListener('pointermove', onMove)
      box.removeEventListener('pointerup', onUp)
      box.removeEventListener('pointercancel', onUp)
      box.removeEventListener('click', onClick, true)
      box.removeEventListener('pointerenter', onEnter)
      box.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('resize', measure)
      window.removeEventListener('load', measure)
    }
  }, [trackRef, speed, reverse])
}
