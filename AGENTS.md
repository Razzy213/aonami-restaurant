# AGENTS.md

Developer & agent reference for the **AONAMI Sushi & Asia Kitchen** portfolio restaurant showcase.

## Project Overview

A fictional German-language restaurant showcase (**AONAMI Sushi & Asia Kitchen**, Musterstraße 42, 10115 Berlin) featuring a landing page (`/`) and two legal/demo notice pages (`/impressum`, `/datenschutz`). All content is static and centralized in `src/data/restaurant.ts`.

Page flow on `/`: fixed editorial header → full-width cinema hero banner + overlapping circular AONAMI crest & brand lockup → crisp Japanese Ukiyo-e blue wave transition → Sushi & Asia Kitchen dark navy slideshow → blue-to-white wave transition → "Zwei Küchen. Ein Ort." interlude → flame wave transition → fiery crimson Bistro & Grill (Döner/Dürüm) slideshow → golden flame-to-paper transition → expandable guest reviews with metallic gold 5-star badges → Lieferando & Wolt delivery demo cards → location/hours with two-click GDPR Google Maps embed → blue wave transition → footer.

A scroll-driven `WagasaBackdrop` renders two lotus umbrellas pinned to the left and right viewport edges that counter-rotate smoothly on scroll.

### Tech Stack

| Layer      | Technology                                                                 |
| ---------- | -------------------------------------------------------------------------- |
| Framework  | TanStack Start (React 19, TanStack Router)                                 |
| Styling    | Tailwind CSS 4, design tokens & animations in `src/styles.css`             |
| Typography | Fontshare API (`Panchang`, `Bevellier`) + self-hosted `Manrope` / `Shippori Mincho` |
| Imagery    | Optimized via Netlify Image CDN (`img()` helper) + custom WebP transitions & SVG crest |
| Icons      | `lucide-react` + custom brand/seal inline SVGs                             |
| Deployment | Netlify via `@netlify/vite-plugin-tanstack-start`                          |

## Directory Structure

```
├── public/img/
│   ├── aonami-logo.svg          # Original AONAMI circular wave-and-sun SVG crest
│   ├── wagasa.webp              # Lotus umbrella backdrop asset
│   ├── waves/                   # Seamless Ukiyo-e blue wave & flame transition tiles
│   └── *.png                    # Dish, hero, and review photography
├── src/
│   ├── data/restaurant.ts       # Centralized fictional brand, menu, reviews & delivery demo URLs
│   ├── components/site/
│   │   ├── wagasa-backdrop.tsx  # Fixed scroll-rotating side Wagasa umbrellas
│   │   ├── header.tsx           # Editorial centered header, mobile nav, useReveal() hook
│   │   ├── hero.tsx             # Cinema banner + circular crest medallion + video-ready stage
│   │   ├── section-transition.tsx # Seamless Japanese Ukiyo-e wave & flame transitions
│   │   ├── dish-slideshow.tsx   # Reusable carousel (dark navy Panchang / crimson Bevellier)
│   │   ├── reviews.tsx          # Expandable review cards with animated metallic gold stars
│   │   ├── delivery.tsx         # Lieferando & Wolt demo order cards
│   │   ├── location.tsx         # Opening hours (today highlighted) + two-click Google Maps
│   │   ├── footer.tsx           # Brand mark, contact, hours, legal links
│   │   └── legal-page.tsx       # Shared layout for Impressum & Datenschutz
│   ├── routes/
│   │   ├── __root.tsx           # Root HTML, metadata, Fontshare links, WagasaBackdrop
│   │   ├── index.tsx            # Main landing page composition
│   │   ├── impressum.tsx        # Fictional portfolio / license / trademark notice
│   │   └── datenschutz.tsx      # Transparent demo privacy notice
│   └── styles.css               # Palette tokens, wagasa geometry, gold star glint, transitions
```

## Development Commands

```bash
npm install
npm run dev          # Start Vite dev server on http://localhost:3000/
npm run typecheck    # Strict TypeScript check
npm run test         # Run Vitest unit & SSR test suite
npm run build        # Production client + SSR build
npm run lint         # ESLint check
npm run format:check # Prettier check
```

## Notes

- **Vite dev config:** Netlify local edge-function emulation is disabled in `vite.config.ts` (`edgeFunctions: { enabled: false }`) for smooth local development; image CDN emulation remains active.
- **License safety:** Proprietary Fontshare font files are excluded via `.gitignore` and loaded through the official Fontshare API in `__root.tsx` in compliance with the ITF Free Font License.
