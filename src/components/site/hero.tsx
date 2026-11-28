import { useEffect, useRef, useState } from 'react'
import { ArrowDown, MapPin, UtensilsCrossed } from 'lucide-react'
import { hero, img, restaurant } from '@/data/restaurant'
import { cn } from '@/lib/utils'

/**
 * Editorial-Hero im Stil einer ruhigen Fine-Dining-Startseite:
 *  1. Großes, randloses Kino-Banner direkt unter der Top-Bar – vorbereitet
 *     für das zukünftige Imagevideo (`hero.video` in `src/data/restaurant.ts`).
 *     Solange noch kein Video hinterlegt ist, zeigt es das Sushi-Titelbild.
 *  2. Darunter ein ruhiger, zentrierter Textbereich mit der neuen Display-Serife,
 *     sodass links und rechts die Wagasa-Schirme dezent durchscheinen.
 */
export function Hero() {
  return (
    <section id="top" className="relative pt-16 md:pt-[4.5rem]">
      {/* Feine Sub-Zeile wie in einer Editorial-Kopfzeile */}
      <div className="border-b border-ink/[0.06] bg-white/95">
        <div className="mx-auto flex max-w-[90rem] items-center justify-between px-5 py-2.5 text-[0.62rem] font-medium uppercase tracking-[0.26em] text-ink/45 md:px-10">
          <span>
            {restaurant.name} <span className="mx-1.5 text-ink/25">·</span> Sushi &amp; Asia Kitchen
          </span>
          <span className="hidden sm:inline">
            {restaurant.city} · {restaurant.district}
          </span>
        </div>
      </div>

      {/* Großer Vollbreiten-Banner für das zukünftige Video */}
      <div className="relative h-[44svh] min-h-[290px] max-h-[520px] w-full overflow-hidden bg-ink">
        {hero.video ? <HeroVideoStage video={hero.video} /> : <HeroImageStage />}
        {/* Feiner dunkelblauer Rahmenverlauf am unteren Rand */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/20 via-transparent to-ink/55"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-5 mx-auto flex max-w-[90rem] items-end justify-between px-5 md:bottom-7 md:px-10">
          <p className="text-[0.65rem] font-medium uppercase tracking-[0.3em] text-white/75">
            Täglich frisch zubereitet
          </p>
          <p className="hidden text-[0.65rem] font-medium uppercase tracking-[0.3em] text-white/60 sm:block">
            Sushi · Asia Kitchen · Bistro
          </p>
        </div>
      </div>

      {/* Ruhiger Editorial-Kopfbereich unter dem Banner – mit echtem Restaurant-Logo & Name darunter */}
      <div className="relative bg-white/75 pb-10 pt-4 md:pb-14">
        <div className="mx-auto max-w-3xl px-6 text-center">
          {/* Eigenes AONAMI-Wellen-Emblem als rundes Siegel, das Banner & Startbereich verbindet */}
          <div className="relative z-10 -mt-20 mb-5 flex flex-col items-center sm:-mt-24">
            <div className="flex size-32 items-center justify-center rounded-full bg-white p-2 shadow-[0_20px_50px_-18px_rgba(11,18,32,0.38)] ring-1 ring-ink/10 sm:size-36 md:size-40">
              <img
                src="/img/aonami-logo.webp"
                alt={`${restaurant.fullName} Logo`}
                className="h-full w-full object-contain"
                fetchPriority="high"
              />
            </div>

            {/* Restaurant-Name direkt unter dem Logo */}
            <h1 className="mt-5 font-display text-3xl font-semibold tracking-[0.26em] text-ink sm:text-4xl md:text-[2.75rem]">
              {restaurant.name}
            </h1>
            <p className="mt-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.34em] text-shu sm:text-xs">
              Sushi <span className="mx-1.5 text-ink/30">·</span> Asia Kitchen
            </p>
            <p className="mt-3 inline-flex items-center gap-3 text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-indigo">
              <span className="h-px w-7 bg-indigo/35" />
              {restaurant.city} · {restaurant.district}
              <span className="h-px w-7 bg-indigo/35" />
            </p>
          </div>

          <div className="mx-auto my-7 h-px w-16 bg-ink/12" aria-hidden="true" />

          <h2 className="reveal font-display text-2xl leading-[1.25] font-medium text-ink sm:text-4xl md:text-[2.5rem]">
            Sushi, Wok &amp; Döner&nbsp;–
            <br />
            <span className="text-indigo">mit Liebe</span> gemacht.
          </h2>

          <p className="reveal mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-600 md:text-[1.05rem]">
            Bei {restaurant.name} treffen handgerollte Sushi und warme asiatische Küche auf
            saftige Bistro-Klassiker vom Spieß. Frisch zubereitet, jeden Tag – zum
            Genießen vor Ort oder zum Mitnehmen.
          </p>

          <div className="reveal mt-10 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#sushi"
              className="inline-flex items-center gap-2.5 bg-ink px-7 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-white transition-colors hover:bg-indigo"
            >
              <UtensilsCrossed className="size-3.5" />
              Speisekarte entdecken
            </a>
            <a
              href="#standort"
              className="inline-flex items-center gap-2.5 border border-ink/25 bg-white/70 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-ink backdrop-blur-sm transition-colors hover:border-ink hover:bg-white"
            >
              <MapPin className="size-3.5" />
              Standort &amp; Anfahrt
            </a>
          </div>

          <a
            href="#sushi"
            aria-label="Zur Speisekarte scrollen"
            className="mx-auto mt-12 inline-flex size-10 items-center justify-center rounded-full border border-ink/15 text-ink/70 transition hover:border-ink hover:text-ink"
          >
            <ArrowDown className="size-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  )
}

function HeroImageStage() {
  return (
    <img
      src={img('hero-sushi.png', 1600)}
      srcSet={`${img('hero-sushi.png', 800)} 800w, ${img('hero-sushi.png', 1200)} 1200w, ${img('hero-sushi.png', 1800)} 1800w`}
      sizes="100vw"
      alt="Sushi-Platte mit Lachs- und Thunfisch-Nigiri sowie Maki auf schwarzem Teller"
      className="h-full w-full object-cover object-center"
      fetchPriority="high"
    />
  )
}

function HeroVideoStage({ video }: { video: NonNullable<typeof hero.video> }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [dim, setDim] = useState(false)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    v.playbackRate = video.playbackRate ?? 1.25
    // Dimmer: in den letzten 1,5 s des Loops sanft abdunkeln, danach wieder aufhellen
    const onTime = () => setDim(v.duration > 0 && v.duration - v.currentTime < 1.5)
    v.addEventListener('timeupdate', onTime)
    return () => v.removeEventListener('timeupdate', onTime)
  }, [video.playbackRate])

  return (
    <>
      <video
        ref={ref}
        className="h-full w-full object-cover"
        src={video.src}
        poster={video.poster}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      />
      <div className={cn('hero-dimmer absolute inset-0 bg-ink', dim ? 'opacity-70' : 'opacity-0')} />
    </>
  )
}
