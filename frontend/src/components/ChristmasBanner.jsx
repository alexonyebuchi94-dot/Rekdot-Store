import { useState } from 'react'

export default function ChristmasBanner() {
  const [visible, setVisible] = useState(() => {
    try { return sessionStorage.getItem('rekdot-christmas-banner-dismissed') !== '1' }
    catch { return true }
  })

  if (!visible) return null

  const dismiss = () => {
    setVisible(false)
    try { sessionStorage.setItem('rekdot-christmas-banner-dismissed', '1') } catch {}
  }

  return (
    <div className="relative flex min-h-9 items-center justify-center border-b border-amber-300/20 bg-[#17130d] px-10 py-2 text-center text-xs font-medium tracking-wide text-amber-100 sm:text-sm">
      <span>Season’s Greetings from Rekdot <span aria-hidden="true">🎄</span></span>
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss Christmas message"
        className="absolute right-3 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full text-amber-100/70 transition hover:bg-white/10 hover:text-white"
      >
        <span aria-hidden="true">×</span>
      </button>
    </div>
  )
}
