import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { useStore } from '../context/StoreContext.jsx'
import { naira } from '../lib/config.js'
import { Heart, Eye, Scale } from './Icons.jsx'
import StarRating from './StarRating.jsx'

export default function ProductCard({ product, onQuickView }) {
  const { addToCart } = useCart()
  const { wishlist, toggleWishlist, compare, toggleCompare, notify } = useStore()
  const wished = wishlist.includes(product.id)
  const comparing = compare.includes(product.id)
  const out = product.stock <= 0
  const off = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0
  const imageSrc = product.images?.[0] || product.image
  const isGeneratedPlaceholder = typeof imageSrc === 'string' && imageSrc.startsWith('data:image/svg+xml')
  const imageFit = isGeneratedPlaceholder ? 'object-contain p-4 sm:p-5' : 'object-contain p-2 sm:p-3'

  const chip = 'flex h-9 w-9 items-center justify-center rounded-full border border-border bg-base/85 shadow-sm backdrop-blur transition-colors'

  return (
    <div className="glow-card flex flex-col rounded-xl">
      <div className="relative">
        <Link to={`/product/${product.id}`} className="group/image block overflow-hidden rounded-xl border border-border/60 bg-[#f1f2f3]">
          <div className="relative aspect-[4/3] w-full overflow-hidden">
            <img src={imageSrc} alt={product.name} className={`h-full w-full ${imageFit} transition-transform duration-500 ease-out group-hover/image:scale-[1.04] ${out ? 'opacity-50' : ''}`} loading="lazy" />
          </div>
        </Link>
        <div className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {off > 0 && <span className="rounded bg-cyan px-2 py-1 text-[10px] font-bold text-[#04101d]">-{off}%</span>}
          {product.flags?.flashSale && <span className="rounded bg-amber-400 px-2 py-1 text-[10px] font-bold text-[#060A14]">⚡ FLASH SALE</span>}
          {product.flags?.isNew && <span className="rounded bg-violet px-2 py-1 text-[10px] font-bold text-white">NEW</span>}
          {product.flags?.bestSeller && <span className="rounded bg-ink px-2 py-1 text-[10px] font-bold text-base">BEST SELLER</span>}
          {out && <span className="rounded bg-red-500/90 px-2 py-1 text-[10px] font-bold text-white">OUT OF STOCK</span>}
        </div>
        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <button type="button" onClick={() => toggleWishlist(product.id)} aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'} aria-pressed={wished} className={`${chip} ${wished ? 'border-red-400/50 text-red-400' : 'text-ink hover:border-cyan hover:text-cyan'}`}>
            <Heart width={16} height={16} filled={wished} />
          </button>
          {onQuickView && (
            <button type="button" onClick={() => onQuickView(product)} aria-label="Quick view" className={`${chip} text-ink hover:border-cyan hover:text-cyan`}>
              <Eye width={16} height={16} />
            </button>
          )}
          <button type="button" onClick={() => toggleCompare(product.id)} aria-label="Compare" aria-pressed={comparing} className={`${chip} ${comparing ? 'border-cyan text-cyan' : 'text-ink hover:border-cyan hover:text-cyan'}`}>
            <Scale width={16} height={16} />
          </button>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-1.5 px-4 pb-4 pt-1 sm:px-5 sm:pb-5">
        <div className="text-xs text-muted">{product.brand}</div>
        <Link to={`/product/${product.id}`}>
          <h3 className="line-clamp-2 text-sm font-medium leading-snug text-ink transition-colors hover:text-cyan sm:text-base">{product.name}</h3>
        </Link>
        {product.rating != null && (
          <div className="flex items-center gap-1.5">
            <StarRating value={Math.round(product.rating)} size={12} />
            <span className="text-[11px] text-muted">({product.reviewCount})</span>
          </div>
        )}
        <div className="mt-auto flex flex-wrap items-baseline gap-2 pt-2">
          <span className="font-mono-price text-base text-cyan sm:text-lg">{naira(product.price)}</span>
          {product.oldPrice && <span className="font-mono-price text-xs text-muted line-through">{naira(product.oldPrice)}</span>}
        </div>
        <button
          onClick={() => { addToCart(product); notify('Added to cart 🛒') }}
          disabled={out}
          className="mt-2 w-full rounded-lg border border-border py-2.5 text-sm font-semibold text-ink transition-colors hover:border-cyan hover:text-cyan disabled:opacity-40 disabled:hover:border-border disabled:hover:text-ink"
        >
          {out ? 'Out of Stock' : 'Add to Cart'}
        </button>
      </div>
    </div>
  )
}
