import { useId, useState } from 'react'
import { Camera, Quote } from 'lucide-react'
import { img, reviews } from '@/data/restaurant'
import { cn } from '@/lib/utils'

function GoldStars({ rating, shiny }: { rating: number; shiny: boolean }) {
  const id = useId()
  const gradId = `gold-grad-${id}`
  const shineId = `gold-shine-${id}`

  return (
    <div className="flex items-center gap-1" aria-label={`${rating} von 5 Sternen`}>
      {Array.from({ length: 5 }, (_, s) => {
        const filled = s < rating
        const starGrad = `${gradId}-${s}`
        const starShine = `${shineId}-${s}`
        return (
          <svg
            key={s}
            viewBox="0 0 24 24"
            aria-hidden="true"
            className={cn(
              'size-[1.15rem]',
              filled && 'gold-star',
              filled && shiny && 'gold-star--shiny',
            )}
            style={filled && shiny ? { animationDelay: `${s * 180}ms` } : undefined}
          >
            {filled && (
              <defs>
                <linearGradient id={starGrad} x1="12%" y1="4%" x2="88%" y2="96%">
                  <stop offset="0%" stopColor="#FFF7CC" />
                  <stop offset="28%" stopColor="#F8D24C" />
                  <stop offset="56%" stopColor="#D99B1E" />
                  <stop offset="78%" stopColor="#FFE680" />
                  <stop offset="100%" stopColor="#B5750C" />
                </linearGradient>
                <linearGradient id={starShine} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
                  <stop offset="55%" stopColor="#FFF6C4" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                </linearGradient>
              </defs>
            )}
            <path
              d="M12 2.2l2.92 5.92 6.53.95-4.72 4.6 1.11 6.51L12 17.1l-5.84 3.08 1.11-6.51-4.72-4.6 6.53-.95L12 2.2z"
              fill={filled ? `url(#${starGrad})` : '#cbd5e1'}
              stroke={filled ? '#B87A0E' : 'none'}
              strokeWidth="0.65"
              strokeLinejoin="round"
            />
            {filled && (
              <path
                d="M12 3.1l2.45 4.97 5.38.78-3.2 2.86C14.1 10.6 11.1 9.9 7.8 11.4l-3.63-2.55 5.38-.78L12 3.1z"
                fill={`url(#${starShine})`}
              />
            )}
          </svg>
        )
      })}
    </div>
  )
}

/**
 * Kundenbewertungen als Karten. Die aktive Karte (Hover auf Desktop, Klick/Tap überall)
 * klappt auf und zeigt den vollständigen Text sowie das Kundenfoto des Gerichts.
 */
export function Reviews() {
  const [active, setActive] = useState(0)

  return (
    <section id="bewertungen" className="bg-paper/85 pt-14 pb-16 md:pt-18 md:pb-20">
      <div className="mx-auto max-w-content px-5 md:px-8">
        <div className="reveal mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-indigo">Kundenstimmen</p>
          <h2 className="font-display text-3xl font-medium text-ink md:text-5xl">Was unsere Gäste sagen</h2>
          <p className="mt-5 text-slate-600">
            Echte Eindrücke, echte Teller. Fahren Sie über eine Karte oder tippen Sie darauf, um das Foto des Gerichts zu sehen.
          </p>
        </div>

        <div className="reveal flex flex-col gap-4 lg:h-[32rem] lg:flex-row">
          {reviews.map((r, i) => {
            const open = i === active
            return (
              <article
                key={r.author}
                onMouseEnter={() => setActive(i)}
                className={cn(
                  'relative overflow-hidden rounded-[1.75rem] border bg-white transition-all duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)]',
                  open
                    ? 'border-ink/10 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)] lg:flex-[2.6]'
                    : 'border-black/5 lg:flex-1',
                )}
              >
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`review-${i}`}
                  onClick={() => setActive(i)}
                  className="flex h-full w-full flex-col text-left lg:flex-row"
                >
                  {/* Foto – klappt auf */}
                  <div
                    className={cn(
                      'grid transition-all duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] lg:order-2 lg:grid-cols-1',
                      open ? 'grid-rows-[1fr] lg:w-1/2' : 'grid-rows-[0fr] lg:w-0',
                    )}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <div className="relative h-56 sm:h-72 lg:h-[32rem]">
                        <img
                          src={img(r.photo, 900)}
                          alt={`Kundenfoto: ${r.dish}`}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 text-[0.7rem] font-medium text-white backdrop-blur">
                          <Camera className="size-3.5" />
                          {r.dish}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Text */}
                  <div
                    className={cn(
                      'flex min-w-0 flex-1 flex-col justify-between gap-6 lg:order-1',
                      open ? 'p-7 md:p-9' : 'p-6',
                    )}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <GoldStars rating={r.rating} shiny={open} />
                        <Quote className="size-6 shrink-0 text-mist" />
                      </div>
                      <p className="mt-6 font-display text-lg leading-snug font-medium text-ink xl:text-xl">„{r.short}“</p>
                      <div
                        id={`review-${i}`}
                        className={cn(
                          'grid transition-all duration-700',
                          open ? 'mt-5 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                        )}
                      >
                        <p className="min-h-0 overflow-hidden text-sm leading-relaxed text-slate-600">{r.text}</p>
                      </div>
                    </div>

                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-ink text-[0.7rem] font-semibold text-white">
                        {r.initials}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-xs font-semibold text-ink sm:text-sm">{r.author}</span>
                        <span className="block truncate text-[0.7rem] text-slate-500">{r.date}</span>
                      </span>
                      {!open && (
                        <span className="ml-auto inline-flex shrink-0 items-center gap-1 text-[0.7rem] font-medium text-indigo">
                          <Camera className="size-3.5" /> Foto
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
