import { site } from '../lib/site.js'

export default function Hero() {
  const headline = site.content.heroHeadline || 'Technology that\nmoves you\nforward.'
  const lines = headline.split(/\r?\n/).map((line) => line.trim()).filter(Boolean)

  return (
    <section className="landing-hero" aria-label="Rekdot introduction">
      <div className="landing-hero__atmosphere" aria-hidden="true" />
      <div className="landing-hero__content">
        <p className="landing-hero__brand">REKDOT</p>
        <h1 className="landing-hero__headline">
          {lines.map((line, index) => (
            <span
              className={index === lines.length - 1 ? 'landing-hero__line landing-hero__line--accent' : 'landing-hero__line'}
              key={index}
            >
              {line}
            </span>
          ))}
        </h1>
      </div>
    </section>
  )
}
