import { ArrowUpRight } from 'lucide-react'
import { restaurant } from '@/data/restaurant'

function LieferandoLogo() {
  return (
    <div className="flex flex-col items-center gap-3" aria-hidden="true">
      <svg viewBox="0 0 104 104" className="h-14 w-14">
        <path
          d="M52 8 L10 44 C7 46.5 8.8 51 12.6 51 H20 V86 C20 91.5 24.5 96 30 96 H74 C79.5 96 84 91.5 84 86 V51 H91.4 C95.2 51 97 46.5 94 44 L52 8 Z"
          fill="#FF8000"
        />
        {/* Gabel */}
        <path
          d="M38 40 V54 C38 58 41 60.5 44 61.5 V84 C44 85.7 45.3 87 47 87 C48.7 87 50 85.7 50 84 V61.5 C53 60.5 56 58 56 54 V40 C56 38.6 54.9 37.5 53.5 37.5 C52.1 37.5 51 38.6 51 40 V51 H49.2 V40 C49.2 38.6 48.2 37.5 47 37.5 C45.8 37.5 44.8 38.6 44.8 40 V51 H43 V40 C43 38.6 41.9 37.5 40.5 37.5 C39.1 37.5 38 38.6 38 40 Z"
          fill="#FFFFFF"
        />
        {/* Messer */}
        <path
          d="M63 39 C63 38 64 37.2 65.2 37.6 C70.5 39.4 73.5 45.5 73.5 54 V62 C73.5 64.2 71.7 66 69.5 66 H68.5 V84 C68.5 85.7 67.2 87 65.5 87 C63.8 87 62.5 85.7 62.5 84 V39 Z"
          fill="#FFFFFF"
        />
      </svg>
      <span
        className="text-3xl font-extrabold tracking-[-0.03em] text-[#FF8000]"
        style={{ fontFamily: "ui-rounded, 'SF Pro Rounded', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}
      >
        lieferando
      </span>
    </div>
  )
}

function WoltLogo() {
  return (
    <div className="flex items-center justify-center" aria-hidden="true">
      <svg viewBox="0 0 248 120" className="h-20 w-44">
        <g
          fill="none"
          stroke="#009DE0"
          strokeWidth="13.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* W */}
          <path d="M18 34 C22 64 28 94 36 94 C45 94 54 60 62 42 C68 64 74 94 84 94 C95 94 106 56 114 28" />
          {/* o */}
          <path d="M142 58 C126 58 118 72 120 85 C122 96 133 101 145 96 C157 91 162 75 156 64 C152 58 146 57 142 58 Z" />
          {/* l */}
          <path d="M180 22 C176 50 172 76 173 89 C174 96 180 98 188 94" />
          {/* t */}
          <path d="M212 32 C208 56 204 78 206 90 C207 97 216 99 225 93" />
          <path d="M195 56 C206 54 220 53 230 54" />
        </g>
      </svg>
    </div>
  )
}

export function Delivery() {
  return (
    <section id="bestellen" className="bg-paper/85 pt-6 pb-20 md:pt-8 md:pb-28">
      <div className="mx-auto max-w-content px-5 md:px-8">
        <div className="border-t border-ink/[0.07] pt-16 md:pt-20">
          <div className="reveal mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-indigo">Lieferservice</p>
            <h2 className="font-display text-3xl font-medium text-ink md:text-5xl">
              Frisch zu Ihnen nach Hause
            </h2>
            <p className="mt-5 text-slate-600">
              Sushi, Ramen oder frisch vom Spieß – bestellen Sie Ihre Lieblingsgerichte bequem online über unsere
              Lieferpartner.
            </p>
          </div>

          <div className="reveal mx-auto grid max-w-3xl gap-6 sm:grid-cols-2">
            {/* Lieferando */}
            <a
              href={restaurant.delivery.lieferando}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Über Lieferando bestellen (öffnet in neuem Tab)"
              className="group flex h-full flex-col items-center justify-between rounded-[1.75rem] border-[2.5px] border-[#FF8000] bg-white px-7 py-9 text-center shadow-[0_18px_40px_-28px_rgba(255,128,0,0.45)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_26px_54px_-24px_rgba(255,128,0,0.5)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF8000]"
            >
              <div className="flex min-h-[7.5rem] flex-col items-center justify-center">
                <LieferandoLogo />
              </div>

              <p className="mt-4 text-xs leading-relaxed text-slate-500">
                Große Auswahl · Frisch zu Ihnen geliefert
              </p>

              <span className="mt-7 inline-flex w-full max-w-[17rem] items-center justify-center gap-2 whitespace-nowrap rounded-xl border-2 border-[#FF8000] bg-[#FF8000]/[0.06] px-5 py-3 text-xs font-semibold tracking-wide text-[#D96600] transition-all duration-300 group-hover:bg-[#FF8000] group-hover:text-white group-hover:shadow-[0_12px_26px_-10px_rgba(255,128,0,0.65)]">
                Jetzt liefern lassen
                <ArrowUpRight className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </a>

            {/* Wolt */}
            <a
              href={restaurant.delivery.wolt}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Über Wolt bestellen (öffnet in neuem Tab)"
              className="group flex h-full flex-col items-center justify-between rounded-[1.75rem] border-[2.5px] border-[#009DE0] bg-white px-7 py-9 text-center shadow-[0_18px_40px_-28px_rgba(0,157,224,0.45)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_26px_54px_-24px_rgba(0,157,224,0.5)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#009DE0]"
            >
              <div className="flex min-h-[7.5rem] flex-col items-center justify-center">
                <WoltLogo />
              </div>

              <p className="mt-4 text-xs leading-relaxed text-slate-500">
                Schnelle Lieferung · Live-Tracking
              </p>

              <span className="mt-7 inline-flex w-full max-w-[17rem] items-center justify-center gap-2 whitespace-nowrap rounded-xl border-2 border-[#009DE0] bg-[#009DE0]/[0.06] px-5 py-3 text-xs font-semibold tracking-wide text-[#007BB5] transition-all duration-300 group-hover:bg-[#009DE0] group-hover:text-white group-hover:shadow-[0_12px_26px_-10px_rgba(0,157,224,0.65)]">
                Jetzt liefern lassen
                <ArrowUpRight className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </a>
          </div>

          <p className="mt-6 text-center text-[0.7rem] text-slate-400">
            Demo-Verlinkung zu externen Lieferplattformen · Markennamen sind Eigentum der jeweiligen Rechteinhaber.
          </p>
        </div>
      </div>
    </section>
  )
}
