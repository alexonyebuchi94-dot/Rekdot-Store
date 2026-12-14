import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { slideArt } from '../lib/placeholder.js'
import { Play } from './Icons.jsx'
import { site } from '../lib/site.js'

const HUES = [200, 255, 190, 175, 285, 215, 230]
const FALLBACK = [
  { type: 'flyer', title: 'Power Your Work', sub: 'Laptops and desktops for every ambition', to: '/shop?category=laptop' },
  { type: 'flyer', title: 'Level Up Your Setup', sub: 'Gaming gear built for your next move', to: '/shop?category=gaming-gadgets' },
  { type: 'flyer', title: 'Smarter Everyday Tech', sub: 'Discover useful gadgets and accessories', to: '/shop?category=tech-gadgets' },
  { type: 'flyer', title: 'Your Next Upgrade', sub: 'Explore the Rekdot collection', to: '/shop' },
]

export default function HomeSlider() {
  // Only use admin slides that actually have media. Empty-src admin records were
  // rendering the old "PLACEHOLDER" promo artwork as if it were finished content.
  const configured = (site.content.slides || []).filter((s) => s && s.src && s.title)
  const slides = configured.length ? configured : FALLBACK
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const touch = useRef(null)
  const go = (n) => setI((n + slides.length) % slides.length)
  const s = slides[i % slides.length]

  useEffect(() => {
    // Keep a video slide on screen while the visitor watches or listens.
    if (paused || slides.length < 2 || s?.type === 'video') return
    const timer = setInterval(() => setI((n) => (n + 1) % slides.length), 5500)
    return () => clearInterval(timer)
  }, [paused, slides.length, s?.type])

  return (
    <section
      className="relative w-full px-3 pt-5 sm:px-5 sm:pt-6 lg:px-7 xl:px-9 2xl:px-12"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => { touch.current = e.touches[0].clientX }}
      onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - (touch.current ?? 0); if (Math.abs(d) > 50) go(i + (d < 0 ? 1 : -1)) }}
      aria-roledescription="carousel"
      aria-label="Featured videos and promotions"
    >
      <div className="relative w-full aspect-[4/3] sm:aspect-video max-h-[82svh] overflow-hidden rounded-xl sm:rounded-2xl border border-border bg-black shadow-[0_18px_50px_rgba(0,0,0,.14)]">
        {slides.map((sl, idx) => {
          const active = idx === i
          const layerClass = `absolute inset-0 transition-opacity duration-700 ${active ? 'opacity-100' : 'pointer-events-none opacity-0'}`
          return (
            <div key={idx} className={layerClass}>
              {sl.type === 'video'
                ? <video
                    src={sl.src}
                    loop
                    playsInline
                    controls
                    preload="metadata"
                    aria-label={sl.title || 'Rekdot promotional video'}
                    className="absolute inset-0 block h-full w-full bg-black object-cover"
                  />
                : <Link to={sl.to || '/shop'} tabIndex={active ? 0 : -1} className="block h-full w-full">
                    <img
                      src={sl.src || slideArt(sl.title || 'Rekdot', sl.sub || '', HUES[idx % HUES.length], 'flyer')}
                      alt={sl.title || 'Rekdot promotion'}
                      className="h-full w-full bg-[#10151d] object-cover"
                    />
                  </Link>}
            </div>
          )
        })}
        <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full border border-border bg-base/80 px-3 py-1 text-[11px] font-mono-price text-cyan backdrop-blur pointer-events-none">
          {s?.type === 'video' ? <><Play width={11} height={11} /> VIDEO</> : 'PROMO'}
        </div>
        {slides.length > 1 && <>
          <button onClick={() => go(i - 1)} aria-label="Previous slide" className="absolute left-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-border bg-base/75 text-ink hover:text-cyan">‹</button>
          <button onClick={() => go(i + 1)} aria-label="Next slide" className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-border bg-base/75 text-ink hover:text-cyan">›</button>
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
            {slides.map((_, n) => <button key={n} onClick={() => setI(n)} aria-label={`Go to slide ${n + 1}`} className={`h-1.5 rounded-full transition-all ${n === i ? 'w-7 bg-cyan' : 'w-2.5 bg-ink/40 hover:bg-ink/70'}`} />)}
          </div>
        </>}
      </div>
    </section>
  )
}
