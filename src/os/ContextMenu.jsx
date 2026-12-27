import { useEffect, useRef, useState } from 'react'
import Dialog from './Dialog'
import { useSound } from '../hooks/useSound'

const WALLPAPERS = ['dots', 'grid', 'plain']

// Right-click on the empty desktop only. Everywhere else keeps the normal menu.
export default function ContextMenu({ wallpaper, setWallpaper }) {
  const { play, muted, toggleMute } = useSound()
  const [pos, setPos] = useState(null)
  const [about, setAbout] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const onCtx = e => {
      const desk = e.target.classList?.contains('desktop') || e.target.classList?.contains('sec-wrap') || e.target.classList?.contains('home-wrap')
      if (!desk) return
      e.preventDefault()
      setPos({ x: Math.min(e.clientX, window.innerWidth - 220), y: Math.min(e.clientY, window.innerHeight - 160) })
    }
    const close = e => { if (!ref.current?.contains(e.target)) setPos(null) }
    const esc = e => { if (e.key === 'Escape') setPos(null) }
    document.addEventListener('contextmenu', onCtx)
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('contextmenu', onCtx); document.removeEventListener('pointerdown', close); document.removeEventListener('keydown', esc) }
  }, [])

  useEffect(() => { if (pos) ref.current?.querySelector('button')?.focus() }, [pos])

  const pick = fn => () => { play('click'); fn(); setPos(null) }

  return (
    <>
      {pos && (
        <div ref={ref} className="win ctx" role="menu" style={{ left: pos.x, top: pos.y }}>
          <button type="button" role="menuitem" onClick={pick(() => setWallpaper(WALLPAPERS[(WALLPAPERS.indexOf(wallpaper) + 1) % WALLPAPERS.length]))}>Change wallpaper</button>
          <button type="button" role="menuitem" onClick={pick(toggleMute)}>{muted ? 'Unmute' : 'Mute'}</button>
          <button type="button" role="menuitem" onClick={pick(() => setAbout(true))}>About viva.exe</button>
        </div>
      )}
      {about && (
        <Dialog title="About viva.exe" icon="computer" onClose={() => setAbout(false)} width={400}>
          <p className="serif" style={{ fontSize: 26, marginBottom: 8 }}>viva.exe <em>1.0</em></p>
          <p>Viva Baranwal's portfolio, made with React, Vite, Tailwind and Framer Motion. Every icon, sound and sticker is drawn or generated in code.</p>
        </Dialog>
      )}
      <style>{`
        .ctx { position: fixed; z-index: 96; width: 200px; padding: 4px; display: grid; }
        .ctx button { text-align: left; padding: 8px 12px; background: none; border: 0; color: var(--text); font-family: 'Pixelify Sans', monospace; font-size: 15px; border-radius: 3px; }
        .ctx button:hover, .ctx button:focus-visible { background: var(--titlebar); color: var(--titlebar-text); }
      `}</style>
    </>
  )
}
