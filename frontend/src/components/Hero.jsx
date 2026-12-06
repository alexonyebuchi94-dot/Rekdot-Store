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
    <div className="rekdot-hero-art" aria-label="A visual showcase of modern technology">
      <div className="rekdot-hero-art__halo" />
      <div className="rekdot-hero-art__orbit rekdot-hero-art__orbit--one" />
      <div className="rekdot-hero-art__orbit rekdot-hero-art__orbit--two" />

      <div className="rekdot-hero-art__device">
        <svg viewBox="0 0 720 520" role="img" aria-label="Illustration of a premium laptop and connected devices">
          <defs>
            <linearGradient id="rekdot-screen" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#203b62" />
              <stop offset=".55" stopColor="#0d1b31" />
              <stop offset="1" stopColor="#080f1b" />
            </linearGradient>
            <linearGradient id="rekdot-metal" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#c5d3e6" />
              <stop offset=".25" stopColor="#7187a4" />
              <stop offset="1" stopColor="#26374d" />
            </linearGradient>
            <linearGradient id="rekdot-blue" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#83baff" />
              <stop offset="1" stopColor="#2769bd" />
            </linearGradient>
            <filter id="rekdot-shadow" x="-30%" y="-30%" width="160%" height="180%">
              <feGaussianBlur stdDeviation="18" />
            </filter>
          </defs>
          <ellipse cx="358" cy="420" rx="250" ry="35" fill="#000" opacity=".42" filter="url(#rekdot-shadow)" />
          <g transform="translate(74 20)">
            <path d="M105 64Q105 47 123 47h390q18 0 18 18v276H105V64Z" fill="url(#rekdot-metal)" />
            <rect x="118" y="60" width="377" height="262" rx="5" fill="#07111f" />
            <rect x="128" y="70" width="357" height="242" rx="3" fill="url(#rekdot-screen)" />
            <path d="M128 263c72-69 128-97 187-57 63 43 104 23 170-69v175H128V263Z" fill="#173b68" opacity=".72" />
            <path d="M128 286c92-67 150-71 218-37 51 25 96 17 139-26v89H128v-26Z" fill="#245c9b" opacity=".6" />
            <circle cx="307" cy="184" r="54" fill="#76a9ec" opacity=".1" />
            <path d="M265 205 307 122l43 83h-24l-19-37-19 37h-23Z" fill="url(#rekdot-blue)" />
            <path d="M70 341h460l-42 52q-7 8-20 8H132q-13 0-20-8l-42-52Z" fill="url(#rekdot-metal)" />
            <path d="M268 350h75l-8 23h-59l-8-23Z" fill="#344a64" opacity=".9" />
            <path d="M70 341h460" stroke="#d7e4f3" strokeOpacity=".8" strokeWidth="2" />
            <path d="M132 399h336" stroke="#0b1727" strokeOpacity=".55" strokeWidth="3" />
          </g>
          <g transform="translate(490 90)">
            <rect x="0" y="0" width="115" height="146" rx="17" fill="#17283e" stroke="#6f8cac" strokeOpacity=".7" strokeWidth="2" />
            <rect x="10" y="10" width="95" height="126" rx="10" fill="#0a1525" />
            <circle cx="57" cy="74" r="27" fill="#1e4f84" />
            <circle cx="57" cy="74" r="17" fill="#79b2f3" opacity=".8" />
            <path d="M57 48v-20m0 92v-20M31 74H11m92 0H83" stroke="#8cc0fb" strokeWidth="3" strokeLinecap="round" />
            <circle cx="57" cy="74" r="5" fill="#e5f1ff" />
          </g>
          <g transform="translate(42 310)">
            <rect x="0" y="0" width="112" height="69" rx="13" fill="#17283e" stroke="#7892b3" strokeOpacity=".6" strokeWidth="2" />
            <path d="M27 26h58M27 39h38" stroke="#8dbcf0" strokeWidth="5" strokeLinecap="round" opacity=".8" />
            <circle cx="87" cy="53" r="5" fill="#68a8f5" />
          </g>
        </svg>
      </div>

      <div className="rekdot-hero-art__tag rekdot-hero-art__tag--top"><span /> AI-READY TECH</div>
      <div className="rekdot-hero-art__tag rekdot-hero-art__tag--left">WORK. CREATE. PLAY.</div>
      <div className="rekdot-hero-art__tag rekdot-hero-art__tag--right">SMARTER EVERY DAY</div>
      <div className="rekdot-hero-art__spec">
        <span className="rekdot-hero-art__spec-label">THE NEXT MOVE</span>
        <span className="rekdot-hero-art__spec-value">Starts here<span>.</span></span>
        <span className="rekdot-hero-art__spec-line" />
        <span className="rekdot-hero-art__spec-foot">LAPTOPS · GADGETS · GAMING</span>
      </div>
      <span className="rekdot-hero-art__cross rekdot-hero-art__cross--one" />
      <span className="rekdot-hero-art__cross rekdot-hero-art__cross--two" />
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
            From powerful laptops and desktop setups to smart gadgets and gaming gear — find technology that fits the way you work, create and play.
          </p>

          <div className="rekdot-hero__wordline" aria-live="polite">
            <span className="rekdot-hero__wordline-label">MADE FOR YOUR NEXT MOVE</span>
            <span className="rekdot-hero__word" key={word}>{word}</span>
          </div>

          <div className="rekdot-hero__actions">
            <Link className="rekdot-hero__explore" to="/shop">
              Explore the store <ArrowUpRight />
            </Link>
            <a className="rekdot-hero__contact" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer">
              Talk to our team <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="rekdot-hero__assurance">
            <span><i /> Curated tech</span>
            <span><i /> Secure checkout</span>
            <span><i /> Nationwide delivery</span>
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
