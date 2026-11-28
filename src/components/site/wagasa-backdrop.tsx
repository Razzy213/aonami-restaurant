import { useEffect, useRef } from 'react'

/** Grad Drehung pro gescrolltem Pixel. */
const SPIN_PER_PX = 0.035

/**
 * Zwei Lotus-Wagasa, fixiert am linken und rechten Bildrand – genau dort, wo
 * sie am Ende des Intro-Videos stehen. Beim Scrollen drehen sie sich langsam
 * gegeneinander. Liegt hinter allen Inhalten; die Sektionen sind leicht
 * transparent, sodass die Schirme dezent durchscheinen.
 */
export function WagasaBackdrop() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const update = () => {
      frame = 0
      el.style.setProperty('--wagasa-spin', `${(window.scrollY * SPIN_PER_PX).toFixed(2)}deg`)
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="wagasa-backdrop" aria-hidden="true">
      <div ref={ref} className="wagasa-backdrop__layer">
        <img src="/img/wagasa.webp" alt="" decoding="async" className="wagasa-backdrop__umbrella wagasa-backdrop__umbrella--left" />
        <img src="/img/wagasa.webp" alt="" decoding="async" className="wagasa-backdrop__umbrella wagasa-backdrop__umbrella--right" />
      </div>
    </div>
  )
}
