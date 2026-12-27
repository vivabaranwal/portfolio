# viva.exe — portfolio of Viva Baranwal

My portfolio, dressed as a small retro computer: classy first, playful second.
Two themes (Rose Paper by day, Midnight Silk by night), pixel icons, window chrome,
generated sounds and a few hidden surprises.

**stack:** React, Vite, Tailwind 4, Framer Motion

### to run it

```bash
npm install
npm run dev
```

### where things live

- `src/data/` — all the content (projects, experience, research, blog, about)
- `src/sections/` — one file per window (Home, About, Projects, Experience, Research, Blog, Contact, ShutDown)
- `src/os/` — the desktop pieces: `Window`, `Dialog`, `Taskbar`, `MenuBar`, `DesktopIcons`, `PixelIcon`, the mascot and stickers
- `src/hooks/` — `useSound` (Web Audio, no audio files), `useTheme`, `useWindows`
- `src/posts/` — blog posts. Copy `_template.md`, fill in the front matter and text, and the post shows up in the Blog window with its date and reading time.

[vivabaranwal.vercel.app](https://vivabaranwal.vercel.app/) · [linkedin](https://linkedin.com/in/viva-baranwal-224151279)
