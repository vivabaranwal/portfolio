// Original 16×16 pixel icons, drawn as SVG rects. One style, one grid.
// k = ink outline, a = accent, p = title pink / night navy, w = window,
// l = lilac, g = gold, s = silver, c = cheek

const COLORS = {
  k: 'var(--line)', a: 'var(--accent)', p: 'var(--titlebar)', w: 'var(--window)',
  l: 'var(--lilac)', g: 'var(--gold)', s: 'var(--silver)', c: 'var(--cheek)', m: 'var(--accent)',
}

export const ICONS = {
  heart: [
    '................', '................', '..kkkk....kkkk..', '.kaaaak..kaaaak.',
    'kawwaaakkaaaaaak', 'kawaaaaaaaaaaaak', 'kaaaaaaaaaaaaaak', 'kaaaaaaaaaaaaaak',
    '.kaaaaaaaaaaaak.', '..kaaaaaaaaaak..', '...kaaaaaaaak...', '....kaaaaaak....',
    '.....kaaaak.....', '......kaak......', '.......kk.......', '................',
  ],
  heartEmpty: [
    '................', '................', '..kkkk....kkkk..', '.k....k..k....k.',
    'k......kk......k', 'k..............k', 'k..............k', 'k..............k',
    '.k............k.', '..k..........k..', '...k........k...', '....k......k....',
    '.....k....k.....', '......k..k......', '.......kk.......', '................',
  ],
  computer: [
    '................', '.kkkkkkkkkkkkkk.', '.kppppppppppppk.', '.kpkkkkkkkkkkpk.',
    '.kpkllllllllkpk.', '.kpkllglllllkpk.', '.kpklllllllgkpk.', '.kpkllllllllkpk.',
    '.kpkkkkkkkkkkpk.', '.kppppppppppppk.', '.kkkkkkkkkkkkkk.', '......kppk......',
    '....kkkkkkkk....', '...kppppppppk...', '...kkkkkkkkkk...', '................',
  ],
  folder: [
    '................', '................', '.kkkkk..........', 'kpppppk.........',
    'kppppppkkkkkkkk.', 'kpppppppppppppk.', 'kkkkkkkkkkkkkkkk', 'kwwwwwwwwwwwwwwk',
    'kwwwwwwwwwwwwwwk', 'kwwwwwwaawaawwwk', 'kwwwwwwaaaaawwwk', 'kwwwwwwwaaawwwwk',
    'kwwwwwwwwawwwwwk', 'kwwwwwwwwwwwwwwk', 'kkkkkkkkkkkkkkkk', '................',
  ],
  note: [
    '................', '..kkkkkkkkk.....', '..kwwwwwwwkk....', '..kwwwwwwwkwk...',
    '..kwkkkkwwkkkk..', '..kwwwwwwwwwwk..', '..kwkkkkkkkwwk..', '..kwwwwwwwwwwk..',
    '..kwkkkkkkkwwk..', '..kwwwwwwwwwwk..', '..kwkkkkkwwwwk..', '..kwwwwwwwwwwk..',
    '..kwwwwwwwaawk..', '..kwwwwwwwwwwk..', '..kkkkkkkkkkkk..', '................',
  ],
  star: [
    '................', '.......kk.......', '......kggk......', '......kggk......',
    '.....kggggk.....', 'kkkkkkggggkkkkkk', 'kggggggggggwgggk', '.kggggggggggggk.',
    '..kggggggggggk..', '...kggggggggk...', '...kgggkkgggk...', '..kgggk..kgggk..',
    '..kggk....kggk..', '.kgk........kgk.', '.kk..........kk.', '................',
  ],
  book: [
    '................', '..kkkkkkkkkkkk..', '..kpppppppppppk.', '..kpkkkkkkkkppk.',
    '..kpkwwwwwwkppk.', '..kpkkkkkkkkppk.', '..kppppppppppk..', '..kppppppppppk..',
    '..kppppgpppppk..', '..kpppgggppppk..', '..kppppgpppppk..', '..kppppppppppk..',
    '..kkkkkkkkkkkk..', '..kwwwwwwwwwwk..', '..kkkkkkkkkkkk..', '................',
  ],
  pen: [
    '................', '............kk..', '...........kaak.', '..........kaaak.',
    '.........kaaak..', '........kaaak...', '.......kaaak....', '......kaaak.....',
    '.....kaaak......', '....kgaak.......', '...kggak........', '...kggk.........',
    '..kkkk..........', '..kk............', '................', '................',
  ],
  chat: [
    '................', '.kkkkkkkkkkkkkk.', 'kwwwwwwwwwwwwwwk', 'kwwwwwwwwwwwwwwk',
    'kwwkkwwkkwwkkwwk', 'kwwkkwwkkwwkkwwk', 'kwwwwwwwwwwwwwwk', 'kwwwwwwwwwwwwwwk',
    '.kkkkwwkkkkkkkk.', '....kwk.........', '....kk..........', '................',
    '................', '................', '................', '................',
  ],
  user: [
    '................', '.....kkkkkk.....', '....kwwwwwwk....', '...kwwwwwwwwk...',
    '...kwkwwwwkwk...', '...kwwwwwwwwk...', '...kwcwwwwcwk...', '....kwwkkwwk....',
    '.....kwwwwk.....', '...kkkkkkkkkk...', '..kppppppppppk..', '.kppppppppppppk.',
    '.kppppppppppppk.', '.kppppppppppppk.', '.kkkkkkkkkkkkkk.', '................',
  ],
  sun: [
    '................', '.......gg.......', '...g...gg...g...', '....g......g....',
    '......gggg......', '.....gggggg.....', '.gg.gggggggg.gg.', '.gg.gggggggg.gg.',
    '.....gggggg.....', '......gggg......', '....g......g....', '...g...gg...g...',
    '.......gg.......', '................', '................', '................',
  ],
  moon: [
    '................', '......kkkk......', '....kkggk.......', '...kggk.........',
    '..kggk..........', '..kggk..........', '.kggk...........', '.kggk...........',
    '.kggk...........', '.kgggk......k...', '..kgggkk..kkk...', '..kggggkkkggk...',
    '...kgggggggk....', '....kkgggkk.....', '......kkk.......', '................',
  ],
  soundOn: [
    '................', '.......kk.......', '......kwk.......', '.....kwwk..k....',
    '.kkkkwwwk...k...', '.kwwwwwwk.k..k..', '.kwwwwwwk..k.k..', '.kwwwwwwk..k.k..',
    '.kwwwwwwk.k..k..', '.kkkkwwwk...k...', '.....kwwk..k....', '......kwk.......',
    '.......kk.......', '................', '................', '................',
  ],
  soundOff: [
    '................', '.......kk.......', '......kwk.......', '.....kwwk.......',
    '.kkkkwwwk.......', '.kwwwwwwk.k...k.', '.kwwwwwwk..k.k..', '.kwwwwwwk...k...',
    '.kwwwwwwk..k.k..', '.kkkkwwwk.k...k.', '.....kwwk.......', '......kwk.......',
    '.......kk.......', '................', '................', '................',
  ],
  music: [
    '................', '......kkkkkkkk..', '......kaaaaaak..', '......kkkkkkak..',
    '......k.....ak..', '......k.....ak..', '......k.....ak..', '......k.....ak..',
    '......k...kkak..', '..kkkkk..kaaak..', '.kaaaak...kkk...', '.kaaaak.........',
    '..kkkk..........', '................', '................', '................',
  ],
  sparkle: [
    '................', '.......k........', '.......k........', '......kgk.......',
    '......kgk.......', '..kkkkgggkkkk...', '......kgk.......', '......kgk.......',
    '.......k........', '.......k........', '................', '................',
    '................', '................', '................', '................',
  ],
}

export default function PixelIcon({ name, size = 32, title, className = '', style }) {
  const grid = ICONS[name]
  if (!grid) return null
  const rects = []
  grid.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const c = row[x]
      if (c !== '.' && COLORS[c]) rects.push(<rect key={`${x}-${y}`} x={x} y={y} width="1.02" height="1.02" fill={COLORS[c]} />)
    }
  })
  return (
    <svg
      viewBox="0 0 16 16" width={size} height={size} className={`crisp ${className}`} style={style}
      role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title}
    >
      {rects}
    </svg>
  )
}
