import { useState, useSyncExternalStore } from 'react'
import { Clock, Mail, MapPin, Navigation, Phone, ShieldCheck } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { mapsEmbedUrl, mapsRouteUrl, openingHours, restaurant } from '@/data/restaurant'
import { cn } from '@/lib/utils'

const CONSENT_KEY = 'aonami-maps-consent'

const emptySubscribe = () => () => {}

function subscribeStorage(onChange: () => void) {
  window.addEventListener('storage', onChange)
  return () => window.removeEventListener('storage', onChange)
}

function readStoredConsent() {
  try {
    return localStorage.getItem(CONSENT_KEY) === '1'
  } catch {
    return false
  }
}

export function Location() {
  const today = useSyncExternalStore(emptySubscribe, () => new Date().getDay(), () => null)
  const storedConsent = useSyncExternalStore(subscribeStorage, readStoredConsent, () => false)
  const [sessionConsent, setSessionConsent] = useState(false)
  const consent = sessionConsent || storedConsent

  const allowMap = (remember: boolean) => {
    setSessionConsent(true)
    if (remember) {
      try {
        localStorage.setItem(CONSENT_KEY, '1')
      } catch {
        /* ignore */
      }
    }
  }

  return (
    <section id="standort" className="bg-white/85 pt-20 pb-14 md:pt-28 md:pb-18">
      <div className="mx-auto max-w-content px-5 md:px-8">
        <div className="reveal mb-14 max-w-2xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-indigo">Standort &amp; Anfahrt</p>
          <h2 className="font-display text-3xl font-medium text-ink md:text-5xl">
            Besuchen Sie uns in {restaurant.city}-{restaurant.district}
          </h2>
          <p className="mt-5 text-slate-600">
            Genießen Sie bei uns vor Ort oder holen Sie Ihre Bestellung frisch zubereitet ab.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_1.5fr]">
          <div className="reveal flex flex-col gap-6">
            {/* Adresse */}
            <div className="rounded-[1.75rem] bg-ink p-8 text-white">
              <div className="flex items-start gap-4">
                <MapPin className="mt-1 size-5 shrink-0 text-porcelain" />
                <div>
                  <p className="font-display text-2xl">{restaurant.fullName}</p>
                  <address className="mt-2 not-italic leading-relaxed text-white/70">
                    {restaurant.street}
                    <br />
                    {restaurant.zip} {restaurant.city}
                  </address>
                </div>
              </div>
              <a
                href={mapsRouteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink transition hover:bg-mist"
              >
                <Navigation className="size-4" />
                Route planen
              </a>
            </div>

            {/* Öffnungszeiten */}
            <div className="rounded-[1.75rem] border border-black/5 bg-paper p-8">
              <div className="mb-5 flex items-center gap-3">
                <Clock className="size-5 text-indigo" />
                <h3 className="font-display text-xl font-medium text-ink">Öffnungszeiten</h3>
              </div>
              <dl className="divide-y divide-black/5">
                {openingHours.map((o) => {
                  const isToday = today !== null && o.dayIdx.includes(today)
                  return (
                    <div key={o.days} className="flex items-center justify-between py-3 text-sm">
                      <dt className={cn('text-slate-600', isToday && 'font-semibold text-ink')}>
                        {o.days}
                        {isToday && (
                          <span className="ml-2 rounded-full bg-indigo px-2 py-0.5 text-[0.65rem] font-semibold text-white">
                            Heute
                          </span>
                        )}
                      </dt>
                      <dd className={cn('tabular-nums text-slate-800', isToday && 'font-semibold')}>{o.hours}</dd>
                    </div>
                  )
                })}
              </dl>
            </div>

            {/* Kontakt */}
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <a
                href={restaurant.phoneHref}
                className="flex items-center gap-3.5 rounded-2xl border border-black/5 p-5 transition hover:border-ink/20"
              >
                <Phone className="size-5 shrink-0 text-indigo" />
                <span className="min-w-0">
                  <span className="block text-[0.68rem] uppercase tracking-widest text-slate-500">Telefon</span>
                  <span className="block text-sm font-semibold text-ink">{restaurant.phone}</span>
                </span>
              </a>
              <a
                href={`mailto:${restaurant.email}`}
                className="flex items-center gap-3.5 rounded-2xl border border-black/5 p-5 transition hover:border-ink/20"
              >
                <Mail className="size-5 shrink-0 text-indigo" />
                <span className="min-w-0">
                  <span className="block text-[0.68rem] uppercase tracking-widest text-slate-500">E-Mail</span>
                  <span className="block truncate text-sm font-semibold text-ink">{restaurant.email}</span>
                </span>
              </a>
            </div>
          </div>

          {/* Karte */}
          <div className="reveal relative min-h-[26rem] overflow-hidden rounded-[1.75rem] border border-black/5 bg-paper lg:min-h-full">
            {consent ? (
              <iframe
                title={`Google Maps: ${restaurant.fullName}, ${restaurant.street}, ${restaurant.zip} ${restaurant.city}`}
                src={mapsEmbedUrl}
                className="absolute inset-0 h-full w-full border-0 grayscale-[0.25]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                {/* stilisierter Kartenhintergrund */}
                <svg aria-hidden="true" className="absolute inset-0 h-full w-full opacity-[0.5]" preserveAspectRatio="none" viewBox="0 0 400 300">
                  <g stroke="#d6dfec" strokeWidth="6" fill="none">
                    <path d="M-10 80 L410 120" />
                    <path d="M-10 220 L410 190" />
                    <path d="M120 -10 L160 310" />
                    <path d="M290 -10 L260 310" />
                  </g>
                  <g stroke="#e6ecf5" strokeWidth="2" fill="none">
                    <path d="M-10 150 L410 155" />
                    <path d="M60 -10 L80 310" />
                    <path d="M200 -10 L210 310" />
                    <path d="M350 -10 L340 310" />
                  </g>
                </svg>
                <div className="relative flex size-16 items-center justify-center rounded-full bg-shu text-white shadow-lg">
                  <MapPin className="size-7" />
                </div>
                <p className="relative mt-5 font-display text-2xl text-ink">
                  {restaurant.street}, {restaurant.zip} {restaurant.city}
                </p>
                <p className="relative mt-3 max-w-md text-sm leading-relaxed text-slate-600">
                  Zum Schutz Ihrer Daten wird die Google-Maps-Karte erst nach Ihrer Zustimmung geladen. Dabei werden Daten
                  (u. a. Ihre IP-Adresse) an Google übertragen. Mehr dazu in unserer{' '}
                  <Link to="/datenschutz" className="underline underline-offset-2 hover:text-ink">
                    Datenschutzerklärung
                  </Link>
                  .
                </p>
                <div className="relative mt-6 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => allowMap(false)}
                    className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo"
                  >
                    <ShieldCheck className="size-4" />
                    Karte laden
                  </button>
                  <button
                    type="button"
                    onClick={() => allowMap(true)}
                    className="rounded-full border border-ink/15 px-6 py-3 text-sm font-semibold text-ink transition hover:border-ink"
                  >
                    Immer laden
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
