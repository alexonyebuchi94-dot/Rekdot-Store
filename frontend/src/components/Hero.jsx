import { Link } from 'react-router-dom'

const HERO_IMAGE = 'https://res.cloudinary.com/tiowm2qm/image/upload/v1796528519/Technology_That_Moves_You_Forward.png'

export default function Hero() {
  return (
    <section className="rekdot-hero rekdot-hero--full-art" aria-label="Rekdot — Technology that moves you forward">
      <div className="rekdot-hero__backdrop" aria-hidden="true" />
      <div className="rekdot-hero__art-frame">
        <img
          className="rekdot-hero-art__image rekdot-hero-art__image--full"
          src={HERO_IMAGE}
          alt="Rekdot technology showcase with the headline Technology that moves you forward, a laptop, gaming headset and controller."
          fetchPriority="high"
          decoding="async"
        />
        <Link className="rekdot-hero__cta-hotspot" to="/shop" aria-label="Explore the Store">
          <span>Explore the Store</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  )
}
