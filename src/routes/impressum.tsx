import { createFileRoute } from '@tanstack/react-router'
import { LegalPage } from '@/components/site/legal-page'
import { restaurant } from '@/data/restaurant'

export const Route = createFileRoute('/impressum')({
  head: () => ({
    meta: [{ title: `Impressum – ${restaurant.fullName} (Demo)` }],
  }),
  component: Impressum,
})

function Impressum() {
  return (
    <LegalPage title="Impressum & Hinweise">
      <div className="rounded-2xl border border-indigo/20 bg-paper p-6 text-sm text-ink">
        <p className="font-semibold text-indigo">Hinweis: Fiktives Portfolio- &amp; Demoprojekt</p>
        <p className="mt-2 text-slate-600">
          Diese Webseite ist ein nicht-kommerzielles Design- und Entwicklungsprojekt zur Demonstration moderner
          Webtechnologien. Das dargestellte Restaurant <strong>{restaurant.fullName}</strong> existiert nicht. Es besteht
          keinerlei Verbindung zu realen Gastronomiebetrieben, und es werden weder Speisen noch Dienstleistungen
          angeboten oder verkauft.
        </p>
      </div>

      <h2>Projektverantwortung</h2>
      <p>
        Konzept, Gestaltung &amp; Umsetzung: Portfolio-Projekt (GitHub:{' '}
        <a href="https://github.com/Razzy213" target="_blank" rel="noopener noreferrer">
          @Razzy213
        </a>
        )
        <br />
        Fiktive Beispieladresse: {restaurant.street}, {restaurant.zip} {restaurant.city}
        <br />
        Beispiel-E-Mail: <a href={`mailto:${restaurant.email}`}>{restaurant.email}</a>
      </p>

      <h2>Fiktive Inhalte &amp; Platzhalterdaten</h2>
      <p>
        Sämtliche Angaben auf dieser Webseite – einschließlich Restaurantname, Adresse, Öffnungszeiten, Telefonnummer,
        Gerichte, Beispielpreise und Gästebewertungen – sind frei erfunden und dienen ausschließlich der visuellen
        Demonstration.
      </p>

      <h2>Urheberrecht &amp; Lizenzen</h2>
      <ul>
        <li>
          <strong>Quellcode &amp; Layout:</strong> Veröffentlicht unter der MIT-Lizenz. Eigene Grafiken (AONAMI-Emblem,
          japanische Wellen- und Flammenübergänge) wurden speziell für dieses Projekt erstellt.
        </li>
        <li>
          <strong>Schriftarten:</strong> <em>Panchang</em> und <em>Bevellier</em> werden über die offizielle
          Fontshare-API (ITF Free Font License, Indian Type Foundry) geladen. <em>Manrope</em> und{' '}
          <em>Shippori Mincho</em> werden über Fontsource unter der SIL Open Font License (OFL 1.1) eingebunden.
        </li>
        <li>
          <strong>Icons:</strong> UI-Icons stammen aus{' '}
          <a href="https://lucide.dev/" target="_blank" rel="noopener noreferrer">
            Lucide
          </a>{' '}
          (ISC-Lizenz).
        </li>
      </ul>

      <h2>Markenrechte &amp; externe Links</h2>
      <p>
        Auf dieser Seite genannte externe Lieferplattformen (z. B. Lieferando, Wolt) sowie verlinkte soziale Netzwerke
        dienen ausschließlich als gestalterische Demo-Verlinkungen auf die jeweilige Hauptseite. Alle genannten
        Markennamen, Logos und Warenzeichen sind Eigentum ihrer jeweiligen Rechteinhaber. Es besteht keinerlei
        Partnerschaft, Sponsoring oder offizielle Verbindung zu diesen Anbietern.
      </p>

      <h2>Haftungsausschluss</h2>
      <p>
        Für die Inhalte externer verlinkter Seiten sind ausschließlich deren jeweilige Betreiber verantwortlich. Da es
        sich um eine rein private Portfolio-Demonstration ohne geschäftliches Angebot handelt, übernehmen wir keine
        Gewähr für die Aktualität oder Vollständigkeit der Beispieldaten.
      </p>
    </LegalPage>
  )
}
