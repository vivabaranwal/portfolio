import { useEffect, useState } from 'react'
import PixelIcon from './PixelIcon'

const KEY = 'vivaos-booted'
const HEARTS = 8

// Under 2 seconds, once per session; click or any key skips.
export default function BootScreen() {
  const [show, setShow] = useState(() => {
    try {
      if (sessionStorage.getItem(KEY)) return false
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false
      if (new URLSearchParams(location.search).has('noboot')) return false
    } catch { /* ignore */ }
    return true
  })
  const [filled, setFilled] = useState(0)

  useEffect(() => {
    if (!show) return
    try { sessionStorage.setItem(KEY, '1') } catch { /* ignore */ }
    const step = setInterval(() => setFilled(f => Math.min(HEARTS, f + 1)), 190)
    const done = setTimeout(() => setShow(false), 1800)
    const skip = () => setShow(false)
    window.addEventListener('keydown', skip)
    return () => { clearInterval(step); clearTimeout(done); window.removeEventListener('keydown', skip) }
  }, [show])

  if (!show) return null
  return (
    <div className="boot" role="status" aria-live="polite" onClick={() => setShow(false)}>
      <div className="boot-inner">
        <p className="pixel" style={{ fontSize: 18 }}>waking up viva.exe…</p>
        <div className="boot-hearts" aria-hidden="true">
          {Array.from({ length: HEARTS }, (_, i) => <PixelIcon key={i} name={i < filled ? 'heart' : 'heartEmpty'} size={28} />)}
        </div>
        <p className="pixel muted" style={{ fontSize: 14 }}>click or press any key to skip</p>
      </div>
      <style>{`
        .boot { position: fixed; inset: 0; z-index: 100; display: grid; place-items: center; background: var(--desktop); }
        [data-theme='night'] .boot { background: #05060B; }
        .boot-inner { display: grid; justify-items: center; gap: 16px; }
        .boot-hearts { display: flex; gap: 4px; padding: 8px 10px; border: 1px solid var(--line); background: var(--window); }
      `}</style>
    </div>
  )
}
