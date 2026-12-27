import { useState } from 'react'
import Window from '../os/Window'
import Dialog from '../os/Dialog'
import PixelIcon from '../os/PixelIcon'
import Section from './Section'
import { PROJECTS } from '../data/projects'
import { useSound } from '../hooks/useSound'

function Links({ p }) {
  return (
    <div className="proj-links">
      {p.live && <a className="btn btn-primary" href={p.live} target="_blank" rel="noopener noreferrer">Live ↗</a>}
      <a className="btn" href={p.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
    </div>
  )
}

function ProjectDetail({ p }) {
  return (
    <div className="proj-detail">
      <p className="pixel muted">{p.tag}{p.org ? ` · Built @ ${p.org}` : ''}</p>
      <h3 className="sec-h">{p.name}</h3>
      <h4 className="pixel det-h">The problem</h4>
      <p>{p.problem}</p>
      <h4 className="pixel det-h">What I built</h4>
      <p>{p.built}</p>
      <h4 className="pixel det-h">Stack</h4>
      <ul className="chips">{p.stack.map(s => <li key={s} className="chip">{s}</li>)}</ul>
      <Links p={p} />
    </div>
  )
}

export default function Projects() {
  const [open, setOpen] = useState(null)
  const { play } = useSound()
  const featured = PROJECTS.filter(p => p.featured)
  const more = PROJECTS.filter(p => !p.featured)

  const openFrom = (p, e) => {
    const r = e.currentTarget.getBoundingClientRect()
    setOpen({ p, origin: { x: r.left + r.width / 2, y: r.top + r.height / 2 } })
  }

  return (
    <Section>
      <Window id="projects" title="Projects" icon="folder" bodyClass="proj-body">
        <div className="addr pixel"><span className="muted">Address</span><span className="addr-box"><PixelIcon name="folder" size={16} /> C:\VIVA\Projects\</span></div>
        <div className="proj-inner">
          <h3 className="sec-h">Things I've <em>shipped</em></h3>
          <p className="sec-lede">Five are live right now. Open any file for the problem, what I built and the full stack.</p>
          <ul className="proj-grid">
            {featured.map(p => (
              <li key={p.id} className="proj-card">
                <div className="proj-top">
                  <PixelIcon name="note" size={32} />
                  <div style={{ minWidth: 0 }}>
                    <h4 className="serif proj-name">{p.name}</h4>
                    <p className="pixel muted" style={{ fontSize: 14 }}>{p.tag}</p>
                  </div>
                  {p.live && <span className="live-dot pixel" title="Live">● live</span>}
                </div>
                {p.org && <p className="chip org">Built @ {p.org}</p>}
                <p className="proj-desc">{p.built}</p>
                <ul className="chips">
                  {p.stack.slice(0, 4).map(s => <li key={s} className="chip">{s}</li>)}
                  {p.stack.length > 4 && <li className="chip">+{p.stack.length - 4}</li>}
                </ul>
                <div className="proj-actions">
                  <button type="button" className="btn" onClick={e => openFrom(p, e)} onMouseEnter={() => play('hover')}>Open file</button>
                  <Links p={p} />
                </div>
              </li>
            ))}
          </ul>
          <h4 className="pixel more-h">More files</h4>
          <ul className="files">
            {more.map(p => (
              <li key={p.id}>
                <button type="button" className="file-icon" onClick={e => openFrom(p, e)} onMouseEnter={() => play('hover')}>
                  <PixelIcon name="note" size={40} />
                  <span className="pixel">{p.name}</span>
                  <span className="muted" style={{ fontSize: 14 }}>GitHub only</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="statusline pixel muted" aria-hidden="true"><span>{PROJECTS.length} object(s)</span><span>viva.exe</span></div>
      </Window>
      {open && (
        <Dialog title={`${open.p.name}.txt`} icon="note" origin={open.origin} onClose={() => setOpen(null)} label={open.p.name}>
          <ProjectDetail p={open.p} />
        </Dialog>
      )}
      <style>{`
        .addr { display: flex; align-items: center; gap: 10px; padding: 8px 16px; border-bottom: 1px solid var(--line-soft); }
        .addr-box { flex: 1; display: inline-flex; align-items: center; gap: 8px; padding: 2px 10px; border: 1px solid var(--line);
          background: var(--window); box-shadow: inset 1px 1px 0 var(--bevel-lo); min-width: 0; overflow: hidden; white-space: nowrap; }
        .proj-inner { padding: 32px; }
        .proj-grid { list-style: none; display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 16px; }
        .proj-card { display: flex; flex-direction: column; gap: 12px; padding: 20px; border: 1px solid var(--line-soft); border-radius: 6px;
          background: color-mix(in srgb, var(--desktop) 45%, var(--window)); transition: border-color .15s, transform .15s; }
        .proj-card:hover { border-color: var(--line); transform: translateY(-2px); }
        .proj-top { display: flex; gap: 12px; align-items: center; }
        .proj-name { font-size: 26px; line-height: 1.1; }
        .live-dot { margin-left: auto; font-size: 14px; color: var(--accent); white-space: nowrap; }
        .org { align-self: flex-start; color: var(--accent); border-color: var(--accent); }
        .proj-desc { flex: 1; }
        .chips { list-style: none; display: flex; flex-wrap: wrap; gap: 6px; }
        .proj-actions { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
        .proj-links { display: flex; flex-wrap: wrap; gap: 8px; }
        .proj-actions .btn, .proj-links .btn { min-height: 40px; padding: 6px 14px; font-size: 15px; }
        .more-h { margin: 32px 0 12px; color: var(--muted); }
        .files { list-style: none; display: flex; flex-wrap: wrap; gap: 16px; }
        .file-icon { display: flex; flex-direction: column; align-items: center; gap: 4px; width: 136px; padding: 10px 6px; text-align: center;
          background: none; border: 1px dashed transparent; border-radius: 4px; color: var(--text); }
        .file-icon:hover { border-color: var(--line-soft); background: var(--chip); }
        .statusline { display: flex; justify-content: space-between; padding: 6px 16px; border-top: 1px solid var(--line-soft); font-size: 14px; }
        .det-h { margin: 20px 0 6px; color: var(--accent); }
        .proj-detail .chips { margin-bottom: 20px; }
        @media (max-width: 860px) { .proj-inner { padding: 20px; } .proj-grid { grid-template-columns: 1fr; } }
      `}</style>
    </Section>
  )
}
