import { SECTIONS } from '../data/nav'
import { useSound } from '../hooks/useSound'
import { useWindows } from '../hooks/useWindows'
import PixelIcon from './PixelIcon'
import ThemeToggle from './ThemeToggle'

export default function MenuBar({ active }) {
  const { play } = useSound()
  const wm = useWindows()
  return (
    <nav aria-label="Sections" className="menubar">
      <a href="#home" className="pixel brand" onClick={() => play('click')}>
        <PixelIcon name="heart" size={18} /> viva.exe
      </a>
      <ul className="menu-links">
        {SECTIONS.map(s => (
          <li key={s.id}>
            <a href={`#${s.id}`} className="pixel" aria-current={active === s.id ? 'true' : undefined}
              onMouseEnter={() => play('hover')} onClick={e => { e.preventDefault(); play('click'); wm.reveal(s.id) }}>{s.label}</a>
          </li>
        ))}
      </ul>
      <div className="menu-mobile-toggle"><ThemeToggle size={20} /></div>
      <style>{`
        .menubar { position: sticky; top: 0; z-index: 50; display: flex; align-items: center; gap: 16px;
          height: 44px; padding: 0 16px; background: var(--window); border-bottom: 1px solid var(--line); }
        [data-theme='night'] .menubar { background: rgba(18,26,69,.92); backdrop-filter: blur(8px); border-bottom-color: var(--silver); }
        .menubar .brand { display: inline-flex; align-items: center; gap: 8px; color: var(--text); text-decoration: none; font-size: 16px; font-weight: 600; }
        .menu-links { display: flex; gap: 4px; list-style: none; }
        .menu-links a { display: inline-block; padding: 6px 10px; color: var(--text); text-decoration: none; border-radius: 3px; }
        .menu-links a:hover, .menu-links a[aria-current] { background: var(--titlebar); color: var(--titlebar-text); }
        [data-theme='night'] .menu-links a[aria-current] { box-shadow: inset 0 -2px 0 var(--gold); background: transparent; color: var(--text); }
        .menu-mobile-toggle { margin-left: auto; display: none; }
        @media (max-width: 860px) { .menu-links { display: none; } .menu-mobile-toggle { display: block; } }
        @media (min-width: 861px) { .menubar { display: none; } }
      `}</style>
    </nav>
  )
}
