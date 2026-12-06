import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { fetchProducts } from '../api/products.js'
import ProductCard from './ProductCard.jsx'

export default function FeaturedProducts() {
  const [featured, setFeatured] = useState([])

  useEffect(() => {
    fetchProducts()
      .then((all) => setFeatured(all.filter((p) => p.featured).slice(0, 4)))
      .catch(() => setFeatured([]))
  }, [])

  if (featured.length === 0) return null

  return (
    <section className="max-w-[90rem] mx-auto px-4 sm:px-6 py-16">
      <div className="flex items-end justify-between gap-5 mb-8">
        <div>
          <p className="rekdot-section-kicker">SELECTED FOR YOU</p>
          <h2 className="font-display text-3xl sm:text-4xl text-ink">Featured products</h2>
        </div>
        <Link to="/shop" className="rekdot-section-link shrink-0">View all <span aria-hidden="true">↗</span></Link>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
        {featured.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  )
}
