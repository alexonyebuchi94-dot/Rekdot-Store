import { Outlet, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { loadCatalog } from '../lib/catalog.js'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import LiveActivityToast from './LiveActivityToast.jsx'
import AnnouncementBar from './AnnouncementBar.jsx'
import CompareBar from './CompareBar.jsx'
import AbandonedCartReminder from './AbandonedCartReminder.jsx'
import Loader from './Loader.jsx'
import ChatLauncher from './ChatLauncher.jsx'

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) { el.scrollIntoView({ behavior: 'smooth' }); return }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export default function StoreLayout() {
  const { pathname } = useLocation()
  const isLanding = pathname === '/'
  const [ver, setVer] = useState(0)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    // Render the text-led entry immediately while the catalogue loads in the background.
    const t = setTimeout(() => setReady(true), 3500)
    loadCatalog()
      .then((ok) => { if (ok) setVer((v) => v + 1) })
      .finally(() => { clearTimeout(t); setReady(true) })
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="min-h-screen flex flex-col bg-base">
      {!isLanding && <Loader />}
      <ScrollManager />
      {!ready && !isLanding
        ? <div className="flex-1 min-h-screen" />
        : <Inner key={ver} isLanding={isLanding} />}
    </div>
  )
}

function Inner({ isLanding }) {
  return (
    <>
      {!isLanding && (
        <>
          <AnnouncementBar />
          <Navbar />
        </>
      )}
      <main className="flex-1 w-full">
        <Outlet />
      </main>
      <Footer />
      {!isLanding && (
        <>
          <LiveActivityToast />
          <CompareBar />
          <AbandonedCartReminder />
          <ChatLauncher />
        </>
      )}
    </>
  )
}
