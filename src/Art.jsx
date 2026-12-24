/* Illustrated artwork used until real photos are added.
   These are drawings, not photographs. */

/* ---------- Team portraits ---------- */
const SKIN = ['#f3cfb3', '#e8b88f', '#c98f63', '#8d5a3a', '#f6d9c4', '#b87a4f', '#6f4429', '#edc19a']

// [skin, hair style, hair colour, shirt hue, glasses, beard]
const LOOKS = [
  [2, 'bun', '#1f1612', 170, false, false],
  [0, 'short', '#4a3320', 215, true, false],
  [4, 'bob', '#14100e', 275, false, false],
  [1, 'curly', '#2b1a12', 330, false, true],
  [5, 'long', '#120d0c', 5, false, false],
  [1, 'side', '#2a1b12', 45, false, false],
  [0, 'pony', '#a2672b', 85, false, false],
  [6, 'short', '#0e0b0a', 150, false, true],
  [4, 'bob', '#1a1210', 190, true, false],
  [3, 'short', '#120d0c', 235, true, false],
  [7, 'long', '#3a2418', 300, false, false],
]

const CAP = 'M37 52 C34 26 50 19 60 19 C72 19 86 26 83 52 C79 41 71 35 60 35 C49 35 41 41 37 52 Z'
const SIDE = 'M37 52 C33 25 52 18 64 20 C80 22 87 38 83 52 C80 42 72 33 56 35 C46 37 40 44 37 52 Z'

export function Portrait({ index = 0 }) {
  const [skinI, style, hair, shirtHue, glasses, beard] = LOOKS[index % LOOKS.length]
  const skin = SKIN[skinI]
  const id = `pg${index}`
  const back = {
    bob: 'M33 58 C28 22 46 16 60 16 C74 16 92 22 87 58 L88 80 C88 85 80 85 79 80 L79 56 L41 56 L41 80 C40 85 32 85 32 80 Z',
    long: 'M31 58 C26 20 46 14 60 14 C76 14 94 20 89 58 L92 100 L28 100 Z',
  }[style]
  return (
    <svg viewBox="0 0 120 120" className="portrait" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={`hsl(${shirtHue} 70% 62%)`} />
          <stop offset="1" stopColor={`hsl(${shirtHue + 60} 60% 28%)`} />
        </linearGradient>
      </defs>
      <rect width="120" height="120" fill={`url(#${id})`} />
      <circle cx="96" cy="22" r="26" fill="#fff" opacity="0.08" />
      {style === 'bun' && <circle cx="60" cy="15" r="11" fill={hair} />}
      {back && <path d={back} fill={hair} />}
      {style === 'curly' &&
        [[38, 42], [46, 31], [60, 27], [74, 31], [82, 42]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="11" fill={hair} />)}
      <path d="M10 122 C10 94 32 85 60 85 C88 85 110 94 110 122 Z" fill={`hsl(${shirtHue} 55% 40%)`} />
      <path d="M48 85 L60 98 L72 85 Z" fill={skin} />
      <rect x="52" y="68" width="16" height="22" rx="7" fill={skin} />
      <rect x="52" y="68" width="16" height="22" rx="7" fill="#000" opacity="0.14" />
      <circle cx="38" cy="57" r="4.5" fill={skin} />
      <circle cx="82" cy="57" r="4.5" fill={skin} />
      <ellipse cx="60" cy="55" rx="22" ry="26" fill={skin} />
      {beard && (
        <path d="M38 57 C39 82 52 87 60 87 C68 87 81 82 82 57 C77 69 69 72 60 72 C51 72 43 69 38 57 Z" fill={hair} opacity="0.95" />
      )}
      {style === 'short' && <path d={CAP} fill={hair} />}
      {style === 'side' && <path d={SIDE} fill={hair} />}
      {style === 'bob' && <path d={CAP} fill={hair} />}
      {style === 'long' && <path d={CAP} fill={hair} />}
      {style === 'bun' && <path d={CAP} fill={hair} />}
      {style === 'curly' && <path d={CAP} fill={hair} />}
      {style === 'pony' && (
        <>
          <path d={CAP} fill={hair} />
          <path d="M82 40 C98 44 100 68 90 84 C89 72 86 60 82 52 Z" fill={hair} />
        </>
      )}
      <circle cx="51" cy="55" r="2.5" fill="#1b1512" />
      <circle cx="69" cy="55" r="2.5" fill="#1b1512" />
      <path d="M46 48 Q51 45 56 48 M64 48 Q69 45 74 48" stroke="#1b1512" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.7" />
      <path d="M60 56 Q58 62 61 63" stroke="#000" strokeOpacity="0.22" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M52 66 Q60 72 68 66" stroke="#7a3b2e" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      {glasses && (
        <g stroke="#1a1d29" strokeWidth="1.8" fill="rgba(255,255,255,0.08)">
          <circle cx="51" cy="55" r="7.6" />
          <circle cx="69" cy="55" r="7.6" />
          <path d="M58.6 55 L61.4 55" fill="none" />
        </g>
      )}
    </svg>
  )
}

/* ---------- Life at Chainvero scenes ---------- */
const person = (x, y, s, fill, key) => (
  <g key={key} transform={`translate(${x} ${y}) scale(${s})`} fill={fill}>
    <circle cx="0" cy="-15" r="8" />
    <path d="M-13 16 C-13 -2 -6 -5 0 -5 C6 -5 13 -2 13 16 Z" />
  </g>
)

const STARS = [[30, 20], [90, 44], [150, 16], [210, 36], [270, 12], [330, 40], [370, 22], [60, 70], [240, 66], [310, 80]]
const CONFETTI = [[40, 60, 'a'], [80, 110, 'b'], [130, 50, 'c'], [180, 90, 'a'], [230, 40, 'b'], [280, 100, 'c'], [330, 56, 'a'], [360, 120, 'b'], [110, 150, 'c'], [300, 160, 'a']]

function scenes(h) {
  const c1 = `hsl(${h} 85% 58%)`
  const c2 = `hsl(${(h + 70) % 360} 80% 52%)`
  const glow = `hsl(${h} 90% 70%)`
  const dark = '#0b0e19'
  const ppl = `hsl(${(h + 200) % 360} 30% 14%)`
  return {
    retreat: (
      <>
        <rect width="400" height="300" fill={`url(#sky${h})`} />
        <circle cx="310" cy="86" r="30" fill="#ffd58a" opacity="0.9" />
        <path d="M0 210 L90 120 L160 190 L240 100 L330 190 L400 150 L400 300 L0 300 Z" fill={c2} opacity="0.55" />
        <path d="M0 240 L70 170 L140 230 L220 160 L310 235 L400 190 L400 300 L0 300 Z" fill={c1} opacity="0.55" />
        <rect y="250" width="400" height="50" fill="#0a1018" />
        <path d="M70 252 L110 200 L150 252 Z" fill="#f2b54c" opacity="0.9" />
        <path d="M100 252 L110 232 L120 252 Z" fill="#7a4a10" />
        <path d="M250 252 L292 204 L334 252 Z" fill={glow} opacity="0.85" />
        <path d="M280 252 L292 234 L304 252 Z" fill="#0b2a3a" />
        <circle cx="200" cy="248" r="22" fill="#ff9d3d" opacity="0.25" />
        <path d="M192 256 L200 232 L208 256 Z" fill="#ffae45" />
        {[[166, 258], [188, 266], [214, 266], [236, 258], [200, 274]].map(([x, y], i) => person(x, y, 0.85, ppl, i))}
      </>
    ),
    hackathon: (
      <>
        <rect width="400" height="300" fill={dark} />
        <rect width="400" height="300" fill={`url(#glow${h})`} />
        <path d="M0 40 Q100 70 200 40 T400 40" stroke="#ffd58a" strokeWidth="2" fill="none" opacity="0.6" />
        {[30, 100, 170, 240, 310, 372].map((x, i) => <circle key={i} cx={x} cy={44 + (i % 2) * 10} r="4" fill={['#ffd58a', glow, '#ff7ab6'][i % 3]} />)}
        <rect x="0" y="212" width="400" height="88" fill="#121827" />
        {[60, 160, 260, 350].map((x, i) => (
          <g key={x}>
            {person(x, 170, 1.25, ppl, 'p' + i)}
            <path d={`M${x - 36} 214 L${x - 26} 168 L${x + 26} 168 L${x + 36} 214 Z`} fill={i % 2 ? c1 : c2} opacity="0.9" />
            {[0, 1, 2, 3].map((l) => <rect key={l} x={x - 18} y={176 + l * 8} width={14 + ((l * 7 + i * 5) % 18)} height="3" rx="1.5" fill="#fff" opacity="0.7" />)}
            <rect x={x - 40} y="214" width="80" height="6" rx="3" fill="#232c44" />
          </g>
        ))}
        <rect x="14" y="196" width="16" height="18" rx="3" fill="#e9d5b0" />
        <rect x="368" y="198" width="16" height="16" rx="3" fill="#e9d5b0" />
      </>
    ),
    home: (
      <>
        <rect width="400" height="300" fill="#10172a" />
        <rect width="400" height="300" fill={`url(#glow${h})`} opacity="0.7" />
        <rect x="26" y="34" width="110" height="130" rx="8" fill="#0a1022" stroke="#2b3a63" strokeWidth="4" />
        <circle cx="96" cy="76" r="16" fill="#ffe9b0" />
        <circle cx="104" cy="70" r="14" fill="#0a1022" />
        {[[50, 120], [72, 98], [110, 132]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.6" fill="#fff" />)}
        <rect y="228" width="400" height="72" fill="#1a2238" />
        <rect x="150" y="124" width="170" height="104" rx="8" fill="#0a0f1e" stroke="#33426f" strokeWidth="5" />
        {[0, 1, 2, 3, 4, 5].map((l) => <rect key={l} x={166 + (l % 3) * 10} y={140 + l * 13} width={40 + ((l * 23) % 70)} height="5" rx="2.5" fill={[c1, c2, glow][l % 3]} opacity="0.9" />)}
        <rect x="228" y="228" width="14" height="22" fill="#33426f" />
        <rect x="204" y="248" width="62" height="6" rx="3" fill="#33426f" />
        <path d="M344 130 L360 130 L372 160 L332 160 Z" fill="#ffcf6b" />
        <path d="M352 160 L352 226" stroke="#6b7aa8" strokeWidth="5" />
        <path d="M332 160 L372 160 L420 230 L300 230 Z" fill="#ffcf6b" opacity="0.1" />
        <path d="M60 226 L66 196 L96 196 L102 226 Z" fill="#8a4b2c" />
        {[[80, 190, -30], [80, 186, 0], [80, 190, 30]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y - 14} rx="8" ry="22" fill="#2ec27e" transform={`rotate(${r} ${x} ${y})`} />)}
        <rect x="290" y="210" width="20" height="18" rx="4" fill="#f4f4f8" />
        <path d="M310 216 q10 0 10 7 t-10 7" stroke="#f4f4f8" strokeWidth="3" fill="none" />
      </>
    ),
    demo: (
      <>
        <rect width="400" height="300" fill={dark} />
        <path d="M60 0 L20 250 L130 250 Z" fill={glow} opacity="0.1" />
        <path d="M340 0 L270 250 L380 250 Z" fill={c2} opacity="0.1" />
        <rect x="90" y="40" width="220" height="125" rx="8" fill="#0f1830" stroke={c1} strokeWidth="2.5" />
        {[22, 48, 36, 70, 58, 86, 100].map((v, i) => <rect key={i} x={110 + i * 28} y={150 - v} width="16" height={v} rx="3" fill={i % 2 ? c2 : c1} />)}
        <path d="M105 128 L160 104 L200 112 L260 70 L295 58" stroke="#fff" strokeWidth="2.5" fill="none" opacity="0.85" />
        <rect x="0" y="178" width="400" height="14" fill="#1d2644" />
        {person(60, 168, 1.4, ppl, 'presenter')}
        <rect y="206" width="400" height="94" fill="#0a0e1b" />
        {Array.from({ length: 11 }, (_, i) => <g key={i}>{person(18 + i * 36, 262 + (i % 3) * 8, 1.15, i % 4 ? '#171f38' : '#1d2848', 'a' + i)}</g>)}
      </>
    ),
    meetup: (
      <>
        <rect width="400" height="300" fill={`url(#sky${h})`} />
        <path d="M0 40 Q100 80 200 40 T400 40" stroke="#ffd58a" strokeWidth="2" fill="none" opacity="0.6" />
        {[20, 80, 140, 200, 260, 320, 380].map((x, i) => <circle key={i} cx={x} cy={52 + Math.sin(i) * 8} r="4" fill={['#ffd58a', glow, '#ff7ab6'][i % 3]} />)}
        <ellipse cx="200" cy="200" rx="110" ry="42" fill="#121a2f" stroke={c1} strokeWidth="2" opacity="0.9" />
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i / 8) * Math.PI * 2
          const x = 200 + Math.cos(a) * 140
          const y = 190 + Math.sin(a) * 58
          return person(x, y + 12, 1.25 - (Math.sin(a) < 0 ? 0.15 : 0), `hsl(${(h + i * 40) % 360} 55% 38%)`, i)
        })}
        {[[110, 96, 70], [250, 80, 56], [300, 130, 52]].map(([x, y, w], i) => (
          <g key={i}>
            <rect x={x} y={y} width={w} height="26" rx="12" fill="#fff" opacity="0.92" />
            <path d={`M${x + 12} ${y + 26} L${x + 8} ${y + 36} L${x + 24} ${y + 26} Z`} fill="#fff" opacity="0.92" />
            <rect x={x + 10} y={y + 9} width={w - 22} height="3" rx="1.5" fill={c2} />
            <rect x={x + 10} y={y + 15} width={(w - 22) * 0.6} height="3" rx="1.5" fill={c1} />
          </g>
        ))}
      </>
    ),
    whiteboard: (
      <>
        <rect width="400" height="300" fill="#141b30" />
        <rect x="40" y="34" width="320" height="190" rx="10" fill="#e9eefc" opacity="0.95" />
        <rect x="40" y="34" width="320" height="190" rx="10" fill="none" stroke="#7b88b3" strokeWidth="6" />
        {[[70, 66], [170, 66], [270, 66]].map(([x, y], i) => <rect key={i} x={x} y={y} width="70" height="38" rx="8" fill={[c1, c2, glow][i]} opacity="0.85" />)}
        <path d="M140 85 L170 85 M240 85 L270 85" stroke="#2b3558" strokeWidth="3" markerEnd="url(#arrow)" />
        <path d="M105 104 L105 150 L200 150 M305 104 L305 150 L220 150" stroke="#2b3558" strokeWidth="3" fill="none" />
        <rect x="170" y="134" width="70" height="34" rx="8" fill="#ffd58a" />
        {[[70, 176, '#ffe27a', -6], [120, 184, '#ff9ec7', 5], [290, 176, '#8ff0c6', -4], [330, 126, '#9ad9ff', 6]].map(([x, y, f, r], i) => <rect key={i} x={x} y={y} width="36" height="36" rx="3" fill={f} transform={`rotate(${r} ${x + 18} ${y + 18})`} />)}
        <rect y="236" width="400" height="64" fill="#0d1224" />
        {person(88, 262, 1.7, ppl, 'p1')}
        {person(318, 264, 1.7, '#1d2848', 'p2')}
        <path d="M104 238 L150 196" stroke={`hsl(${h} 30% 20%)`} strokeWidth="8" strokeLinecap="round" />
      </>
    ),
    launch: (
      <>
        <rect width="400" height="300" fill={`url(#sky${h})`} />
        {STARS.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 3 ? 1.6 : 2.4} fill="#fff" opacity="0.85" />)}
        {CONFETTI.map(([x, y, k], i) => <rect key={i} x={x} y={y} width="8" height="4" rx="1" fill={k === 'a' ? '#ffd58a' : k === 'b' ? '#ff7ab6' : glow} transform={`rotate(${i * 37} ${x} ${y})`} />)}
        <path d="M200 40 C230 80 232 150 218 200 L182 200 C168 150 170 80 200 40 Z" fill="#eef2ff" />
        <path d="M200 40 C214 58 222 76 224 96 L176 96 C178 76 186 58 200 40 Z" fill={c2} />
        <circle cx="200" cy="124" r="14" fill="#101a3a" stroke={c1} strokeWidth="4" />
        <path d="M182 168 L150 214 L182 200 Z M218 168 L250 214 L218 200 Z" fill={c1} />
        <path d="M184 200 L200 270 L216 200 Z" fill="#ffae45" />
        <path d="M191 200 L200 246 L209 200 Z" fill="#fff2b0" />
        <path d="M0 262 L24 238 L44 262 L68 224 L96 262 L124 244 L150 262 L400 262 L400 300 L0 300 Z" fill="#0a0e1b" />
        <path d="M250 262 L276 232 L300 262 L322 218 L350 262 L376 240 L400 262 Z" fill="#0a0e1b" />
      </>
    ),
    giving: (
      <>
        <rect width="400" height="300" fill={`url(#sky${h})`} />
        <path d="M0 230 Q120 170 230 210 T400 190 L400 300 L0 300 Z" fill="#12301f" />
        <path d="M0 262 Q140 220 260 250 T400 240 L400 300 L0 300 Z" fill="#0d2418" />
        <rect x="192" y="140" width="16" height="82" rx="6" fill="#6b4226" />
        {[[200, 110, 46], [162, 140, 34], [238, 140, 34], [200, 150, 30]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? '#2ec27e' : '#35d68f'} />)}
        <path d="M300 60 C300 40 330 40 330 60 C330 84 300 96 300 108 C300 96 270 84 270 60 C270 40 300 40 300 60 Z" fill="#ff5c93" transform="translate(-34 -10) scale(1.1)" />
        <text x="62" y="78" fill={glow} fontFamily="monospace" fontSize="38" fontWeight="700" opacity="0.9">{'</>'}</text>
        {person(112, 252, 1.3, '#0b1710', 'a')}
        {person(284, 248, 1.3, '#0b1710', 'b')}
        <path d="M122 232 L142 252" stroke="#0b1710" strokeWidth="5" strokeLinecap="round" />
        <path d="M130 258 l6 -10 l6 10 z" fill="#6b4226" />
      </>
    ),
  }
}

export function Scene({ kind = 'retreat', hue = 190 }) {
  const h = Math.round(hue)
  const body = scenes(hue)[kind]
  return (
    <svg viewBox="0 0 400 300" className="scene" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`sky${h}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={`hsl(${(h + 230) % 360} 55% 12%)`} />
          <stop offset="1" stopColor={`hsl(${h} 55% 24%)`} />
        </linearGradient>
        <radialGradient id={`glow${h}`} cx="50%" cy="40%" r="70%">
          <stop offset="0" stopColor={`hsl(${h} 80% 45%)`} stopOpacity="0.4" />
          <stop offset="1" stopColor="#0a0b0f" stopOpacity="0" />
        </radialGradient>
        <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M0 0 L10 5 L0 10 Z" fill="#2b3558" />
        </marker>
      </defs>
      {body}
    </svg>
  )
}

/* ---------- Service illustrations (original artwork, 400 x 260) ---------- */
const SA = { c: '#6ee7ff', v: '#8b5cf6', p: '#ff7ab6', g: '#ffd58a', ink: '#0b1022', line: 'rgba(255,255,255,0.18)' }

function Cube({ x, y, s = 34, hue = SA.c }) {
  const h = s * 0.5
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M0 ${-s} L${s} ${-h} L0 0 L${-s} ${-h} Z`} fill={hue} opacity="0.95" />
      <path d={`M${-s} ${-h} L0 0 L0 ${s} L${-s} ${h} Z`} fill={hue} opacity="0.55" />
      <path d={`M${s} ${-h} L0 0 L0 ${s} L${s} ${h} Z`} fill={hue} opacity="0.3" />
    </g>
  )
}

const SERVICE_ART = {
  chain: (
    <>
      <path d="M70 170 L150 130 L230 160 L330 100" stroke={SA.line} strokeWidth="3" strokeDasharray="6 7" fill="none" />
      <Cube x={70} y={170} s={30} hue={SA.c} />
      <Cube x={150} y={130} s={36} hue={SA.v} />
      <Cube x={230} y={160} s={30} hue={SA.p} />
      <Cube x={330} y={100} s={40} hue={SA.g} />
      {[[110, 150], [190, 145], [280, 130]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="5" fill="#fff" opacity="0.85" />
      ))}
      <rect x="40" y="206" width="320" height="8" rx="4" fill="rgba(255,255,255,0.08)" />
      <rect x="40" y="206" width="210" height="8" rx="4" fill={SA.c} opacity="0.8" />
    </>
  ),
  contracts: (
    <>
      <rect x="110" y="40" width="180" height="190" rx="16" fill="#131a36" stroke={SA.line} strokeWidth="2" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={134 + (i % 2) * 18} y={66 + i * 24} width={[110, 80, 96, 60, 104, 72][i]} height="9" rx="4.500" fill={[SA.c, SA.v, SA.p, SA.g, SA.c, SA.v][i]} opacity="0.85" />
      ))}
      <g transform="translate(262 196)">
        <path d="M0 -42 L36 -28 V4 C36 28 18 40 0 48 C-18 40 -36 28 -36 4 V-28 Z" fill={SA.v} />
        <path d="M-15 4 L-4 15 L16 -10" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    </>
  ),
  infra: (
    <>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={70 + i * 90} y="50" width="74" height="150" rx="10" fill="#131a36" stroke={SA.line} strokeWidth="2" />
          {[0, 1, 2, 3].map((r) => (
            <g key={r}>
              <rect x={80 + i * 90} y={64 + r * 34} width="54" height="22" rx="5" fill="rgba(255,255,255,0.07)" />
              <circle cx={90 + i * 90} cy={75 + r * 34} r="3.500" fill={r === i ? SA.p : SA.c} />
              <rect x={100 + i * 90} y={72 + r * 34} width="26" height="5" rx="2.500" fill="rgba(255,255,255,0.3)" />
            </g>
          ))}
        </g>
      ))}
      <path d="M40 222 C110 196 150 236 210 218 S320 198 362 226" stroke={SA.c} strokeWidth="3" fill="none" strokeDasharray="2 8" strokeLinecap="round" />
    </>
  ),
  agents: (
    <>
      <circle cx="200" cy="130" r="92" fill="rgba(139,92,246,0.14)" />
      <rect x="150" y="84" width="100" height="92" rx="24" fill="#1a2145" stroke={SA.c} strokeWidth="3" />
      <circle cx="178" cy="124" r="11" fill={SA.c} />
      <circle cx="222" cy="124" r="11" fill={SA.c} />
      <circle cx="178" cy="124" r="4" fill={SA.ink} />
      <circle cx="222" cy="124" r="4" fill={SA.ink} />
      <rect x="180" y="148" width="40" height="7" rx="3.500" fill={SA.p} />
      <path d="M200 84 V62" stroke={SA.c} strokeWidth="3" /><circle cx="200" cy="56" r="7" fill={SA.g} />
      <rect x="62" y="64" width="86" height="40" rx="14" fill={SA.v} opacity="0.9" />
      <path d="M96 104 l-8 14 l22 -14 Z" fill={SA.v} opacity="0.9" />
      <rect x="252" y="170" width="92" height="40" rx="14" fill={SA.p} opacity="0.9" />
      <path d="M312 170 l10 -14 l-4 14 Z" fill={SA.p} opacity="0.9" />
      {[[78, 80, 54], [78, 92, 34], [268, 184, 58], [268, 196, 36]].map(([x, y, w], i) => (
        <rect key={i} x={x} y={y} width={w} height="6" rx="3" fill="#fff" opacity="0.75" />
      ))}
    </>
  ),
  rag: (
    <>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${52 + i * 12} ${60 + i * 26})`}>
          <rect width="84" height="64" rx="10" fill="#131a36" stroke={SA.line} strokeWidth="2" />
          <rect x="12" y="14" width="46" height="6" rx="3" fill={[SA.c, SA.p, SA.g][i]} />
          <rect x="12" y="28" width="60" height="6" rx="3" fill="rgba(255,255,255,0.3)" />
          <rect x="12" y="42" width="38" height="6" rx="3" fill="rgba(255,255,255,0.3)" />
        </g>
      ))}
      {[[196, 90], [196, 130], [196, 170]].map(([x, y], i) => (
        <path key={i} d={`M150 ${100 + i * 26} C170 ${100 + i * 26} 176 ${y} 206 ${y}`} stroke={SA.line} strokeWidth="2.500" fill="none" />
      ))}
      {[[206, 90], [206, 130], [206, 170], [262, 110], [262, 150], [320, 130]].map(([x, y], i) => (
        <g key={i}>
          {i < 3 && [[262, 110], [262, 150]].map(([x2, y2], k) => <path key={k} d={`M${x} ${y} L${x2} ${y2}`} stroke={SA.line} strokeWidth="1.500" />)}
          {i >= 3 && i < 5 && <path d={`M${x} ${y} L320 130`} stroke={SA.line} strokeWidth="1.500" />}
          <circle cx={x} cy={y} r={i === 5 ? 20 : 10} fill={i === 5 ? SA.p : [SA.c, SA.v, SA.g, SA.c, SA.v][i]} />
        </g>
      ))}
      <path d="M312 130 l6 6 l12 -14" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </>
  ),
  bridge: (
    <>
      <g transform="translate(96 130)">
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${-30 + i * 6} ${-44 + i * 28} l22 -12 l22 12 v24 l-22 12 l-22 -12 Z`} fill={[SA.c, SA.v, SA.p][i]} opacity="0.9" />
        ))}
      </g>
      <path d="M150 130 C180 80 220 80 250 130 S320 180 336 130" stroke={SA.g} strokeWidth="3.500" strokeDasharray="3 9" strokeLinecap="round" fill="none" />
      <path d="M150 130 C180 180 220 180 250 130" stroke={SA.c} strokeWidth="3" fill="none" opacity="0.6" />
      {[[270, 84], [270, 176], [314, 130], [346, 84], [346, 176]].map(([x, y], i) => (
        <g key={i}>
          {i < 3 && <path d={`M${x} ${y} L${[314, 314, 346][i]} ${[130, 130, 84][i]}`} stroke={SA.line} strokeWidth="2" />}
          <circle cx={x} cy={y} r={i === 2 ? 14 : 9} fill={[SA.v, SA.c, SA.p, SA.g, SA.v][i]} />
        </g>
      ))}
      <path d="M246 130 m-16 0 h32 m-12 -10 l12 10 l-12 10" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </>
  ),
}

export function ServiceArt({ kind = 'chain' }) {
  const id = `sa-${kind}`
  return (
    <svg className="service-art" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" role="img" aria-label={`Illustration for ${kind}`}>
      <defs>
        <radialGradient id={`${id}-g`} cx="30%" cy="20%" r="90%">
          <stop offset="0" stopColor="#2a2f6e" />
          <stop offset="0.6" stopColor="#12183a" />
          <stop offset="1" stopColor="#0a0d1f" />
        </radialGradient>
      </defs>
      <rect width="400" height="260" fill={`url(#${id}-g)`} />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <path key={i} d={`M${i * 50} 0 V260`} stroke="rgba(255,255,255,0.035)" />
      ))}
      {SERVICE_ART[kind]}
    </svg>
  )
}
