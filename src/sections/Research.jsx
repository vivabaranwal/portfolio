import { useState } from 'react'
import Window from '../os/Window'
import PixelIcon from '../os/PixelIcon'
import Section from './Section'
import { RESEARCH, BADGES, CERTS } from '../data/research'
import { useSound } from '../hooks/useSound'

export default function Research() {
  const { play } = useSound()
  const [seen, setSeen] = useState({})
  return (
    <Section>
      <Window id="research" title="Research & achievements" icon="book" bodyClass="res-body">
        <div className="res-inner">
          <h3 className="sec-h"><em>Research</em> folder</h3>
          <ul className="papers">
            {RESEARCH.map(r => (
              <li key={r.id} className="paper">
                <PixelIcon name="book" size={32} />
                <div style={{ minWidth: 0 }}>
                  <p className="pixel paper-status">{r.status}</p>
                  {r.title ? <h4 className="serif paper-title">{r.title}</h4> : <h4 className="serif paper-title">{r.topic}</h4>}
                  {r.venue && <p className="muted">{r.venue}</p>}
                  {r.doi && <a className="paper-doi" href={`https://doi.org/${r.doi}`} target="_blank" rel="noopener noreferrer">DOI: {r.doi} ↗</a>}
                </div>
              </li>
            ))}
          </ul>

          <h3 className="sec-h" style={{ marginTop: 40 }}>Unlocked <em>badges</em></h3>
          <ul className="badges">
            {BADGES.map((b, i) => (
              <li key={b.title}>
                <button type="button" className={`badge ${seen[i] ? 'seen' : ''}`} onClick={() => { play('achieve'); setSeen(s => ({ ...s, [i]: true })) }}>
                  <span className="badge-icon" aria-hidden="true"><PixelIcon name="star" size={28} /><PixelIcon name="sparkle" size={16} className="spark" /></span>
                  <span className="pixel badge-label">Achievement unlocked</span>
                  <span className="badge-title">{b.title}</span>
                  <span className="muted" style={{ fontSize: 15 }}>{b.note}</span>
                </button>
              </li>
            ))}
          </ul>

          <h3 className="sec-h" style={{ marginTop: 40 }}>Certifications</h3>
          <ul className="certs">
            {CERTS.map(c => (
              <li key={c.name}><span>{c.name}</span>{c.status && <span className="chip">{c.status}</span>}</li>
            ))}
          </ul>
        </div>
      </Window>
      <style>{`
        .res-inner { padding: 32px; }
        .papers { list-style: none; display: grid; gap: 12px; margin-top: 16px; }
        .paper { display: grid; grid-template-columns: 32px 1fr; gap: 16px; padding: 16px; border: 1px solid var(--line-soft); border-radius: 6px; }
        .paper-status { font-size: 14px; color: var(--accent); }
        .paper-title { font-size: 22px; line-height: 1.25; margin: 2px 0 4px; }
        .paper-doi { color: var(--accent); font-size: 15px; word-break: break-all; }
        .badges { list-style: none; display: grid; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); gap: 12px; margin-top: 16px; }
        .badge { width: 100%; height: 100%; display: grid; gap: 4px; justify-items: start; text-align: left; padding: 16px; border: 1px solid var(--line-soft);
          border-radius: 6px; background: color-mix(in srgb, var(--desktop) 40%, var(--window)); color: var(--text); }
        .badge:hover { border-color: var(--gold); }
        .badge-icon { position: relative; }
        .badge-icon .spark { position: absolute; top: -6px; right: -12px; animation: spark 2.4s ease-in-out infinite; }
        .badge.seen .spark { animation-duration: .6s; }
        @keyframes spark { 0%, 100% { opacity: .2; transform: scale(.7); } 50% { opacity: 1; transform: scale(1); } }
        .badge-label { font-size: 14px; color: var(--accent); }
        [data-theme='night'] .badge-label { color: var(--gold); }
        .badge-title { font-weight: 600; }
        .certs { list-style: none; margin-top: 12px; border-top: 1px solid var(--line-soft); }
        .certs li { display: flex; justify-content: space-between; gap: 12px; align-items: center; padding: 12px 0; border-bottom: 1px solid var(--line-soft); }
        @media (max-width: 860px) { .res-inner { padding: 20px; } }
      `}</style>
    </Section>
  )
}
