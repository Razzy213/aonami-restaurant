/**
 * Zentrale Demo-Inhalte für das Portfolio-Projekt „AONAMI Sushi & Asia Kitchen“.
 *
 * Hinweis: Alle Restaurantdaten, Adressen, Telefonnummern, Preise und
 * Kundenbewertungen sind frei erfunden und dienen ausschließlich als
 * gestalterisches Portfolio- und Demonstrationsbeispiel.
 */

/** Liefert eine optimierte Bild-URL über das Netlify Image CDN. */
export function img(file: string, width: number, quality = 78) {
  return `/.netlify/images?url=/img/${file}&w=${width}&q=${quality}&fm=webp`
}

export const restaurant = {
  name: 'AONAMI',
  fullName: 'AONAMI Sushi & Asia Kitchen',
  street: 'Musterstraße 42',
  zip: '10115',
  city: 'Berlin',
  district: 'Mitte',
  phone: '+49 30 0000000',
  phoneHref: 'tel:+4930000000',
  email: 'kontakt@aonami-demo.example',
  mapsQuery: '10115 Berlin, Deutschland',
  social: {
    instagram: 'https://www.instagram.com/',
    facebook: 'https://www.facebook.com/',
    tiktok: 'https://www.tiktok.com/',
  },
  delivery: {
    lieferando: 'https://www.lieferando.de/',
    wolt: 'https://wolt.com/de/deu',
  },
}

export const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
  restaurant.mapsQuery,
)}&z=14&output=embed`

export const mapsRouteUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  restaurant.mapsQuery,
)}`

export const openingHours: Array<{ days: string; hours: string; dayIdx: number[] }> = [
  { days: 'Montag – Donnerstag', hours: '11:30 – 22:00', dayIdx: [1, 2, 3, 4] },
  { days: 'Freitag & Samstag', hours: '11:30 – 23:00', dayIdx: [5, 6] },
  { days: 'Sonntag & Feiertage', hours: '12:00 – 21:30', dayIdx: [0] },
]

/**
 * Optionale Hero-Video-Konfiguration.
 * Sobald ein Video unter `public/video/` hinterlegt und hier eingetragen wird,
 * wechselt der Hero-Banner automatisch in den Video-Modus mit sanftem Loop-Dimmer.
 *
 * Beispiel:
 *   video: { src: '/video/kitchen-reel.mp4', poster: '/img/hero-sushi.png', playbackRate: 1.25 }
 */
export const hero: {
  video: null | { src: string; poster?: string; playbackRate?: number }
} = {
  video: null,
}

export type Dish = {
  name: string
  jp?: string
  category: string
  description: string
  price: string
  image: string
  tags?: string[]
}

export const asiaDishes: Dish[] = [
  {
    name: 'Crunchy Salmon Uramaki',
    jp: '裏巻き',
    category: 'Sushi-Rollen',
    description:
      'Inside-out Rolle mit Lachs, Avocado und Gurke, verfeinert mit Sesam, Tobiko und hausgemachter Spicy Mayo.',
    price: '9,90 €',
    image: 'sushi-rolls.png',
    tags: ['8 Stück', 'Bestseller'],
  },
  {
    name: 'Nigiri Selection',
    jp: '握り',
    category: 'Nigiri',
    description:
      'Handgeformte Nigiri mit Lachs, Thunfisch, Ebi und gegrilltem Aal mit süßer Unagi-Sauce.',
    price: '13,50 €',
    image: 'nigiri.png',
    tags: ['6 Stück'],
  },
  {
    name: 'Salmon Poke Bowl',
    jp: 'ポケ',
    category: 'Bowls',
    description:
      'Sushi-Reis mit mariniertem Lachs, Edamame, Avocado, Mango, Rotkohl, Wakame und Sesam-Dressing.',
    price: '12,90 €',
    image: 'poke-bowl.png',
    tags: ['Frisch', 'Glutenarm'],
  },
  {
    name: 'Tonkotsu Ramen',
    jp: 'ラーメン',
    category: 'Warme Küche',
    description:
      'Kräftige, stundenlang gezogene Brühe mit Weizennudeln, Chashu, mariniertem Ei, Nori und Frühlingszwiebeln.',
    price: '13,90 €',
    image: 'ramen.png',
    tags: ['Hausgemacht'],
  },
  {
    name: 'Yaki Udon mit Hähnchen',
    jp: '焼きうどん',
    category: 'Wok',
    description:
      'Im Wok geschwenkte Udon-Nudeln mit zartem Hähnchen, knackigem Gemüse und Sesam.',
    price: '11,90 €',
    image: 'wok.png',
  },
  {
    name: 'Gyoza',
    jp: '餃子',
    category: 'Vorspeisen',
    description:
      'Knusprig gebratene Teigtaschen mit Hähnchen- oder Gemüsefüllung, serviert mit Ponzu-Dip.',
    price: '6,50 €',
    image: 'gyoza.png',
    tags: ['6 Stück', 'Vegetarisch möglich'],
  },
]

export const bistroDishes: Dish[] = [
  {
    name: 'Döner im Fladenbrot',
    category: 'Döner',
    description:
      'Knusprig getoastetes Sesam-Fladenbrot, saftiges Fleisch vom Spieß, frischer Salat, Rotkohl und Kräuter-Knoblauchsauce.',
    price: '7,50 €',
    image: 'doener.png',
    tags: ['Klassiker'],
  },
  {
    name: 'Dürüm',
    category: 'Dürüm',
    description:
      'Dünnes Yufka-Brot, eng gerollt mit Dönerfleisch, Salat, Tomate und Sauce nach Wahl – perfekt für unterwegs.',
    price: '8,50 €',
    image: 'duerum.png',
    tags: ['Beliebt'],
  },
  {
    name: 'Dönerteller',
    category: 'Teller',
    description:
      'Großzügige Portion Dönerfleisch mit Pommes oder Reis, gemischtem Salat und Joghurt-Knoblauchsauce.',
    price: '12,50 €',
    image: 'doener-teller.png',
  },
  {
    name: 'Lahmacun',
    category: 'Bistro',
    description:
      'Hauchdünner Teigfladen mit würzigem Hackfleisch, gerollt mit Salat und einem Spritzer Zitrone.',
    price: '6,00 €',
    image: 'lahmacun.png',
  },
  {
    name: 'Hähnchen-Grillspieß',
    category: 'Grill',
    description:
      'Marinierte Hähnchenspieße vom Grill mit Reis, gegrilltem Gemüse und frischen Kräutern.',
    price: '13,50 €',
    image: 'grill-spiess.png',
    tags: ['Vom Grill'],
  },
]

export type Review = {
  author: string
  initials: string
  date: string
  rating: number
  short: string
  text: string
  dish: string
  photo: string
}

export const reviews: Review[] = [
  {
    author: 'Elena S.',
    initials: 'ES',
    date: 'Oktober 2026',
    rating: 5,
    short: 'Das frischeste Sushi im Viertel.',
    text: 'Wir bestellen regelmäßig zum Feierabend. Die Crunchy Salmon Rolls sind unglaublich frisch, der Reis perfekt abgeschmeckt und alles kommt liebevoll angerichtet an.',
    dish: 'Sushi-Box für zwei',
    photo: 'review-1.png',
  },
  {
    author: 'Jonas W.',
    initials: 'JW',
    date: 'September 2026',
    rating: 5,
    short: 'Sushi und Döner unter einem Dach – genial.',
    text: 'Endlich muss sich niemand mehr entscheiden: Eine Seite wählt feines Sushi, die andere den knusprigen Döner vom Spieß mit hausgemachter Kräutersauce.',
    dish: 'Döner & Pommes',
    photo: 'review-2.png',
  },
  {
    author: 'Hana T.',
    initials: 'HT',
    date: 'August 2026',
    rating: 5,
    short: 'Ramen wie in einer kleinen Izakaya.',
    text: 'Die Brühe ist kräftig und schmeckt nach echter Handarbeit. Dazu knusprige Gyoza und Maki – ein rundum stimmiger Abend in entspannter Atmosphäre.',
    dish: 'Tonkotsu Ramen & Maki',
    photo: 'review-3.png',
  },
]
