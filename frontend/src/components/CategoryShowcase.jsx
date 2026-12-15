import { Link } from 'react-router-dom'

const categories = [
  { number: '01', title: 'Laptops', description: 'Portable power for work, study and creation.', to: '/shop?category=laptops', icon: <><rect x="5" y="7" width="26" height="18" rx="2" /><path d="M2 29h32l-3 3H5l-3-3Z" /></> },
  { number: '02', title: 'Desktops', description: 'Powerful systems for every workspace.', to: '/shop?category=desktops', icon: <><rect x="4" y="4" width="28" height="21" rx="2" /><path d="M18 25v6m-7 0h14" /></> },
  { number: '03', title: 'Gaming', description: 'Consoles, peripherals and gaming gear.', to: '/shop?category=gaming', icon: <><path d="M7 13c1-4 4-6 8-6h4c4 0 7 2 8 6l3 11c1 4-3 6-6 3l-5-4h-6l-5 4c-3 3-7 1-6-3l5-11Z" /><path d="M12 13v8m-4-4h8m7-3h.01M26 18h.01" /></> },
  { number: '04', title: 'Monitors', description: 'Displays for productivity, design and play.', to: '/shop?category=monitors', icon: <><rect x="3" y="4" width="30" height="21" rx="2" /><path d="M18 25v6m-8 0h16" /></> },
  { number: '05', title: 'Accessories', description: 'The essentials that complete your setup.', to: '/shop?category=accessories', icon: <><rect x="4" y="7" width="28" height="22" rx="3" /><path d="M9 13h2m4 0h2m4 0h2M9 19h2m4 0h2m4 0h2" /></> },
  { number: '06', title: 'PC Components', description: 'Build, upgrade and expand your PC.', to: '/shop?category=pc-components', icon: <><rect x="5" y="5" width="26" height="26" rx="3" /><circle cx="18" cy="18" r="7" /><path d="M18 2v4m0 24v4M2 18h4m24 0h4" /></> },
  { number: '07', title: 'Smart Gadgets', description: 'Connected devices for everyday life.', to: '/shop?category=smart-gadgets', icon: <><rect x="10" y="2" width="16" height="30" rx="4" /><path d="M15 6h6m-4 21h2" /></> },
  { number: '08', title: 'Security & CCTV', description: 'Monitoring and security technology.', to: '/shop?category=security-cctv', icon: <><path d="M18 3 30 8v8c0 8-5 13-12 17C11 29 6 24 6 16V8l12-5Z" /><circle cx="18" cy="16" r="4" /><path d="m21 19 4 4" /></> },
  { number: '09', title: 'Tablets & Devices', description: 'Portable screens and handheld tech.', to: '/shop?category=tablets-devices', icon: <><rect x="7" y="2" width="22" height="32" rx="3" /><path d="M16 29h4" /></> },
  { number: '10', title: 'Printers & Office', description: 'Tools for productive workspaces.', to: '/shop?category=printers-office', icon: <><rect x="7" y="3" width="22" height="10" rx="1" /><rect x="4" y="13" width="28" height="14" rx="2" /><path d="M9 22h18v11H9zM26 17h.01" /></> },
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
