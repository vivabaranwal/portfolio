import { useEffect, useState } from 'react'
import { SoundContext, useSoundEngine } from './hooks/useSound'
import { ThemeContext, useThemeEngine } from './hooks/useTheme'
import { WindowsContext, useWindowsEngine } from './hooks/useWindows'
import { SECTIONS } from './data/nav'
import BootScreen from './os/BootScreen'
import MenuBar from './os/MenuBar'
import Taskbar from './os/Taskbar'
import DesktopIcons from './os/DesktopIcons'
import NightSky from './os/NightSky'
import EasterEggs from './os/EasterEggs'
import ContextMenu from './os/ContextMenu'
import { StickerStyles } from './os/Stickers'
import Home from './sections/Home'
import About from './sections/About'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Research from './sections/Research'
import Blog from './sections/Blog'
import Contact from './sections/Contact'
import ShutDown from './sections/ShutDown'

function useActiveSection(windows) {
  const [active, setActive] = useState('home')
  useEffect(() => {
    const els = SECTIONS.map(s => document.getElementById(s.id)).filter(Boolean)
    const obs = new IntersectionObserver(entries => {
      const vis = entries.filter(e => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)
      if (vis[0]) setActive(vis[0].target.id)
    }, { rootMargin: '-30% 0px -50% 0px', threshold: [0, 0.25, 0.5] })
    els.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [windows])
  return active
}

export default function App() {
  const sound = useSoundEngine()
  const themeApi = useThemeEngine(sound.play)
  const wm = useWindowsEngine(sound.play)
  const active = useActiveSection(wm.state)
  const [wallpaper, setWallpaper] = useState(() => { try { return localStorage.getItem('vivaos-wallpaper') || 'dots' } catch { return 'dots' } })

  useEffect(() => { try { localStorage.setItem('vivaos-wallpaper', wallpaper) } catch { /* ignore */ } }, [wallpaper])

  useEffect(() => {
    const title = document.title
    const onVis = () => { document.title = document.hidden ? 'come back ♡' : title }
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  return (
    <SoundContext.Provider value={sound}>
      <ThemeContext.Provider value={themeApi}>
        <WindowsContext.Provider value={wm}>
          <StickerStyles />
          <NightSky />
          <BootScreen />
          <a href="#home" className="skip pixel">Skip to content</a>
          <MenuBar active={active} />
          <DesktopIcons />
          <main className={`desktop wp-${wallpaper}`}>
            <Home />
            <About />
            <Projects />
            <Experience />
            <Research />
            <Blog />
            <Contact />
            <ShutDown />
          </main>
          <Taskbar active={active} />
          <EasterEggs />
          <ContextMenu wallpaper={wallpaper} setWallpaper={setWallpaper} />
          <style>{`
            .desktop { position: relative; min-height: calc(100vh - 44px); }
            .wp-dots { background-image: radial-gradient(var(--line-soft) 1px, transparent 1px); background-size: 24px 24px; }
            .wp-grid { background-image: linear-gradient(var(--line-soft) 1px, transparent 1px), linear-gradient(90deg, var(--line-soft) 1px, transparent 1px); background-size: 32px 32px; }
            [data-theme='night'] .desktop.wp-dots, [data-theme='night'] .desktop.wp-plain { background-image: none; }
            .skip { position: absolute; left: -9999px; }
            .skip:focus { left: 8px; top: 8px; z-index: 200; background: var(--window); padding: 8px 12px; border: 1px solid var(--line); }
            @media (min-width: 861px) { .desktop { padding-top: 56px; min-height: 100vh; } }
            @media (min-width: 1181px) { .desktop { padding-left: 112px; } }
          `}</style>
        </WindowsContext.Provider>
      </ThemeContext.Provider>
    </SoundContext.Provider>
  )
}
