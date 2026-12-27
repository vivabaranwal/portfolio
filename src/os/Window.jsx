import { useEffect, useRef, useState } from 'react'
import { motion, useDragControls } from 'framer-motion'
import PixelIcon from './PixelIcon'
import { useWindows } from '../hooks/useWindows'
import { SECTIONS } from '../data/nav'

function useDesktop() {
  const [desk, setDesk] = useState(() => typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px) and (hover: hover)').matches)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px) and (hover: hover)')
    const on = () => setDesk(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return desk
}

// A section window. Minimise folds the body, close hides it (it can always
// be reopened), and on desktop the title bar drags the window.
export default function Window({ id, title, icon = 'heart', children, className = '', bodyClass = '', titleId }) {
  const wm = useWindows()
  const st = wm?.state[id] ?? { open: true, min: false, nonce: 0 }
  const controls = useDragControls()
  const desktop = useDesktop()
  const ref = useRef(null)
  const section = SECTIONS.find(s => s.id === id)
  const tid = titleId ?? `${id}-wtitle`

  if (!st.open) {
    return (
      <div id={id} className="win-closed">
        <button type="button" className="btn" onClick={() => wm.reveal(id)}>
          <PixelIcon name={icon} size={18} /> Reopen {section?.file ?? title}
        </button>
        <style>{`.win-closed { max-width: 1080px; margin: 0 auto; padding: 16px; display: flex; justify-content: center; scroll-margin-top: 68px; }`}</style>
      </div>
    )
  }

  return (
    <motion.section
      key={st.nonce}
      id={id}
      ref={ref}
      aria-labelledby={tid}
      className={`win sec-win ${className}`}
      initial={st.nonce ? { opacity: 0, scale: 0.85, y: 24 } : false}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
      drag={desktop}
      dragControls={controls}
      dragListener={false}
      dragMomentum={false}
      dragElastic={0.05}
      whileDrag={{ boxShadow: '8px 8px 0 var(--shadow), 0 0 60px var(--glow)' }}
    >
      <header className="titlebar" onPointerDown={e => { if (desktop && !e.target.closest('button')) controls.start(e) }}
        style={{ cursor: desktop ? 'grab' : undefined, touchAction: desktop ? 'none' : undefined }}>
        <PixelIcon name={icon} size={18} />
        <h2 className="pixel" id={tid} style={{ fontSize: 15, fontWeight: 400, flex: 1, minWidth: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{title}</h2>
        <div style={{ display: 'flex', gap: 4 }}>
          <button type="button" className="chrome-btn pixel" aria-label={st.min ? `Restore ${title}` : `Minimise ${title}`} aria-expanded={!st.min} onClick={() => wm.toggleMin(id)} style={{ fontSize: 14 }}>{st.min ? '▢' : '_'}</button>
          <button type="button" className="chrome-btn pixel" aria-label={`Close ${title}`} onClick={() => wm.close(id)} style={{ fontSize: 14 }}>×</button>
        </div>
      </header>
      {!st.min && <div className={bodyClass}>{children}</div>}
      <style>{`.sec-win { position: relative; z-index: 2; scroll-margin-top: 68px; } .sec-win:focus-within { box-shadow: 4px 4px 0 var(--shadow), 0 0 48px var(--glow); }`}</style>
    </motion.section>
  )
}
