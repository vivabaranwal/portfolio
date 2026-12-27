import { useEffect, useState } from 'react'
import Dialog from './Dialog'
import PixelIcon from './PixelIcon'
import { useSound } from '../hooks/useSound'

const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']

function StarRain({ onDone }) {
  const stars = Array.from({ length: 36 }, (_, i) => ({ x: (i * 37) % 100, d: 1.6 + ((i * 13) % 10) / 6, delay: ((i * 7) % 12) / 10 }))
  useEffect(() => { const t = setTimeout(onDone, 3800); return () => clearTimeout(t) }, [onDone])
  return (
    <div className="rain" aria-hidden="true">
      {stars.map((s, i) => (
        <span key={i} style={{ left: `${s.x}%`, animationDuration: `${s.d}s`, animationDelay: `${s.delay}s` }}><PixelIcon name={i % 3 ? 'sparkle' : 'star'} size={i % 3 ? 18 : 22} /></span>
      ))}
      <style>{`
        .rain { position: fixed; inset: 0; z-index: 95; pointer-events: none; overflow: hidden; }
        .rain span { position: absolute; top: -30px; animation: fall linear forwards; }
        @keyframes fall { to { transform: translateY(110vh) rotate(180deg); } }
      `}</style>
    </div>
  )
}

// Konami code rains pixel stars. Typing "viva" opens a secret note.
// Clicking the mascot five times shows a friendly "error".
export default function EasterEggs() {
  const { play } = useSound()
  const [rain, setRain] = useState(false)
  const [secret, setSecret] = useState(false)
  const [error, setError] = useState(false)

  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    let keys = []
    let typed = ''
    const onKey = e => {
      if (e.target.closest?.('input, textarea, [contenteditable="true"]')) return
      keys = [...keys, e.key.length === 1 ? e.key.toLowerCase() : e.key].slice(-KONAMI.length)
      if (KONAMI.every((k, i) => keys[i] === k)) { keys = []; play('jingle'); if (!reduce) setRain(true) }
      if (e.key.length === 1) {
        typed = (typed + e.key.toLowerCase()).slice(-4)
        if (typed === 'viva') { typed = ''; play('jingle'); setSecret(true) }
      }
    }
    const onErr = () => setError(true)
    window.addEventListener('keydown', onKey)
    window.addEventListener('vivaos:error', onErr)
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('vivaos:error', onErr) }
  }, [play])

  return (
    <>
      {rain && <StarRain onDone={() => setRain(false)} />}
      {secret && (
        <Dialog title="secret.txt" icon="heart" onClose={() => setSecret(false)} width={420}>
          <p className="serif" style={{ fontSize: 26, lineHeight: 1.2, marginBottom: 8 }}>You found the <em>secret</em> note.</p>
          <p>Thanks for poking around. Curiosity like that is exactly why I build things. Say hi in the chat window ♡</p>
        </Dialog>
      )}
      {error && (
        <Dialog title="Floppi.exe" icon="heart" onClose={() => setError(false)} width={380}>
          <p className="pixel" style={{ color: 'var(--accent)', marginBottom: 8 }}>⚠ Error 418</p>
          <p style={{ marginBottom: 16 }}>Too many pats. Floppi needs a short nap. No data was harmed.</p>
          <button type="button" className="btn" data-autofocus onClick={() => setError(false)}>OK</button>
        </Dialog>
      )}
    </>
  )
}
