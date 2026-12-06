import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { site } from '../lib/site.js'

const FALLBACK_WORDS = ['Faster.', 'Smarter.', 'Sharper.', 'Next-gen.', 'Always connected.']

function ArrowUpRight() {
  return (
    <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none">
      <path d="M7 17 17 7M7 7h10v10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function HeroArtwork() {
  return (
    <div className="rekdot-hero-art" aria-label="Rekdot technology product showcase">
      <img
        className="rekdot-hero-art__image"
        src="https://res.cloudinary.com/tiowm2qm/image/upload/v1796528519/Technology_That_Moves_You_Forward.png"
        alt="A cinematic floating showcase of modern technology products"
        fetchPriority="high"
        decoding="async"
      />
    </div>
  )
}

export default function Hero() {
  const words = Array.isArray(site.content.rotatingWords) && site.content.rotatingWords.length
    ? site.content.rotatingWords
    : FALLBACK_WORDS
  const [wordIndex, setWordIndex] = useState(0)
  const word = words[wordIndex % words.length]
  const whatsapp = site.store.whatsapp || '2348123590484'

  useEffect(() => {
    if (words.length < 2) return undefined
    const timer = window.setInterval(() => setWordIndex((current) => (current + 1) % words.length), 2300)
    return () => window.clearInterval(timer)
  }, [words.length])

  return (
    <section className="rekdot-hero" aria-label="Welcome to Rekdot">
      <div className="rekdot-hero__grid" aria-hidden="true" />
      <div className="rekdot-hero__glow rekdot-hero__glow--left" aria-hidden="true" />
      <div className="rekdot-hero__inner">
        <div className="rekdot-hero__copy">
          <div className="rekdot-hero__eyebrow"><span className="rekdot-hero__eyebrow-dot" /> THE TECH STORE FOR WHAT'S NEXT</div>
          <h1 className="rekdot-hero__headline">
            Technology that
            <span className="rekdot-hero__headline-blue">moves you</span>
            forward.
          </h1>
          <p className="rekdot-hero__description">
            Laptops, gaming and smart essentials.
          </p>

          <div className="rekdot-hero__actions">
            <Link className="rekdot-hero__explore" to="/shop">
              Explore the store <ArrowUpRight />
            </Link>
            <a className="rekdot-hero__contact" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer">
              Talk to our team <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <HeroArtwork />
      </div>

      <div className="rekdot-hero__bottom">
        <span>REKDOT <b>—</b> TECHNOLOGY THAT MOVES YOU</span>
        <span className="rekdot-hero__scroll">SCROLL TO EXPLORE <i>↓</i></span>
      </div>
    </section>
  )
}
