import { Link } from 'react-router-dom'

const categories = [
  {
    number: '01',
    title: 'Laptops',
    description: 'Power for work, study and creation.',
    to: '/shop?category=laptop',
    icon: <><rect x="5" y="7" width="26" height="18" rx="2" /><path d="M2 29h32l-3 3H5l-3-3Z" /></>,
  },
  {
    number: '02',
    title: 'Desktops',
    description: 'Build a setup that means business.',
    to: '/shop?category=desktop',
    icon: <><rect x="4" y="4" width="28" height="21" rx="2" /><path d="M18 25v6m-7 0h14" /></>,
  },
  {
    number: '03',
    title: 'Smart gadgets',
    description: 'Small upgrades. Big difference.',
    to: '/shop?category=tech-gadgets',
    icon: <><rect x="10" y="2" width="16" height="30" rx="4" /><path d="M15 6h6m-4 21h2" /></>,
  },
  {
    number: '04',
    title: 'Gaming gear',
    description: 'Gear up. Lock in. Level up.',
    to: '/shop?category=gaming-gadgets',
    icon: <><path d="M7 13c1-4 4-6 8-6h4c4 0 7 2 8 6l3 11c1 4-3 6-6 3l-5-4h-6l-5 4c-3 3-7 1-6-3l5-11Z" /><path d="M12 13v8m-4-4h8m7-3h.01M26 18h.01" /></>,
  },
]

export default function CategoryShowcase() {
  return (
    <section className="rekdot-categories" aria-labelledby="rekdot-categories-title">
      <div className="rekdot-section-heading">
        <div>
          <p className="rekdot-section-kicker">THE REKDOT LINEUP</p>
          <h2 id="rekdot-categories-title">Find your next favourite.</h2>
        </div>
        <Link to="/shop" className="rekdot-section-link">Explore all products <span aria-hidden="true">↗</span></Link>
      </div>

      <div className="rekdot-category-grid">
        {categories.map((category) => (
          <Link className="rekdot-category-card" to={category.to} key={category.number}>
            <span className="rekdot-category-card__number">{category.number} / CATEGORY</span>
            <span className="rekdot-category-card__icon">
              <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{category.icon}</svg>
            </span>
            <span className="rekdot-category-card__title">{category.title}</span>
            <span className="rekdot-category-card__description">{category.description}</span>
            <span className="rekdot-category-card__arrow" aria-hidden="true">↗</span>
          </Link>
        ))}
      </div>
    </section>
  )
}
