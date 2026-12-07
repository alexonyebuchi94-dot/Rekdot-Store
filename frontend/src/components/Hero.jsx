import { Link } from 'react-router-dom'
import { site } from '../lib/site.js'
import '@fontsource/newsreader/latin-400.css'
import '@fontsource/newsreader/latin-400-italic.css'
import './hero.css'

// Landing hero. Headline (and an optional description) are editable in the admin under
// Website Content. The last word of the headline is shown in the blue italic accent.
export default function Hero() {
  const headline = site.content.heroHeadline || 'Technology\nthat moves you\nforward.'
  const description = (site.content.heroDescription || '').trim()
  const lines = headline.split('\n').filter((l) => l.trim())
  const last = lines.pop() || ''
  const words = last.trim().split(/\s+/)
  const accent = words.pop()

  return (
    <section className="rkh" aria-label="Rekdot: technology that moves you forward">
      <div className="rkh__art" aria-hidden="true" />
      <div className="rkh__brand" aria-label="Rekdot">
        <img src="/rekdot-mark.png" alt="" aria-hidden="true" />
        <span className="rkh__wordmark">Rek<span>dot</span></span>
      </div>
      <div className="rkh__inner">
        <div className="rkh__copy">
          <h1 className="rkh__title">
            {lines.map((l, i) => <span key={i} className="rkh__line">{l}</span>)}
            <span className="rkh__line">
              {words.length ? `${words.join(' ')} ` : ''}
              <span className="rkh__accent">{accent}</span>
            </span>
          </h1>
          {description && <p className="rkh__desc">{description}</p>}
          <Link className="rkh__cta" to="/home">
            Explore the Store
            <svg width="1.15em" height="1.15em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
