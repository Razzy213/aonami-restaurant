import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import type { Dish } from '@/data/restaurant'
import { img } from '@/data/restaurant'
import { cn } from '@/lib/utils'

function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
  mq.addEventListener('change', onChange)
  return () => mq.removeEventListener('change', onChange)
}

function getReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

type Props = {
  id: string
  eyebrow: string
  title: React.ReactNode
  intro: string
  dishes: Dish[]
  /** Hintergrund der Sektion */
  tone?: 'ink' | 'night' | 'crimson'
  /** Akzentfarbe für Fortschritt & Highlights */
  accent?: 'indigo' | 'shu' | 'flame'
  /** Bild links (Standard) oder rechts */
  reverse?: boolean
}

const INTERVAL = 6000

export function DishSlideshow({
  id,
  eyebrow,
  title,
  intro,
  dishes,
  tone = 'ink',
  accent = 'indigo',
  reverse = false,
}: Props) {
  const [index, setIndex] = useState(0)
  const [userPaused, setUserPaused] = useState<boolean | null>(null)
  const [hovered, setHovered] = useState(false)
  const [inView, setInView] = useState(false)
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => false)
  const paused = userPaused ?? reducedMotion
  const sectionRef = useRef<HTMLElement>(null)
  const touchX = useRef<number | null>(null)
  const count = dishes.length

  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count])
  const next = useCallback(() => go(index + 1), [go, index])
  const prev = useCallback(() => go(index - 1), [go, index])

  // Autoplay nur, wenn sichtbar, nicht pausiert und kein reduzierter Bewegungsmodus
  useEffect(() => {
    const el = sectionRef.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const running = inView && !paused && !hovered
  useEffect(() => {
    if (!running) return
    const t = window.setTimeout(next, INTERVAL)
    return () => window.clearTimeout(t)
  }, [running, next])

  const dish = dishes[index]
  const isCrimson = tone === 'crimson'
  const accentText =
    accent === 'indigo' ? 'text-porcelain' : accent === 'flame' ? 'text-flame' : 'text-[#e2554a]'
  const accentBg =
    accent === 'indigo' ? 'bg-porcelain' : accent === 'flame' ? 'bg-flame' : 'bg-shu'
  const sectionBg =
    tone === 'ink' ? 'bg-ink/[0.92]' : tone === 'crimson' ? 'bg-crimson/[0.92]' : 'bg-night/[0.92]'

  return (
    <section
      id={id}
      ref={sectionRef}
      aria-roledescription="Karussell"
      aria-label={eyebrow}
      className={cn(
        'relative overflow-hidden py-16 text-white md:py-24',
        sectionBg,
        isCrimson && 'font-bistro',
      )}
    >
      <div className="relative mx-auto max-w-content px-5 md:px-8">
        {/* Kopf */}
        <div className="reveal mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p
              className={cn(
                'mb-4 text-xs uppercase',
                isCrimson ? 'font-bold tracking-[0.28em]' : 'font-semibold tracking-[0.35em]',
                accentText,
              )}
            >
              {eyebrow}
            </p>
            <h2
              className={cn(
                'leading-tight',
                isCrimson
                  ? 'font-bistro text-4xl font-extrabold tracking-[-0.01em] md:text-6xl'
                  : 'font-display text-3xl font-medium md:text-5xl',
              )}
            >
              {title}
            </h2>
            <p
              className={cn(
                'mt-5 max-w-xl leading-relaxed',
                isCrimson ? 'text-lg font-medium text-white/92' : 'text-base text-white/65',
              )}
            >
              {intro}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setUserPaused(!paused)}
              className={cn(
                'flex size-12 items-center justify-center rounded-full border transition hover:border-white hover:text-white',
                isCrimson ? 'border-white/30 text-white/85' : 'border-white/15 text-white/70',
              )}
              aria-label={paused ? 'Automatische Wiedergabe starten' : 'Automatische Wiedergabe pausieren'}
            >
              {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
            </button>
            <button
              type="button"
              onClick={prev}
              className={cn(
                'flex size-12 items-center justify-center rounded-full border transition hover:border-white hover:bg-white',
                isCrimson ? 'border-white/30 hover:text-crimson' : 'border-white/15 hover:text-ink',
              )}
              aria-label="Vorheriges Gericht"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={next}
              className={cn(
                'flex size-12 items-center justify-center rounded-full border transition hover:border-white hover:bg-white',
                isCrimson ? 'border-white/30 hover:text-crimson' : 'border-white/15 hover:text-ink',
              )}
              aria-label="Nächstes Gericht"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>

        {/* Bühne */}
        <div
          className={cn('reveal grid items-center gap-10 lg:gap-16', reverse ? 'lg:grid-cols-[1fr_1.45fr]' : 'lg:grid-cols-[1.45fr_1fr]')}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setHovered(true)}
          onBlur={() => setHovered(false)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') next()
            if (e.key === 'ArrowLeft') prev()
          }}
        >
          <div
            tabIndex={0}
            aria-label={`${dish.name} – mit Pfeiltasten wechseln`}
            className={cn(
              'relative aspect-[16/10] overflow-hidden rounded-[1.75rem] bg-black outline-none focus-visible:ring-2',
              isCrimson
                ? 'shadow-[0_28px_60px_-24px_rgba(60,8,8,0.55)] ring-1 ring-white/20 focus-visible:ring-flame'
                : 'focus-visible:ring-porcelain',
              reverse && 'lg:order-2',
            )}
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current === null) return
              const dx = e.changedTouches[0].clientX - touchX.current
              if (Math.abs(dx) > 40) (dx < 0 ? next : prev)()
              touchX.current = null
            }}
          >
            {dishes.map((d, i) => (
              <img
                key={d.image}
                src={img(d.image, 1400)}
                srcSet={`${img(d.image, 800)} 800w, ${img(d.image, 1400)} 1400w`}
                sizes="(min-width: 1024px) 60vw, 100vw"
                alt={i === index ? d.name : ''}
                aria-hidden={i !== index}
                loading={i === 0 ? 'eager' : 'lazy'}
                className={cn(
                  'absolute inset-0 h-full w-full object-cover transition-all duration-[1100ms] ease-out',
                  i === index ? 'scale-100 opacity-100' : 'scale-[1.06] opacity-0',
                )}
              />
            ))}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent" />
            <div
              className={cn(
                'absolute bottom-5 left-6 text-sm tracking-[0.3em] text-white/80',
                isCrimson ? 'font-bistro font-bold' : 'font-display',
              )}
            >
              {String(index + 1).padStart(2, '0')}
              <span className="mx-2 text-white/30">/</span>
              {String(count).padStart(2, '0')}
            </div>
            {/* Fortschritt */}
            <div className="absolute inset-x-6 bottom-3 h-px bg-white/15">
              <div
                key={`${index}-${running}`}
                className={cn('h-full origin-left', accentBg)}
                style={{
                  animation: running ? `slide-progress ${INTERVAL}ms linear forwards` : 'none',
                  transform: running ? undefined : 'scaleX(0)',
                }}
              />
            </div>
          </div>

          <div className={cn('min-h-[18rem]', reverse && 'lg:order-1')} aria-live="polite">
            <div key={index} className="animate-in fade-in slide-in-from-bottom-3 duration-700">
              <p
                className={cn(
                  'text-xs uppercase',
                  isCrimson ? 'font-bold tracking-[0.26em]' : 'font-semibold tracking-[0.3em]',
                  accentText,
                )}
              >
                {dish.category}
              </p>
              <h3
                className={cn(
                  'mt-3',
                  isCrimson
                    ? 'font-bistro text-3xl font-extrabold tracking-[-0.01em] md:text-5xl'
                    : 'font-display text-2xl font-medium md:text-4xl',
                )}
              >
                {dish.name}
                {dish.jp && <span className="ml-3 align-middle text-lg font-medium text-white/35">{dish.jp}</span>}
              </h3>
              <p
                className={cn(
                  'mt-5 leading-relaxed',
                  isCrimson ? 'text-lg font-medium text-white/92' : 'text-base text-white/70',
                )}
              >
                {dish.description}
              </p>
              {dish.tags && (
                <ul className="mt-6 flex flex-wrap gap-2">
                  {dish.tags.map((t) => (
                    <li
                      key={t}
                      className={cn(
                        'rounded-full border px-3.5 py-1 text-xs',
                        isCrimson
                          ? 'border-white/40 bg-white/15 font-bold tracking-wide text-white'
                          : 'border-white/15 text-white/75',
                      )}
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-8 flex items-center gap-4">
                <span
                  className={cn(
                    'text-white',
                    isCrimson ? 'font-bistro text-4xl font-extrabold tracking-tight' : 'font-display text-3xl',
                  )}
                >
                  {dish.price}
                </span>
                <span className={cn('h-px flex-1', isCrimson ? 'bg-white/30' : 'bg-white/10')} />
              </div>
            </div>
          </div>
        </div>

        {/* Miniaturen */}
        <div className="mt-12 flex gap-3 overflow-x-auto pb-2 [scrollbar-width:none]" aria-label="Gericht auswählen">
          {dishes.map((d, i) => (
            <button
              key={d.image}
              type="button"
              aria-current={i === index ? 'true' : undefined}
              aria-label={d.name}
              onClick={() => go(i)}
              className={cn(
                'group relative shrink-0 overflow-hidden rounded-xl transition-all duration-500',
                i === index
                  ? 'w-40 opacity-100 ring-1 ring-white/75'
                  : isCrimson
                    ? 'w-28 opacity-70 hover:opacity-95'
                    : 'w-28 opacity-45 hover:opacity-80',
              )}
            >
              <img src={img(d.image, 320)} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover" />
              <span className="absolute inset-x-0 bottom-0 truncate bg-gradient-to-t from-black/80 to-transparent px-2 pt-4 pb-1.5 text-left text-[0.65rem] font-medium">
                {d.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
