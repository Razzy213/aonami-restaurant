<div align="center">
  <img src="public/img/aonami-logo.webp" alt="AONAMI Logo" width="120" height="120" />
  <h1>AONAMI — Sushi, Asia Kitchen &amp; Flame-Grilled Bistro</h1>
  <p>
    <strong>An editorial dual-cuisine restaurant showcase built with React 19, TanStack Start &amp; Tailwind CSS 4.</strong>
  </p>
  <p>
    <img src="https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white" alt="React 19" />
    <img src="https://img.shields.io/badge/TanStack_Start-SSR-FF4154?style=flat-square" alt="TanStack Start" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
    <img src="https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/License-MIT-0B1220?style=flat-square" alt="MIT License" />
  </p>
</div>

---

> **Disclaimer:** **AONAMI Sushi & Asia Kitchen** (`Musterstraße 42, 10115 Berlin`) is a **100% fictional portfolio & design showcase**. All brand details, addresses, contact details, prices, and customer reviews are invented placeholders created solely for demonstration purposes.

---

## Preview

### 1. Editorial Hero, Original Wave Crest & Ukiyo-e Wave Transition
![AONAMI Editorial Hero Showcase](docs/preview-01-hero.jpg)

### 2. Sushi & Asia Kitchen (Deep Navy, Panchang Type & Blue Wave Borders)
![AONAMI Sushi & Asia Kitchen Showcase](docs/preview-02-sushi.jpg)

### 3. Dual-Kitchen Interlude ("Zwei Küchen. Ein Ort.") & Wave-to-Flame Contrast
![AONAMI Kitchen Interlude Showcase](docs/preview-03-interlude.jpg)

### 4. Flame-Grilled Bistro & Grill (Fiery Crimson, Bold Bevellier Type & Flame Waves)
![AONAMI Bistro & Grill Flame Showcase](docs/preview-04-bistro.jpg)

### 5. Expandable Guest Reviews with Metallic Gold 5-Star Badges
![AONAMI Guest Reviews Showcase](docs/preview-05-reviews.jpg)

### 6. Online Ordering Integration (Lieferando & Wolt Demo Cards)
![AONAMI Delivery Partners Showcase](docs/preview-06-delivery.jpg)

### 7. Opening Hours, Interactive Google Maps & Wave Divider
![AONAMI Location & Map Showcase](docs/preview-07-location.jpg)

---

## Design & Feature Highlights

- **Original Brand Identity (`AONAMI` · 青波 "Blue Wave")** — Custom circular Japanese vermilion crest emblem (`public/img/aonami-logo.webp`) bridging the cinema-ready hero banner into the clean white editorial opening, paired with matching browser favicon and footer lockup.
- **Scroll-Driven Wagasa Backdrop** — Two fixed Japanese lotus umbrellas (`WagasaBackdrop`) framed along the left and right edges of the viewport that smoothly counter-rotate as you scroll up and down (`--wagasa-spin`), subtly peeking through translucent sections.
- **Crisp Japanese Ukiyo-e Wave & Flame Section Transitions** — Seamless horizontally tiled woodblock-style borders with sharp ink outlines and zero bottom blur:
  - **Sky-blue & indigo ocean waves** separating light sections from the deep navy **Sushi & Asia Kitchen** and **Footer**.
  - **Stylized Japanese flame waves** framing the warm crimson **Bistro & Grill (Döner & Dürüm)** section.
- **Intentional Culinary Typography Pairing**:
  - **Panchang** (wide, sleek geometric display) for the refined Sushi & Asia experience and editorial headings.
  - **Bevellier** (heavy, bold beveled sans-serif) exclusively for the hearty crimson Bistro & Grill section.
- **Interactive Dish Carousels** — Dual slideshows supporting autoplay (auto-paused on hover, focus, off-screen, or `prefers-reduced-motion`), keyboard arrows, touch swipe, progress bar, and thumbnail strip.
- **Expandable Guest Reviews with Metallic Gold Stars** — Hover/click accordion cards revealing full customer quotes, dish photography, and shimmering animated 5-star gold SVG badges.
- **Delivery Partner Section** — Clean, balanced demo cards linking out to delivery platforms (Lieferando & Wolt).
- **Privacy-First Two-Click Google Maps & Opening Hours** — Automatically highlights today's opening hours and only loads the embedded Google Map after explicit user click (`localStorage['aonami-maps-consent']`), with zero tracking cookies.
- **Video-Ready Hero Stage** — Drop a video into `public/video/` and set `hero.video` in `src/data/restaurant.ts` to activate a looping full-bleed cinema hero with end-of-loop dimmer automatically.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| **Framework** | [TanStack Start](https://tanstack.com/start) (React 19, TanStack Router, SSR) |
| **Styling** | [Tailwind CSS 4](https://tailwindcss.com/) + custom CSS design tokens & keyframes |
| **Typography** | [Fontshare API](https://www.fontshare.com/) (`Panchang`, `Bevellier`) + self-hosted [Fontsource](https://fontsource.org/) (`Manrope`, `Shippori Mincho`) |
| **Icons** | [Lucide React](https://lucide.dev/) + custom inline brand SVGs |
| **Image Optimization** | Netlify Image CDN helper (`img()` in `src/data/restaurant.ts`) + WebP transitions |
| **Testing & Quality** | TypeScript (strict), ESLint 10 (React Hooks), Prettier, Vitest + Testing Library |

---

## Quick Start

Requires **Node.js 22.13+** (or Node 24 / 26+).

```bash
# 1. Clone the repository
git clone https://github.com/Razzy213/aonami-restaurant.git
cd aonami-restaurant

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open **[http://localhost:3000](http://localhost:3000)** in your browser.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite dev server on port `3000` |
| `npm run build` | Build client & SSR production bundles |
| `npm run typecheck` | Run strict `tsc --noEmit` check |
| `npm run lint` | Run ESLint across the codebase |
| `npm test` | Run Vitest unit & SSR test suite |
| `npm run format:check` | Verify Prettier formatting |

---

## Project Structure

```text
├── docs/                        # README showcase screenshots & pattern docs
├── public/img/
│   ├── aonami-logo.webp         # Original AONAMI circular wave-and-sun emblem
│   ├── wagasa.webp              # Side lotus umbrella backdrop asset
│   ├── waves/                   # Seamless Ukiyo-e blue wave & flame transition WebPs
│   └── *.png                    # Dish, hero & review photography
├── src/
│   ├── data/restaurant.ts       # Single source of truth for demo copy, menu, hours & URLs
│   ├── components/site/
│   │   ├── wagasa-backdrop.tsx  # Fixed scroll-rotating side Wagasa umbrellas
│   │   ├── header.tsx           # Centered editorial navigation + mobile drawer
│   │   ├── hero.tsx             # Cinema banner, overlapping logo medallion & video stage
│   │   ├── section-transition.tsx # Ukiyo-e wave & flame dividers
│   │   ├── dish-slideshow.tsx   # Reusable dual-tone dish carousel
│   │   ├── reviews.tsx          # Expandable review cards with shimmering gold stars
│   │   ├── delivery.tsx         # Delivery service demo cards
│   │   ├── location.tsx         # Live day-highlighted hours + two-click Google Maps
│   │   ├── footer.tsx           # Brand mark, contact, hours & legal links
│   │   └── legal-page.tsx       # Shared layout for /impressum & /datenschutz
│   ├── routes/
│   │   ├── __root.tsx           # HTML shell, SEO meta, Fontshare links & WagasaBackdrop
│   │   ├── index.tsx            # Main landing page
│   │   ├── impressum.tsx        # Fictional portfolio / license / trademark notice
│   │   └── datenschutz.tsx      # Transparent demo privacy notice
│   └── styles.css               # Design tokens, Wagasa geometry & animations
```

---

## Credits, Licenses & Legal Notice

- **Source Code:** Released under the [MIT License](LICENSE).
- **Fonts:** *Panchang* and *Bevellier* are loaded via the official [Fontshare](https://www.fontshare.com/) API under the ITF Free Font License (Indian Type Foundry); no proprietary font binaries are redistributed in this repository. *Manrope* and *Shippori Mincho* are bundled under the SIL Open Font License (OFL 1.1).
- **Third-Party Trademarks:** External delivery service names and example links (*Lieferando*, *Wolt*) are shown solely for UI portfolio demonstration. All trademarks belong to their respective owners, with no affiliation or endorsement implied.
