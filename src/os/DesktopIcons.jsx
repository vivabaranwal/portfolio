import { SECTIONS } from '../data/nav'
import { useSound } from '../hooks/useSound'
import PixelIcon from './PixelIcon'

export default function DesktopIcons() {
  const { play } = useSound()
  return (
    <nav className="desk-icons" aria-label="Desktop shortcuts">
      {SECTIONS.filter(s => s.id !== 'home').map(s => (
        <a key={s.id} href={`#${s.id}`} onMouseEnter={() => play('hover')} onClick={() => play('click')}>
          <PixelIcon name={s.icon} size={36} />
          <span className="pixel">{s.file}</span>
        </a>
      ))}
      <style>{`
        .desk-icons { position: fixed; left: 16px; top: 64px; z-index: 5; display: flex; flex-direction: column; gap: 12px; }
        .desk-icons a { display: flex; flex-direction: column; align-items: center; gap: 4px; width: 88px; padding: 6px 4px;
          color: var(--text); text-decoration: none; border: 1px dashed transparent; border-radius: 4px; text-align: center; }
        .desk-icons a span { font-size: 14px; line-height: 1.2; padding: 1px 4px; }
        .desk-icons a:hover { border-color: var(--line-soft); background: color-mix(in srgb, var(--window) 60%, transparent); }
        .desk-icons a:focus-visible span { background: var(--accent); color: var(--accent-contrast); }
        @media (max-width: 1180px) { .desk-icons { display: none; } }
      `}</style>
    </nav>
  )
}
