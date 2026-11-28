import { Link } from '@tanstack/react-router'
import { ArrowLeft } from 'lucide-react'
import { SiteHeader } from './header'
import { SiteFooter } from './footer'
import { SectionTransition } from './section-transition'

export function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <SiteHeader homeLinks={false} />
      <main className="bg-white/85 pt-32 pb-16">
        <div className="mx-auto max-w-reading px-5">
          <Link to="/" className="mb-10 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-ink">
            <ArrowLeft className="size-4" /> Zurück zur Startseite
          </Link>
          <h1 className="font-display text-3xl font-medium text-ink md:text-5xl">{title}</h1>
          <div className="legal mt-10 space-y-4 text-[0.95rem] leading-relaxed text-slate-700 [&_a]:text-indigo [&_a]:underline [&_a]:underline-offset-2 [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-medium [&_h2]:text-ink [&_h3]:mt-6 [&_h3]:font-semibold [&_h3]:text-ink [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5">
            {children}
          </div>
        </div>
      </main>
      <SectionTransition from="location" to="footer" />
      <SiteFooter />
    </>
  )
}
