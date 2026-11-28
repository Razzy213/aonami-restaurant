import { Link } from '@tanstack/react-router'
import { restaurant, openingHours } from '@/data/restaurant'
import { Logo, navItems } from './header'

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}
function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9z" />
    </svg>
  )
}
function TikTokIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M16.6 3c.3 2.1 1.6 3.6 3.9 3.8v3a7 7 0 0 1-3.9-1.2v6.1A5.7 5.7 0 1 1 11 9v3.1a2.7 2.7 0 1 0 2.6 2.7V3h3z" />
    </svg>
  )
}

const socials = [
  { href: restaurant.social.instagram, label: 'Instagram', Icon: InstagramIcon },
  { href: restaurant.social.facebook, label: 'Facebook', Icon: FacebookIcon },
  { href: restaurant.social.tiktok, label: 'TikTok', Icon: TikTokIcon },
]

export function SiteFooter() {
  return (
    <footer className="bg-ink/95 text-white">
      <div className="mx-auto grid max-w-content gap-12 px-5 py-16 md:grid-cols-2 md:px-8 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3.5">
            <img
              src="/img/aonami-logo.webp"
              alt=""
              aria-hidden="true"
              className="size-12 shrink-0 rounded-full bg-white p-0.5"
            />
            <Logo light />
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/55">
            Sushi, asiatische Küche und Bistro-Klassiker – frisch zubereitet im Herzen von {restaurant.city}-
            {restaurant.district}.
          </p>
          <div className="mt-6 flex gap-3">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${restaurant.name} auf ${label}`}
                className="flex size-10 items-center justify-center rounded-full border border-white/15 text-white/75 transition hover:border-porcelain hover:text-porcelain"
              >
                <Icon className="size-[1.1rem]" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-porcelain">Kontakt</h2>
          <address className="space-y-1.5 text-sm not-italic text-white/70">
            <p>{restaurant.street}</p>
            <p>
              {restaurant.zip} {restaurant.city}
            </p>
            <p className="pt-2">
              <a href={restaurant.phoneHref} className="hover:text-white">
                {restaurant.phone}
              </a>
            </p>
            <p>
              <a href={`mailto:${restaurant.email}`} className="hover:text-white">
                {restaurant.email}
              </a>
            </p>
          </address>
        </div>

        <div>
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-porcelain">Öffnungszeiten</h2>
          <ul className="space-y-1.5 text-sm text-white/70">
            {openingHours.map((o) => (
              <li key={o.days}>
                <span className="block text-white/45">{o.days}</span>
                {o.hours}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-porcelain">Entdecken</h2>
          <ul className="space-y-1.5 text-sm text-white/70">
            {navItems.map((n) => (
              <li key={n.href}>
                <Link to="/" hash={n.href.slice(1)} className="hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-content flex-col gap-3 px-5 py-6 text-xs text-white/45 md:flex-row md:items-center md:justify-between md:px-8">
          <p>
            © {new Date().getFullYear()} {restaurant.fullName} · Fiktives Portfolio-Konzept (MIT-Lizenz).
          </p>
          <nav aria-label="Rechtliches" className="flex gap-6">
            <Link to="/impressum" className="hover:text-white">
              Impressum
            </Link>
            <Link to="/datenschutz" className="hover:text-white">
              Datenschutzerklärung
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
