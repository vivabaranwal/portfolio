export const FEATURED_POST = {
  title: "Nobody Told Me AI Doesn't Understand Words",
  date: '2026-06-26',
  blurb: 'What embeddings are, and why understanding them changes how you build with AI.',
  url: 'https://myhobiesmetime.blogspot.com/2026/06/nobody-told-me-ai-doesnt-understand.html',
}

// Every Markdown file in src/posts (except files starting with "_")
// shows up automatically with its title, date and reading time.
const files = import.meta.glob('../posts/*.md', { query: '?raw', import: 'default', eager: true })

function parse(path, raw) {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
  const meta = {}
  if (m) m[1].split('\n').forEach(l => { const i = l.indexOf(':'); if (i > 0) meta[l.slice(0, i).trim()] = l.slice(i + 1).trim() })
  const body = m ? m[2] : raw
  const words = body.replace(/[#*_>`-]/g, ' ').split(/\s+/).filter(Boolean).length
  return { slug: path.split('/').pop().replace(/\.md$/, ''), title: meta.title, date: meta.date, minutes: Math.max(1, Math.round(words / 200)), body }
}

export const POSTS = Object.entries(files)
  .filter(([p]) => !p.split('/').pop().startsWith('_'))
  .map(([p, raw]) => parse(p, raw))
  .filter(p => p.title)
  .sort((a, b) => String(b.date).localeCompare(String(a.date)))
