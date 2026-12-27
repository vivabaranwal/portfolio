import { useState } from 'react'
import Window from '../os/Window'
import PixelIcon from '../os/PixelIcon'
import Section from './Section'
import { PROFILE } from '../data/profile'
import { useSound } from '../hooks/useSound'

const REPLIES = [
  { id: 'email', label: 'Email', me: 'can i email you?', you: null },
  { id: 'linkedin', label: 'LinkedIn', me: 'linkedin?', you: 'here you go, opening LinkedIn ↗', href: PROFILE.links.linkedin },
  { id: 'github', label: 'GitHub', me: 'show me your code', you: 'all of it lives on GitHub ↗', href: PROFILE.links.github },
  { id: 'leetcode', label: 'LeetCode', me: 'leetcode?', you: 'I\'m vivabaranwal on LeetCode ↗', href: PROFILE.links.leetcode },
]

export default function Contact() {
  const { play } = useSound()
  const [log, setLog] = useState([
    { from: 'viva', text: "hi! I'm open to internships, collaborations and interesting problems." },
    { from: 'viva', text: 'pick a way to reach me ♡' },
  ])
  const [copied, setCopied] = useState(false)

  const choose = async r => {
    play('click')
    const next = [{ from: 'you', text: r.me }]
    if (r.id === 'email') {
      try { await navigator.clipboard.writeText(PROFILE.email); setCopied(true); play('coin') } catch { /* ignore */ }
      next.push({ from: 'viva', text: `${PROFILE.email}, copied ♡`, href: `mailto:${PROFILE.email}` })
      setTimeout(() => setCopied(false), 2000)
    } else {
      next.push({ from: 'viva', text: r.you, href: r.href })
      window.open(r.href, '_blank', 'noopener,noreferrer')
    }
    setLog(l => [...l, ...next].slice(-10))
  }

  return (
    <Section narrow>
      <Window id="contact" title="Chat — viva ♡" icon="chat" bodyClass="chat-body">
        <div className="chat-tools pixel" aria-hidden="true">
          <span><PixelIcon name="user" size={20} /> Profile</span><span><PixelIcon name="heart" size={20} /> Love</span>
        </div>
        <div className="chat-log" role="log" aria-live="polite" aria-label="Chat">
          {log.map((m, i) => (
            <div key={i} className={`msg msg-${m.from}`}>
              <span className="pixel msg-name">{m.from === 'viva' ? 'viva' : 'you'}</span>
              {m.href
                ? <a className="bubble" href={m.href} target={m.href.startsWith('mailto') ? undefined : '_blank'} rel="noopener noreferrer">{m.text}</a>
                : <span className="bubble">{m.text}</span>}
            </div>
          ))}
        </div>
        <div className="chat-replies">
          <p className="pixel muted" style={{ fontSize: 14 }}>Quick replies</p>
          <div className="reply-row">
            {REPLIES.map(r => (
              <button key={r.id} type="button" className="btn reply" onClick={() => choose(r)}>
                {r.id === 'email' && copied ? 'Copied ♡' : r.label}
              </button>
            ))}
          </div>
        </div>
        <div className="statusline pixel muted" aria-hidden="true"><span>viva is usually quick to reply</span></div>
      </Window>
      <style>{`
        .chat-tools { display: flex; gap: 20px; padding: 8px 16px; border-bottom: 1px solid var(--line-soft); color: var(--muted); }
        .chat-tools span { display: inline-flex; align-items: center; gap: 6px; }
        .chat-log { display: grid; gap: 12px; padding: 24px; min-height: 240px; max-height: 420px; overflow: auto; background: color-mix(in srgb, var(--desktop) 30%, var(--window)); }
        .msg { display: grid; gap: 2px; justify-items: start; }
        .msg-you { justify-items: end; }
        .msg-name { font-size: 14px; color: var(--accent); }
        .msg-you .msg-name { color: var(--muted); }
        .bubble { max-width: 46ch; padding: 8px 14px; border: 1px solid var(--line); border-radius: 12px 12px 12px 2px; background: var(--window); color: var(--text); text-decoration: none; }
        .msg-you .bubble { border-radius: 12px 12px 2px 12px; background: var(--titlebar); }
        [data-theme='night'] .msg-you .bubble { background: var(--lilac); }
        a.bubble { text-decoration: underline; text-decoration-color: var(--accent); text-underline-offset: 3px; }
        .chat-replies { padding: 16px 24px 20px; border-top: 1px solid var(--line-soft); }
        .reply-row { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
        .reply { border-radius: 999px; }
        @media (max-width: 860px) { .chat-log { padding: 16px; } .chat-replies { padding: 16px; } .reply { flex: 1 1 40%; justify-content: center; } }
      `}</style>
    </Section>
  )
}
