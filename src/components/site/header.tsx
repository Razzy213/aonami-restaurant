import { useEffect, useRef, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { Menu, X } from 'lucide-react'
import { restaurant } from '@/data/restaurant'
import { cn } from '@/lib/utils'

export const navItems = [
  { href: '#sushi', label: 'Sushi & Asia' },
  { href: '#bistro', label: 'Bistro & Grill' },
  { href: '#bewertungen', label: 'Bewertungen' },
  { href: '#standort', label: 'Standort' },
]

const leftNav = navItems.slice(0, 2)
const rightNav = navItems.slice(2)

/** Blendet Elemente mit der Klasse `.reveal` beim Scrollen sanft ein. */
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('.reveal:not(.is-visible)')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.08 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

export function Logo({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  return (
    <span className={cn('inline-flex', compact ? 'items-baseline' : 'flex-col items-start gap-1')}>
      <span
        className={cn(
          'font-display font-medium tracking-[0.26em]',
          compact ? 'text-xl sm:text-[1.4rem]' : 'text-2xl',
          light ? 'text-white' : 'text-ink',
        )}
      >
        {restaurant.name}
      </span>
      {!compact && (
        <span className="whitespace-nowrap text-[0.62rem] uppercase tracking-[0.28em] text-porcelain">
          Sushi · Asia Kitchen
        </span>
      )}
    </span>
  )
}

export function SiteHeader({ homeLinks = true }: { overlay?: boolean; homeLinks?: boolean }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const firstLink = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (open) firstLink.current?.focus()
  }, [open])

  const prefix = homeLinks ? '' : '/'
  const navLinkClass =
    'group relative text-[0.68rem] font-medium uppercase tracking-[0.22em] text-ink/65 transition-colors hover:text-ink'

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-all duration-500',
        scrolled || open
          ? 'border-ink/10 bg-white/92 shadow-[0_8px_30px_-24px_rgba(11,18,32,0.35)] backdrop-blur-xl'
          : 'border-ink/[0.07] bg-white/95 backdrop-blur-md',
      )}
    >
      <div className="mx-auto grid h-16 max-w-[90rem] grid-cols-[2.5rem_1fr_2.5rem] items-center px-5 md:h-[4.5rem] md:grid-cols-[1fr_auto_1fr] md:px-10">
        {/* Links: Navigation (Desktop) / Menü-Button (Mobil) */}
        <div className="flex items-center">
          <button
            type="button"
            className="-ml-2 rounded-full p-2 text-ink md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Menü schließen' : 'Menü öffnen'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>

          <nav aria-label="Speisekarte" className="hidden items-center gap-8 md:flex">
            {leftNav.map((n) => (
              <a key={n.href} href={prefix + n.href} className={navLinkClass}>
                {n.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-indigo transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>
        </div>

        {/* Mitte: Restaurantname */}
        <div className="flex justify-center">
          <Link to="/" aria-label={`${restaurant.name} – Startseite`} className="py-1 text-center">
            <Logo compact />
          </Link>
        </div>

        {/* Rechts: weitere Links & dezenter Bestellen-Button */}
        <div className="flex items-center justify-end">
          <nav aria-label="Informationen" className="hidden items-center gap-8 md:flex">
            {rightNav.map((n) => (
              <a key={n.href} href={prefix + n.href} className={navLinkClass}>
                {n.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-indigo transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <a
              href={prefix + '#bestellen'}
              className="hidden border border-ink/20 px-4 py-1.5 text-[0.65rem] font-medium uppercase tracking-[0.22em] text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white lg:inline-flex"
            >
              Bestellen
            </a>
          </nav>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile Navigation"
          className="border-t border-ink/10 bg-white/98 px-6 pb-7 pt-2 backdrop-blur-xl md:hidden"
        >
          {navItems.map((n, i) => (
            <a
              key={n.href}
              ref={i === 0 ? firstLink : undefined}
              href={prefix + n.href}
              onClick={() => setOpen(false)}
              className="block border-b border-ink/[0.07] py-4 text-center font-display text-lg tracking-[0.18em] text-ink"
            >
              {n.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
