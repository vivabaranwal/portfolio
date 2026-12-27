import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import PixelIcon from './PixelIcon'
import { useSound } from '../hooks/useSound'

// Modal window that grows from the element that opened it. Escape closes it
// and focus returns to the opener.
export default function Dialog({ title, icon = 'note', onClose, origin, children, width = 640, label }) {
  const { play } = useSound()
  const boxRef = useRef(null)
  const opener = useRef(typeof document !== 'undefined' ? document.activeElement : null)

  useEffect(() => {
    play('open')
    const prev = opener.current
    const box = boxRef.current
    const auto = box?.querySelector('[data-autofocus]')
    if (auto) auto.focus()
    else box?.focus()
    const onKey = e => {
      if (e.key === 'Escape') { e.preventDefault(); onClose() }
      if (e.key === 'Tab' && box) {
        const f = [...box.querySelectorAll('a[href], button:not([disabled]), [tabindex="0"]')]
        if (!f.length) return
        const first = f[0], last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('keydown', onKey); play('close'); prev?.focus?.() }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const ox = origin ? origin.x - window.innerWidth / 2 : 0
  const oy = origin ? origin.y - window.innerHeight / 2 : 0

  return createPortal(
    <div className="dlg-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) onClose() }}>
      <motion.div
        ref={boxRef}
        role="dialog" aria-modal="true" aria-label={label ?? title} tabIndex={-1}
        className="win dlg"
        style={{ width: `min(${width}px, calc(100vw - 24px))` }}
        initial={{ opacity: 0, scale: 0.2, x: ox, y: oy }}
        animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
        transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <header className="titlebar">
          <PixelIcon name={icon} size={18} />
          <h2 className="pixel" style={{ fontSize: 15, fontWeight: 400, flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{title}</h2>
          <button type="button" className="chrome-btn pixel" aria-label="Close" onClick={onClose} style={{ fontSize: 14 }}>×</button>
        </header>
        <div className="dlg-body">{children}</div>
      </motion.div>
      <style>{`
        .dlg-backdrop { position: fixed; inset: 0; z-index: 90; display: grid; place-items: center; padding: 12px;
          background: color-mix(in srgb, var(--desktop) 55%, transparent); backdrop-filter: blur(2px); }
        .dlg { max-height: calc(100vh - 96px); display: flex; flex-direction: column; }
        .dlg-body { overflow: auto; padding: 24px; }
      `}</style>
    </div>,
    document.body,
  )
}
