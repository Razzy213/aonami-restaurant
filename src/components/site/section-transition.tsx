type Surface = 'hero' | 'white' | 'location' | 'paper' | 'ink' | 'night' | 'crimson' | 'footer'

const FROM_COLORS: Record<Surface, string> = {
  hero: 'rgb(255 255 255 / 0.75)',
  white: 'rgb(255 255 255 / 0.8)',
  location: 'rgb(255 255 255 / 0.85)',
  paper: 'rgb(244 247 251 / 0.85)',
  ink: 'rgb(11 18 32 / 0.92)',
  night: 'rgb(17 27 46 / 0.92)',
  crimson: 'rgb(215 51 42 / 0.92)',
  footer: 'rgb(11 18 32 / 0.95)',
}

const WAVE_ASSETS: Partial<Record<Surface, string>> = {
  ink: '/img/waves/to-ink.webp?v=2',
  night: '/img/waves/to-night.webp?v=2',
  crimson: '/img/waves/flame-to-crimson.webp',
  footer: '/img/waves/to-footer.webp?v=2',
  white: '/img/waves/to-white.webp?v=2',
  paper: '/img/waves/to-paper.webp?v=2',
}

const X_OFFSETS: Record<1 | 2 | 3, string> = {
  1: '0%',
  2: '37%',
  3: '68%',
}

/**
 * Japanischer Wellen- bzw. Flammen-Übergang zwischen Sektionen:
 *  - Sushi & Asia / Footer: himmelblaue Ukiyo-e Wellen mit dunkelblauer Kontur
 *  - Bistro & Grill (helles Rot): wellenartig geschwungene japanische Flammen
 *
 * Oben zeigt der transparente Bereich exakt Farbe & Transparenz der oberen
 * Sektion (so bleiben auch die Wagasa-Schirme sichtbar); unten verschmelzen
 * Wellen bzw. Flammen nahtlos mit der unteren Sektion.
 */
export function SectionTransition({
  from,
  to,
  variant = 1,
}: {
  from: Surface
  to: Surface
  variant?: 1 | 2 | 3
}) {
  const isFlame = from === 'crimson' || to === 'crimson'
  const waveSrc =
    from === 'crimson' && to === 'paper'
      ? '/img/waves/flame-to-paper.webp'
      : (WAVE_ASSETS[to] ?? '/img/waves/to-ink.webp?v=2')
  const skyColor = FROM_COLORS[from]
  const skyFade = isFlame ? '56%, transparent 72%' : '48%, transparent 66%'

  return (
    <div aria-hidden="true" className="wave-transition">
      {/* Hintergrund für den freien Bereich über den Kämmen (endet hinter dem deckenden Wellen-/Flammenkörper) */}
      <div
        className="wave-transition__sky"
        style={{
          backgroundImage: `linear-gradient(to bottom, ${skyColor} 0%, ${skyColor} ${skyFade})`,
        }}
      />
      {/* Nahtlos gekachelte japanische Wellen- oder Flammenkämme */}
      <div
        className="wave-transition__art"
        style={{
          backgroundImage: `url(${waveSrc})`,
          backgroundPositionX: X_OFFSETS[variant],
        }}
      />
    </div>
  )
}
