import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Window from '../os/Window'
import PixelIcon from '../os/PixelIcon'
import Section from './Section'
import { LEVELS } from '../data/experience'
import { useSound } from '../hooks/useSound'

function progressOf(l) {
  if (l.status === 'done') return 100
  if (l.status === 'current' && l.start && l.end) {
    const s = new Date(l.start).getTime(), e = new Date(l.end).getTime()
    return Math.round(Math.min(1, Math.max(0, (Date.now() - s) / (e - s))) * 100)
  }
  return 100
}

function HeartBar({ value, label }) {
  const filled = Math.round(value / 20)
  return (
    <div className="heartbar" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
      {Array.from({ length: 5 }, (_, i) => <PixelIcon key={i} name={i < filled ? 'heart' : 'heartEmpty'} size={20} />)}
      <span className="pixel muted" style={{ fontSize: 14, marginLeft: 6 }}>{value}%</span>
    </div>
  )
}

export default function Experience() {
  const [openId, setOpenId] = useState(LEVELS[0].id)
  const { play } = useSound()
  return (
    <Section narrow>
      <Window id="experience" title="Levels.map — Experience" icon="star" bodyClass="exp-body">
        <div className="exp-inner">
          <h3 className="sec-h">The <em>journey</em> so far</h3>
          <p className="sec-lede">Seven levels. Open any one to see what I did there.</p>
          <ol className="levels">
            {LEVELS.map((l, i) => {
              const open = openId === l.id
              const pct = progressOf(l)
              return (
                <li key={l.id} className={`lvl lvl-${l.status}`}>
                  <button type="button" className="lvl-head" aria-expanded={open} aria-controls={`lvl-${l.id}`}
                    onClick={() => { setOpenId(open ? null : l.id); if (!open) play('achieve') }}>
                    <span className="lvl-node pixel" aria-hidden="true">{l.status === 'current' ? '★' : l.status === 'active' ? '⚡' : '✓'}</span>
                    <span className="lvl-meta">
                      <span className="pixel lvl-no">LVL {i + 1}{l.status === 'current' ? ' · in progress' : ''}</span>
                      <span className="serif lvl-org">{l.org}</span>
                      <span className="lvl-role">{l.role}</span>
                      <span className="muted lvl-dates">{[l.mode, l.dates].filter(Boolean).join(' · ')}</span>
                    </span>
                    <span className="pixel lvl-xp">{l.xp}</span>
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div id={`lvl-${l.id}`} className="lvl-body" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }}>
                        <HeartBar value={pct} label={`${l.org} progress`} />
                        {l.bullets.length > 0 && (
                          <ul className="lvl-bullets">{l.bullets.map((b, j) => <li key={j}>{b}</li>)}</ul>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
          </ol>
        </div>
      </Window>
      <style>{`
        .exp-inner { padding: 32px; }
        .levels { list-style: none; position: relative; display: grid; gap: 12px; min-width: 0; }
        .lvl { min-width: 0; }
        .levels::before { content: ''; position: absolute; left: 21px; top: 20px; bottom: 20px; border-left: 2px dotted var(--line-soft); }
        .lvl-head { position: relative; width: 100%; display: grid; grid-template-columns: 44px 1fr auto; gap: 16px; align-items: center; text-align: left;
          padding: 12px; background: none; border: 1px solid transparent; border-radius: 6px; color: var(--text); }
        .lvl-head:hover, .lvl-head[aria-expanded='true'] { border-color: var(--line-soft); background: color-mix(in srgb, var(--desktop) 40%, var(--window)); }
        .lvl-node { width: 44px; height: 44px; display: grid; place-items: center; border-radius: 50%; border: 2px solid var(--line); background: var(--window); font-size: 18px; position: relative; z-index: 1; }
        .lvl-done .lvl-node { background: var(--titlebar); }
        .lvl-active .lvl-node { background: var(--lilac); }
        .lvl-current .lvl-node { background: var(--accent); color: var(--accent-contrast); box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 25%, transparent); animation: pulse 2s ease-in-out infinite; }
        [data-theme='night'] .lvl-current .lvl-node { border-color: var(--gold); }
        @keyframes pulse { 50% { box-shadow: 0 0 0 9px color-mix(in srgb, var(--accent) 6%, transparent); } }
        .lvl-meta { display: grid; gap: 2px; min-width: 0; }
        .lvl-no { font-size: 14px; color: var(--accent); }
        .lvl-org { font-size: 26px; line-height: 1.1; }
        .lvl-dates { font-size: 15px; }
        .lvl-xp { font-size: 14px; padding: 2px 10px; border: 1px solid var(--line-soft); border-radius: 999px; white-space: nowrap; color: var(--muted); }
        .lvl-body { overflow: hidden; padding-left: 72px; }
        .heartbar { display: flex; align-items: center; gap: 2px; margin: 4px 0 12px; }
        .lvl-bullets { display: grid; gap: 8px; padding: 0 0 12px 18px; list-style: disc; }
        .lvl-bullets li::marker { color: var(--accent); }
        @media (max-width: 640px) {
          .exp-inner { padding: 20px; }
          .lvl-head { grid-template-columns: 44px minmax(0, 1fr); gap: 12px; }
          .lvl-xp { grid-column: 2; justify-self: start; white-space: normal; }
          .lvl-body { padding-left: 12px; }
          .levels::before { display: none; }
        }
      `}</style>
    </Section>
  )
}
