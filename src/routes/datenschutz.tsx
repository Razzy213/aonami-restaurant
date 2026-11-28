import { createFileRoute } from '@tanstack/react-router'
import { LegalPage } from '@/components/site/legal-page'
import { restaurant } from '@/data/restaurant'

export const Route = createFileRoute('/datenschutz')({
  head: () => ({
    meta: [{ title: `Datenschutzerklärung – ${restaurant.fullName} (Demo)` }],
  }),
  component: Datenschutz,
})

function Datenschutz() {
  return (
    <LegalPage title="Datenschutzerklärung">
      <p>
        Diese Webseite ist ein nicht-kommerzielles Portfolio- und Demonstrationsprojekt für das fiktive Restaurant{' '}
        <strong>{restaurant.fullName}</strong>. Nachfolgend informieren wir transparent darüber, welche technischen
        Daten beim Aufruf dieser Demo verarbeitet werden.
      </p>

      <h2>1. Kein Tracking, keine Marketing-Cookies</h2>
      <p>
        Diese Demo verwendet weder Analyse-Tools noch Werbe- oder Tracking-Cookies. Es werden keine personenbezogenen
        Nutzerprofile erstellt und keine Formulareingaben serverseitig gespeichert.
      </p>

      <h2>2. Webfonts über die Fontshare-API &amp; lokale Schriften</h2>
      <p>
        Die Display-Schriften <em>Panchang</em> und <em>Bevellier</em> werden über die offizielle API von Fontshare
        (Indian Type Foundry, <code>api.fontshare.com</code>) geladen. Dabei übermittelt Ihr Browser aus technischen
        Gründen Ihre IP-Adresse an den Fontshare-Server. Die Fallback-Schriften <em>Manrope</em> und{' '}
        <em>Shippori Mincho</em> werden lokal mit der Anwendung ausgeliefert.
      </p>

      <h2>3. Lokaler Speicher Ihres Browsers (Local Storage)</h2>
      <p>
        Im lokalen Speicher Ihres Browsers (<code>localStorage</code>) wird ausschließlich gespeichert, ob Sie der
        Anzeige der eingebetteten Beispielkarte von Google Maps dauerhaft zugestimmt haben (Schlüssel:{' '}
        <code>aonami-maps-consent</code>). Sie können diesen Eintrag jederzeit in den Einstellungen Ihres Browsers
        löschen.
      </p>

      <h2>4. Google Maps (Zwei-Klick-Lösung)</h2>
      <p>
        Im Standort-Bereich kann zu Demonstrationszwecken eine Beispielkarte von Google Maps geladen werden. Die Karte
        wird erst nach einem aktiven Klick auf „Karte laden“ bzw. „Immer laden“ eingebunden. Erst ab diesem Zeitpunkt
        baut Ihr Browser eine Verbindung zu Servern der Google Ireland Limited (bzw. Google LLC) auf. Weitere
        Informationen finden Sie in der{' '}
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
          Datenschutzerklärung von Google
        </a>
        .
      </p>

      <h2>5. Externe Links</h2>
      <p>
        Verlinkungen zu externen Plattformen (z. B. Lieferdienste oder soziale Netzwerke) sind einfache Hyperlinks ohne
        eingebettete Tracking-Skripte. Daten werden erst übertragen, wenn Sie einen Link aktiv anklicken.
      </p>

      <h2>6. Hinweise für eigene Produktivnutzung</h2>
      <p>
        Sollte dieses Template für eine produktive Webseite angepasst werden, müssen Impressum, Datenschutzerklärung,
        Hosting-Angaben sowie eine etwaige lokale Schriftarten-Lizenzierung eigenverantwortlich ergänzt und rechtlich
        geprüft werden.
      </p>
    </LegalPage>
  )
}
