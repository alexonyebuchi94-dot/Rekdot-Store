import { Link } from 'react-router-dom'
import { site } from '../lib/site.js'

export default function AnnouncementBar() {
  return (
    <div className="dark-scope bg-violet text-white text-xs sm:text-sm text-center px-4 py-2 relative">
      <span className="font-semibold">{site.content.banner}</span> · <Link to="/home#flash-sale" className="underline font-semibold">Shop the flash sale</Link>
    </div>
  )
}
