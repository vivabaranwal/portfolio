import Window from '../os/Window'
import CameraFrame from '../os/CameraFrame'
import Mascot from '../os/Mascot'
import PixelIcon from '../os/PixelIcon'
import { Washi, CutOut } from '../os/Stickers'
import { PROFILE } from '../data/profile'
import { useSound } from '../hooks/useSound'
import photo from '../assets/photo-home.webp'

export default function Home() {
  const { play } = useSound()
  return (
    <div className="home-wrap">
      <Window id="home" title="home — viva.exe" icon="computer" className="home-win" bodyClass="home-body">
        <div className="home-text">
          <p className="hello"><CutOut word="hi!" label="hi" /> <span className="pixel muted">i'm</span></p>
          <h1 className="serif home-name">{PROFILE.name}</h1>
          <p className="home-role pixel">{PROFILE.roles.join(' · ')}</p>
          <p className="serif home-tag">building ideas into <em>products</em></p>
          <p className="home-now muted">{PROFILE.now}</p>
          <div className="home-cta">
            <a className="btn btn-primary" href="#projects" onClick={() => play('click')}><PixelIcon name="folder" size={18} /> See my work</a>
            <a className="btn" href="/Viva_Baranwal_Resume.pdf" target="_blank" rel="noopener noreferrer" onClick={() => play('click')}><PixelIcon name="note" size={18} /> Resume</a>
            <a className="btn" href="#contact" onClick={() => play('click')}><PixelIcon name="chat" size={18} /> Say hi</a>
          </div>
        </div>
        <div className="home-photo">
          <Washi style={{ top: -6, right: 40, transform: 'rotate(8deg)', zIndex: 2 }} />
          <CameraFrame src={photo} alt="Viva Baranwal smiling and giving a thumbs-up, in a white shirt in front of a green-lined wall" />
          <div className="home-mascot"><Mascot size={56} /></div>
        </div>
      </Window>
      <style>{`
        .home-wrap { position: relative; z-index: 2; max-width: 1080px; margin: 0 auto; padding: 40px 16px 24px; }
        .home-body { display: grid; grid-template-columns: 1.1fr 1fr; gap: 40px; align-items: center; padding: 40px 40px 44px; }
        .hello { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; }
        .home-name { font-size: clamp(48px, 7vw, 84px); line-height: 1; margin-bottom: 12px; }
        .home-role { font-size: 16px; color: var(--accent); margin-bottom: 16px; }
        .home-tag { font-size: clamp(24px, 3vw, 32px); line-height: 1.2; margin-bottom: 12px; }
        .home-now { margin-bottom: 28px; max-width: 46ch; }
        .home-cta { display: flex; flex-wrap: wrap; gap: 12px; }
        .home-photo { position: relative; padding: 24px 12px 12px; }
        .home-mascot { position: absolute; right: -4px; bottom: -18px; }
        @media (max-width: 860px) {
          .home-wrap { padding: 20px 12px 16px; }
          .home-body { grid-template-columns: 1fr; gap: 28px; padding: 24px 20px 32px; }
          .home-photo { order: -1; max-width: 280px; margin: 0 auto; width: 100%; }
          .home-cta .btn { flex: 1 1 auto; justify-content: center; }
        }
      `}</style>
    </div>
  )
}
