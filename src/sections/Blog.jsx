import Window from '../os/Window'
import PixelIcon from '../os/PixelIcon'
import Section from './Section'
import { FEATURED_POST, POSTS } from '../data/blog'

const fmt = d => (d ? new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '')

export default function Blog() {
  return (
    <Section narrow>
      <Window id="blog" title="Note — Blog" icon="pen" bodyClass="blog-body">
        <div className="blog-inner">
          <h3 className="sec-h">Things I <em>write</em></h3>
          <a className="post-card" href={FEATURED_POST.url} target="_blank" rel="noopener noreferrer">
            <PixelIcon name="pen" size={32} />
            <span style={{ minWidth: 0 }}>
              <span className="pixel muted" style={{ fontSize: 14 }}>{fmt(FEATURED_POST.date)} · on my blog ↗</span>
              <span className="serif post-title">{FEATURED_POST.title}</span>
              <span className="post-blurb">{FEATURED_POST.blurb}</span>
            </span>
          </a>

          {POSTS.length > 0 && (
            <ul className="post-list">
              {POSTS.map(p => (
                <li key={p.slug} className="post-row">
                  <span className="serif" style={{ fontSize: 22 }}>{p.title}</span>
                  <span className="pixel muted" style={{ fontSize: 14 }}>{fmt(p.date)} · {p.minutes} min read</span>
                </li>
              ))}
            </ul>
          )}

          <div className="win blank-note" aria-label="Empty post template">
            <div className="titlebar"><PixelIcon name="note" size={16} /><span className="pixel" style={{ fontSize: 14 }}>untitled.md</span></div>
            <div className="ruled blank-paper">
              <p className="pixel blank-label">Title</p>
              <div className="blank-line" />
              <p className="pixel blank-label">Content</p>
              <div className="blank-line" /><div className="blank-line" /><div className="blank-line" />
            </div>
          </div>
        </div>
      </Window>
      <style>{`
        .blog-inner { padding: 32px; display: grid; gap: 20px; }
        .post-card { display: grid; grid-template-columns: 32px 1fr; gap: 16px; padding: 20px; border: 1px solid var(--line); border-radius: 6px;
          color: var(--text); text-decoration: none; background: color-mix(in srgb, var(--desktop) 40%, var(--window)); box-shadow: 3px 3px 0 var(--shadow); }
        .post-card:hover { transform: translateY(-2px); }
        .post-card > span { display: grid; gap: 4px; }
        .post-title { font-size: 28px; line-height: 1.15; }
        .post-blurb { color: var(--muted); }
        .post-list { list-style: none; display: grid; gap: 8px; }
        .post-row { display: grid; gap: 2px; padding: 12px 0; border-bottom: 1px solid var(--line-soft); }
        .blank-note { box-shadow: 3px 3px 0 var(--shadow); }
        .blank-paper { padding: 16px 24px 24px; line-height: 32px; min-height: 220px; }
        .blank-label { color: var(--accent); font-size: 15px; line-height: 32px; }
        .blank-line { height: 32px; }
        @media (max-width: 860px) { .blog-inner { padding: 20px; } }
      `}</style>
    </Section>
  )
}
