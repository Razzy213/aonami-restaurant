import { createFileRoute } from '@tanstack/react-router'
import { Flame, Fish, Leaf } from 'lucide-react'
import { asiaDishes, bistroDishes, hero, restaurant } from '@/data/restaurant'
import { SiteHeader, useReveal } from '@/components/site/header'
import { Hero } from '@/components/site/hero'
import { DishSlideshow } from '@/components/site/dish-slideshow'
import { Reviews } from '@/components/site/reviews'
import { Delivery } from '@/components/site/delivery'
import { Location } from '@/components/site/location'
import { SiteFooter } from '@/components/site/footer'
import { SectionTransition } from '@/components/site/section-transition'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  useReveal()
  return (
    <>
      <SiteHeader overlay={Boolean(hero.video)} />
      <main>
        <Hero />

        <SectionTransition from="hero" to="ink" variant={1} />

        <DishSlideshow
          id="sushi"
          eyebrow="Sushi & Asiatische Küche"
          title={
            <>
              Handgerollt. <span className="text-porcelain">Fein abgestimmt.</span>
            </>
          }
          intro="Von knusprigen Uramaki über klassische Nigiri bis zu farbenfrohen Bowls und dampfenden Ramen – unsere Sushi-Meister bereiten jedes Gericht frisch auf Bestellung zu."
          dishes={asiaDishes}
          tone="ink"
          accent="indigo"
        />

        <SectionTransition from="ink" to="white" variant={2} />

        <Interlude />

        <SectionTransition from="white" to="crimson" variant={1} />

        <DishSlideshow
          id="bistro"
          eyebrow="Bistro & Grill · Döner & Dürüm"
          title={
            <>
              Vom Spieß. <span className="text-flame">Ehrlich &amp; herzhaft.</span>
            </>
          }
          intro="Für den großen Hunger: knuspriges Fladenbrot, saftiges Fleisch vom Drehspieß, hausgemachte Saucen und frischer Salat – dazu Klassiker vom Grill."
          dishes={bistroDishes}
          tone="crimson"
          accent="flame"
          reverse
        />

        <SectionTransition from="crimson" to="paper" variant={2} />

        <Reviews />
        <Delivery />
        <Location />

        <SectionTransition from="location" to="footer" variant={2} />
      </main>
      <SiteFooter />
    </>
  )
}

const pillars = [
  {
    Icon: Fish,
    title: 'Täglich frischer Fisch',
    text: 'Lachs, Thunfisch und Garnelen in Sushi-Qualität – sorgfältig ausgewählt und sofort verarbeitet.',
  },
  {
    Icon: Flame,
    title: 'Wok & Grill',
    text: 'Hohe Hitze, kurze Garzeit: So bleiben Gemüse knackig und Fleisch herrlich saftig.',
  },
  {
    Icon: Leaf,
    title: 'Für jeden Geschmack',
    text: 'Vegetarische Rollen, vegane Bowls und Bistro-Klassiker – bei uns findet die ganze Familie ihr Lieblingsgericht.',
  },
]

function Interlude() {
  return (
    <section className="bg-white/80 py-16 md:py-20">
      <div className="mx-auto max-w-content px-5 md:px-8">
        <div className="reveal mx-auto max-w-3xl text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-indigo">Unsere Küche</p>
          <h2 className="font-display text-3xl leading-tight font-medium text-ink md:text-5xl">
            Zwei Küchen. <span className="text-indigo">Ein Ort.</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            Bei {restaurant.name} muss sich niemand entscheiden: Japanische Präzision und die herzhafte Bistro-Tradition
            teilen sich bei uns eine Küche – und denselben Anspruch an Frische.
          </p>
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {pillars.map(({ Icon, title, text }) => (
            <div key={title} className="reveal rounded-[1.75rem] border border-black/5 bg-paper p-8">
              <span className="flex size-12 items-center justify-center rounded-full bg-ink text-porcelain">
                <Icon className="size-5" />
              </span>
              <h3 className="mt-6 font-display text-xl font-medium text-ink">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
