import Window from '../os/Window'
import Section from './Section'
import { ABOUT_PARAGRAPHS, STATUS } from '../data/about'
import { Washi } from '../os/Stickers'

export default function About() {
  return (
    <Section>
      <Window id="about" title="About.txt — Notepad" icon="note" bodyClass="about-body">
        <div className="about-menu pixel" aria-hidden="true"><span>File</span><span>Edit</span><span>Format</span><span>View</span></div>
        <div className="about-grid">
          <article className="about-note ruled">
            <h3 className="sec-h">A little <em>about</em> me</h3>
            {ABOUT_PARAGRAPHS.map((p, i) => <p key={i}>{p}</p>)}
          </article>
          <aside className="win status" aria-labelledby="status-h">
            <Washi tone="lilac" style={{ top: -12, right: 18, transform: 'rotate(7deg)' }} />
            <div className="titlebar"><h3 className="pixel" id="status-h" style={{ fontSize: 15, fontWeight: 400 }}>System status</h3></div>
            <dl>
              {STATUS.map(([k, v]) => (
                <div key={k} className="status-row"><dt className="pixel">&gt; {k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
            <div className="status-bar" aria-hidden="true"><span /></div>
          </aside>
        </div>
      </Window>
      <style>{`
        .about-menu { display: flex; gap: 16px; padding: 6px 16px; border-bottom: 1px solid var(--line-soft); color: var(--muted); }
        .about-grid { display: grid; grid-template-columns: 1.5fr 1fr; gap: 32px; padding: 32px; align-items: start; }
        .about-note { line-height: 32px; padding-top: 2px; }
        .about-note p { margin-bottom: 32px; max-width: 62ch; }
        .about-note p:last-child { margin-bottom: 0; }
        .status { position: relative; overflow: visible; }
        .status dl { padding: 16px; display: grid; gap: 10px; }
        .status-row { display: grid; grid-template-columns: 120px 1fr; gap: 8px; align-items: baseline; }
        .status-row dt { color: var(--muted); }
        .status-bar { margin: 0 16px 16px; height: 16px; border: 1px solid var(--line); background: repeating-linear-gradient(90deg, var(--titlebar) 0 12px, transparent 12px 14px); }
        [data-theme='night'] .status-bar { background: repeating-linear-gradient(90deg, var(--accent) 0 12px, transparent 12px 14px); }
        @media (max-width: 860px) { .about-grid { grid-template-columns: 1fr; padding: 20px; gap: 28px; } .status-row { grid-template-columns: 110px 1fr; } }
      `}</style>
    </Section>
  )
}
