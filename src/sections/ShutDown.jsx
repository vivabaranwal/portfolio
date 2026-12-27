import CameraFrame from '../os/CameraFrame'
import photo2 from '../assets/photo2.webp'
import { useSound } from '../hooks/useSound'

export default function ShutDown() {
  const { play } = useSound()
  return (
    <footer className="shutdown">
      <div className="shutdown-inner">
        <p className="pixel muted">viva.exe is shutting down…</p>
        <h2 className="serif shutdown-h">It's now safe to say <em>hello</em></h2>
        <div className="shutdown-photo"><CameraFrame src={photo2} alt="Viva Baranwal in sunglasses, casual photo" fit="contain" zoom={1.9} objectPosition="55% 45%" width={433} height={577} /></div>
        <button type="button" className="btn btn-primary" onClick={() => { play('open'); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>↻ Restart</button>
        <p className="muted" style={{ fontSize: 14 }}>© 2026 Viva Baranwal</p>
      </div>
      <style>{`
        .shutdown { position: relative; z-index: 2; padding: 64px 16px 120px; text-align: center; }
        .shutdown-inner { display: grid; justify-items: center; gap: 20px; }
        .shutdown-h { font-size: clamp(34px, 5vw, 56px); line-height: 1.05; }
        .shutdown-h em { font-style: italic; color: var(--accent); }
        .shutdown-photo { width: min(280px, 80vw); }
      `}</style>
    </footer>
  )
}
