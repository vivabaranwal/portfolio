import { SECTIONS } from '../data/nav'
import { useSound } from '../hooks/useSound'
import PixelIcon from './PixelIcon'
import ThemeToggle from './ThemeToggle'
import SoundToggle from './SoundToggle'
import Clock from './Clock'

export default function Taskbar({ active }) {
  const { play } = useSound()
  const current = SECTIONS.find(s => s.id === active) ?? SECTIONS[0]
  return (
    <footer className="taskbar" aria-label="Taskbar">
      <a href="#home" className="btn start" onClick={() => play('click')}>
        <PixelIcon name="heart" size={18} /> Start
      </a>
      <div className="task-open pixel" aria-live="polite">
        <PixelIcon name={current.icon} size={18} /> {current.file}
      </div>
      <nav className="dock" aria-label="Sections">
        {SECTIONS.map(s => (
          <a key={s.id} href={`#${s.id}`} aria-label={s.label} aria-current={active === s.id ? 'true' : undefined} onClick={() => play('click')}>
            <PixelIcon name={s.icon} size={22} />
          </a>
        ))}
      </nav>
      <div className="tray">
        <SoundToggle />
        <span className="tray-theme"><ThemeToggle /></span>
        <Clock />
      </div>
      <style>{`
        .taskbar { position: fixed; left: 0; right: 0; bottom: 0; z-index: 60; display: flex; align-items: center; gap: 8px;
          height: 56px; padding: 6px 8px; background: var(--window); border-top: 1px solid var(--line);
          box-shadow: inset 0 1px 0 var(--bevel-hi); }
        [data-theme='night'] .taskbar { background: rgba(18,26,69,.94); backdrop-filter: blur(8px); border-top-color: var(--silver); }
        .taskbar .start { min-height: 40px; padding: 4px 12px; }
        .task-open { display: inline-flex; align-items: center; gap: 8px; height: 40px; padding: 0 14px; border: 1px solid var(--line);
          border-radius: 4px; box-shadow: inset 1px 1px 0 var(--bevel-lo), inset -1px -1px 0 var(--bevel-hi); background: var(--chip); }
        .tray { margin-left: auto; display: flex; align-items: center; gap: 4px; padding-left: 8px; border-left: 1px solid var(--line-soft); }
        .dock { display: none; }
        @media (max-width: 860px) {
          .taskbar { height: 64px; justify-content: space-between; padding: 6px 4px calc(6px + env(safe-area-inset-bottom)); }
          .taskbar .start, .task-open, .tray .pixel, .tray-theme { display: none; }
          .dock { display: flex; flex: 1; justify-content: space-around; }
          .dock a { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 6px; }
          .dock a[aria-current] { background: var(--titlebar); box-shadow: inset 0 -2px 0 var(--accent); }
          .tray { margin-left: 0; border-left: 0; padding-left: 0; }
        }
      `}</style>
    </footer>
  )
}
