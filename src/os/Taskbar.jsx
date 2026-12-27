import { useEffect, useRef, useState } from 'react'
import { SECTIONS } from '../data/nav'
import { useSound } from '../hooks/useSound'
import { useWindows } from '../hooks/useWindows'
import PixelIcon from './PixelIcon'
import ThemeToggle from './ThemeToggle'
import SoundToggle from './SoundToggle'
import MediaPlayer from './MediaPlayer'
import Clock from './Clock'

function StartMenu({ onClose }) {
  const wm = useWindows()
  const ref = useRef(null)
  useEffect(() => {
    ref.current?.querySelector('button')?.focus()
    const onKey = e => { if (e.key === 'Escape') onClose(true) }
    const onDown = e => { if (!ref.current?.contains(e.target) && !e.target.closest('.start')) onClose(false) }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onDown) }
  }, [onClose])
  return (
    <div ref={ref} className="win start-menu" role="menu" aria-label="Start menu">
      <div className="start-side pixel" aria-hidden="true">viva.exe</div>
      <ul>
        {SECTIONS.map(s => (
          <li key={s.id}>
            <button type="button" role="menuitem" onClick={() => { wm.reveal(s.id); onClose(false) }}>
              <PixelIcon name={s.icon} size={20} /> <span>{s.label}</span>
              {!wm.state[s.id].open && <span className="pixel muted" style={{ marginLeft: 'auto', fontSize: 14 }}>closed</span>}
            </button>
          </li>
        ))}
        <li><a role="menuitem" href="/Viva_Baranwal_Resume.pdf" target="_blank" rel="noopener noreferrer"><PixelIcon name="note" size={20} /> <span>Resume.pdf</span></a></li>
      </ul>
    </div>
  )
}

export default function Taskbar({ active }) {
  const { play } = useSound()
  const wm = useWindows()
  const [startOpen, setStartOpen] = useState(false)
  const startBtn = useRef(null)
  const closeStart = refocus => { setStartOpen(false); if (refocus) startBtn.current?.focus() }

  return (
    <footer className="taskbar" aria-label="Taskbar">
      <button ref={startBtn} type="button" className="btn start" aria-haspopup="menu" aria-expanded={startOpen}
        onClick={() => { play('click'); setStartOpen(o => !o) }}>
        <PixelIcon name="heart" size={18} /> Start
      </button>
      {startOpen && <StartMenu onClose={closeStart} />}
      <nav className="tasks" aria-label="Open windows">
        {SECTIONS.map(s => {
          const st = wm.state[s.id]
          if (!st.open) return null
          return (
            <button key={s.id} type="button" className={`task pixel ${active === s.id ? 'on' : ''} ${st.min ? 'min' : ''}`}
              aria-current={active === s.id ? 'true' : undefined} onClick={() => { play('click'); wm.reveal(s.id) }}
              title={s.file}>
              <PixelIcon name={s.icon} size={18} /> <span className="task-label">{s.file}</span>
            </button>
          )
        })}
      </nav>
      <nav className="dock" aria-label="Sections">
        {SECTIONS.map(s => (
          <button key={s.id} type="button" aria-label={s.label} aria-current={active === s.id ? 'true' : undefined} onClick={() => { play('click'); wm.reveal(s.id) }}>
            <PixelIcon name={s.icon} size={22} />
          </button>
        ))}
      </nav>
      <div className="tray">
        <span className="tray-media"><MediaPlayer /></span>
        <SoundToggle />
        <span className="tray-theme"><ThemeToggle /></span>
        <Clock />
      </div>
      <style>{`
        .taskbar { position: fixed; left: 0; right: 0; top: 0; z-index: 60; display: flex; align-items: center; gap: 8px;
          height: 56px; padding: 6px 8px; background: var(--window); border-bottom: 1px solid var(--line); box-shadow: inset 0 -1px 0 var(--bevel-lo); }
        [data-theme='night'] .taskbar { background: rgba(18,26,69,.94); backdrop-filter: blur(8px); border-bottom-color: var(--silver); }
        .taskbar .start { min-height: 40px; padding: 4px 12px; }
        .tasks { display: flex; gap: 4px; min-width: 0; overflow: hidden; }
        .task { display: inline-flex; align-items: center; gap: 6px; height: 40px; padding: 0 10px; border: 1px solid var(--line); border-radius: 4px;
          background: var(--window); color: var(--text); box-shadow: inset 1px 1px 0 var(--bevel-hi), inset -1px -1px 0 var(--bevel-lo); font-size: 14px; white-space: nowrap; }
        .task.on { background: var(--chip); box-shadow: inset 1px 1px 0 var(--bevel-lo), inset -1px -1px 0 var(--bevel-hi); }
        [data-theme='night'] .task.on { box-shadow: inset 0 -2px 0 var(--gold); }
        .task.min { opacity: .65; }
        .tray { margin-left: auto; display: flex; align-items: center; gap: 4px; padding-left: 8px; border-left: 1px solid var(--line-soft); }
        .dock { display: none; }
        .start-menu { position: fixed; left: 8px; top: 62px; z-index: 70; display: flex; width: 260px; }
        .start-side { writing-mode: vertical-rl; padding: 12px 6px; background: var(--accent); color: var(--accent-contrast); font-size: 16px; letter-spacing: .1em; }
        .start-menu ul { list-style: none; flex: 1; padding: 6px; }
        .start-menu button, .start-menu a { display: flex; align-items: center; gap: 10px; width: 100%; padding: 8px 10px; background: none; border: 0; color: var(--text); text-decoration: none; text-align: left; font-size: 16px; border-radius: 3px; }
        .start-menu button:hover, .start-menu a:hover, .start-menu button:focus-visible { background: var(--titlebar); color: var(--titlebar-text); }
        @media (max-width: 1279px) { .task-label { display: none; } }
        @media (max-width: 860px) {
          .taskbar { top: auto; bottom: 0; height: 64px; justify-content: space-between; padding: 6px 4px calc(6px + env(safe-area-inset-bottom));
            border-bottom: 0; border-top: 1px solid var(--line); box-shadow: inset 0 1px 0 var(--bevel-hi); }
          [data-theme='night'] .taskbar { border-top-color: var(--silver); }
          .taskbar .start, .tasks, .tray .pixel, .tray-theme, .tray-media { display: none; }
          .dock { display: flex; flex: 1; justify-content: space-around; }
          .dock button { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 6px; background: none; border: 0; }
          .dock button[aria-current] { background: var(--titlebar); box-shadow: inset 0 -2px 0 var(--accent); }
          .tray { margin-left: 0; border-left: 0; padding-left: 0; }
        }
        @media (max-width: 380px) { .dock button { width: 38px; } }
      `}</style>
    </footer>
  )
}
