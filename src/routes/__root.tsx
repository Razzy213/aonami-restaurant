import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'

import { Toaster } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import { NotFoundPage } from '@/components/error-pages'
import { WagasaBackdrop } from '@/components/site/wagasa-backdrop'

import '@fontsource-variable/manrope'
import '@fontsource/shippori-mincho/500.css'
import '@fontsource/shippori-mincho/700.css'
import '../styles.css'

const siteName = 'AONAMI Sushi & Asia Kitchen – Restaurant Showcase'
const siteDescription =
  'AONAMI Sushi & Asia Kitchen (Portfolio-Konzept): handgerolltes Sushi, warme asiatische Küche und herzhafte Bistro-Klassiker vom Spieß.'

export const Route = createRootRoute({
  head: () => ({
    links: [
      {
        rel: 'icon',
        type: 'image/svg+xml',
        href: '/img/aonami-logo.svg',
      },
      {
        rel: 'preconnect',
        href: 'https://api.fontshare.com',
        crossOrigin: 'anonymous',
      },
      {
        rel: 'stylesheet',
        href: 'https://api.fontshare.com/v2/css?f[]=panchang@200..800&f[]=bevellier@100..900&display=swap',
      },
    ],
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: siteName,
      },
      {
        name: 'description',
        content: siteDescription,
      },
      {
        property: 'og:title',
        content: siteName,
      },
      {
        property: 'og:description',
        content: siteDescription,
      },
      {
        property: 'og:type',
        content: 'website',
      },
      { name: 'theme-color', content: '#ffffff' },
      {
        name: 'twitter:card',
        content: 'summary_large_image',
      },
    ],
  }),
  shellComponent: RootDocument,
  notFoundComponent: NotFoundPage,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script
          // Läuft vor dem ersten Rendern: aktiviert Scroll-Einblendungen.
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('reveal-on')",
          }}
        />
      </head>
      <body>
        <WagasaBackdrop />
        <TooltipProvider>{children}</TooltipProvider>
        <Toaster />
        <Scripts />
      </body>
    </html>
  )
}
