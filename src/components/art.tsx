/* ==========================================================================
   Character & scene artwork.

   The source screens use photoreal 3D renders of the mascot. These are
   hand-built SVG approximations: same silhouette, palette, fur treatment and
   pose language, but vector — swap them for real renders when available.

   The mascot is authored in a body-local space: origin at the belly centre,
   half-width 108, half-height 133. Poses transform that primitive.
   ========================================================================== */

/** Shared gradients + the fuzzy-edge fur filter. Ids are global per document. */
function Defs() {
  return (
    <defs>
      <linearGradient id="furBlue" x1="0.15" y1="0" x2="0.9" y2="1">
        <stop offset="0" stopColor="#8074f7" />
        <stop offset="0.45" stopColor="#5a4ce6" />
        <stop offset="1" stopColor="#3b2eb4" />
      </linearGradient>
      <linearGradient id="furBlueDark" x1="0.2" y1="0" x2="0.8" y2="1">
        <stop offset="0" stopColor="#5f52e8" />
        <stop offset="1" stopColor="#3a2daf" />
      </linearGradient>
      <linearGradient id="furCream" x1="0.25" y1="0" x2="0.8" y2="1">
        <stop offset="0" stopColor="#fdf7ec" />
        <stop offset="0.55" stopColor="#f2e6cd" />
        <stop offset="1" stopColor="#dcc9a8" />
      </linearGradient>
      <radialGradient id="berryFill" cx="0.34" cy="0.28" r="0.78">
        <stop offset="0" stopColor="#9a90ff" />
        <stop offset="0.45" stopColor="#5b4ce0" />
        <stop offset="1" stopColor="#2c1f92" />
      </radialGradient>
      <linearGradient id="flame" x1="0.5" y1="0" x2="0.5" y2="1">
        <stop offset="0" stopColor="#ffb347" />
        <stop offset="0.55" stopColor="#f7822c" />
        <stop offset="1" stopColor="#ec5a1e" />
      </linearGradient>
      <linearGradient id="bowl" x1="0.2" y1="0" x2="0.8" y2="1">
        <stop offset="0" stopColor="#ff8f52" />
        <stop offset="1" stopColor="#dd4d1c" />
      </linearGradient>
      <filter id="fur" x="-12%" y="-12%" width="124%" height="124%">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.55"
          numOctaves="3"
          seed="7"
          result="noise"
        />
        <feDisplacementMap
          in="SourceGraphic"
          in2="noise"
          scale="7"
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>
      <filter id="furSoft" x="-16%" y="-16%" width="132%" height="132%">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.8"
          numOctaves="3"
          seed="3"
          result="noise"
        />
        <feDisplacementMap
          in="SourceGraphic"
          in2="noise"
          scale="5"
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>
    </defs>
  )
}

function GroundShadow({ cx, cy, rx, ry }: { cx: number; cy: number; rx: number; ry: number }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="rgba(122, 96, 66, 0.14)" />
}

/* ---------------------------------------------------------- mascot pieces */

type Eyes = 'closed' | 'open'
type Mouth = 'o' | 'smile'

function Face({ eyes = 'open', mouth = 'smile' }: { eyes?: Eyes; mouth?: Mouth }) {
  return (
    <g>
      {eyes === 'closed' ? (
        <>
          <path d="M-56-94q13-15 26 0" stroke="#131217" strokeWidth="7" strokeLinecap="round" fill="none" />
          <path d="M30-94q13-15 26 0" stroke="#131217" strokeWidth="7" strokeLinecap="round" fill="none" />
        </>
      ) : (
        <>
          <ellipse cx="-43" cy="-92" rx="11" ry="14" fill="#131217" />
          <ellipse cx="43" cy="-92" rx="11" ry="14" fill="#131217" />
        </>
      )}
      <path d="M-15-70q15-11 30 0q-4 14-15 14t-15-14Z" fill="#131217" />
      {mouth === 'o' ? (
        <ellipse cx="0" cy="-36" rx="9" ry="11" fill="#131217" />
      ) : (
        <path d="M-15-44q15 13 30 0" stroke="#131217" strokeWidth="6" strokeLinecap="round" fill="none" />
      )}
    </g>
  )
}

/** Pear-shaped body with ears and cream front. Local space, origin = belly. */
function Body({ eyes, mouth }: { eyes?: Eyes; mouth?: Mouth }) {
  return (
    <g>
      <g filter="url(#fur)">
        <ellipse cx="-74" cy="-116" rx="25" ry="23" fill="url(#furBlueDark)" />
        <ellipse cx="74" cy="-116" rx="25" ry="23" fill="url(#furBlueDark)" />
        <path
          d="M0-133c52 0 86 41 96 103 12 70 0 163-96 163S-108 40-96-30C-86-92-52-133 0-133Z"
          fill="url(#furBlue)"
        />
        <path
          d="M8-99c40 0 64 56 68 116 4 62-14 116-72 116S-78 79-74 17C-70-43-32-99 8-99Z"
          fill="url(#furCream)"
        />
      </g>
      <Face eyes={eyes} mouth={mouth} />
    </g>
  )
}

/** Arm as a fat capsule; `d` is the centre line in body-local space. */
function Arm({ d, width = 40 }: { d: string; width?: number }) {
  return (
    <path
      d={d}
      stroke="url(#furBlue)"
      strokeWidth={width}
      strokeLinecap="round"
      fill="none"
      filter="url(#furSoft)"
    />
  )
}

function Paw({ cx, cy, r = 23 }: { cx: number; cy: number; r?: number }) {
  return (
    <g filter="url(#furSoft)">
      <circle cx={cx} cy={cy} r={r} fill="#6a5df0" />
      <circle cx={cx - r * 0.34} cy={cy - r * 0.3} r={r * 0.19} fill="#ece4f8" />
      <circle cx={cx} cy={cy - r * 0.46} r={r * 0.19} fill="#ece4f8" />
      <circle cx={cx + r * 0.34} cy={cy - r * 0.3} r={r * 0.19} fill="#ece4f8" />
      <ellipse cx={cx} cy={cy + r * 0.3} rx={r * 0.38} ry={r * 0.32} fill="#ece4f8" />
    </g>
  )
}

function Foot({ cx, cy, flip }: { cx: number; cy: number; flip?: boolean }) {
  return (
    <g filter="url(#furSoft)" transform={flip ? `translate(${2 * cx} 0) scale(-1 1)` : undefined}>
      <ellipse cx={cx} cy={cy} rx="34" ry="20" fill="#4b3ed0" transform={`rotate(-8 ${cx} ${cy})`} />
    </g>
  )
}

/* --------------------------------------------------------------- berries */

export function Berry({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <Defs />
      <circle cx="20" cy="22" r="16" fill="url(#berryFill)" />
      <ellipse cx="14.5" cy="15" rx="5" ry="3.6" fill="#fff" opacity="0.32" transform="rotate(-28 14.5 15)" />
      <g fill="#49a44e">
        <ellipse cx="20" cy="7.2" rx="3.4" ry="2.4" />
        <ellipse cx="14.6" cy="9.2" rx="3.2" ry="2.2" transform="rotate(-32 14.6 9.2)" />
        <ellipse cx="25.4" cy="9.2" rx="3.2" ry="2.2" transform="rotate(32 25.4 9.2)" />
      </g>
      <ellipse cx="20" cy="8.4" rx="1.7" ry="1.3" fill="#79c87d" />
    </svg>
  )
}

/** One heap berry in scene space. */
function HeapBerry({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="url(#berryFill)" />
      <ellipse
        cx={cx - r * 0.36}
        cy={cy - r * 0.42}
        rx={r * 0.3}
        ry={r * 0.19}
        fill="#fff"
        opacity="0.3"
        transform={`rotate(-28 ${cx - r * 0.36} ${cy - r * 0.42})`}
      />
      <g fill="#49a44e" transform={`translate(${cx} ${cy - r * 0.74})`}>
        <ellipse cx="0" cy="0" rx={r * 0.24} ry={r * 0.16} />
        <ellipse cx={-r * 0.28} cy={r * 0.13} rx={r * 0.21} ry={r * 0.14} />
        <ellipse cx={r * 0.28} cy={r * 0.13} rx={r * 0.21} ry={r * 0.14} />
      </g>
    </g>
  )
}

const HEAP_ROWS: Array<[number, number[]]> = [
  [285, [40, 92, 144, 196, 248, 300]],
  [309, [14, 66, 118, 170, 222, 274, 326]],
  [333, [40, 92, 144, 196, 248, 300]],
  [355, [66, 118, 170, 222, 274]],
]

function BerryHeap() {
  return (
    <g>
      {HEAP_ROWS.map(([y, xs]) =>
        xs.map((x) => <HeapBerry key={`${x}-${y}`} cx={x} cy={y} r={26} />),
      )}
    </g>
  )
}

/* ------------------------------------------------------------- scene art */

/**
 * Screen 1 — mascot lifting a bowl of berries, standing in a heap.
 * viewBox 360×400; bowl top at y≈0, heap bottom at y≈381.
 */
export function MascotWithBowl({ width = 214 }: { width?: number }) {
  return (
    <svg width={width} viewBox="0 0 360 400" aria-hidden>
      <Defs />

      {/* bowl of berries, held aloft */}
      <g transform="translate(72 30)">
        <g transform="translate(-26 -18) scale(0.52)">
          {[[8, 26], [46, 14], [86, 18], [122, 30], [28, 4], [66, 0], [104, 4]].map(([bx, by], i) => (
            <g key={i} transform={`translate(${bx} ${by})`}>
              <circle cx="16" cy="16" r="16" fill="url(#berryFill)" />
              <g fill="#49a44e">
                <ellipse cx="16" cy="3.5" rx="3.8" ry="2.6" />
                <ellipse cx="10.5" cy="6" rx="3.4" ry="2.3" />
                <ellipse cx="21.5" cy="6" rx="3.4" ry="2.3" />
              </g>
            </g>
          ))}
        </g>
        <ellipse cx="0" cy="0" rx="46" ry="12" fill="#ff9459" />
        <path d="M-45-2h90l-11 31a18 18 0 0 1-17 12h-34a18 18 0 0 1-17-12Z" fill="url(#bowl)" />
      </g>

      {/* mascot */}
      <g transform="translate(171 205) scale(1.12)">
        <Arm d="M-72-14 L-90-134" width={38} />
        <Body eyes="closed" mouth="o" />
        <Arm d="M84-18 L104 46" width={40} />
        <Paw cx={106} cy={52} r={23} />
        <Paw cx={-92} cy={-144} r={22} />
      </g>

      <BerryHeap />
    </svg>
  )
}

/** Screen 2 — mascot mid-run wearing a headband. viewBox 360×400. */
export function MascotRunning({ width = 250 }: { width?: number }) {
  return (
    <svg width={width} viewBox="0 0 360 400" aria-hidden>
      <Defs />
      <GroundShadow cx={186} cy={382} rx={104} ry={14} />

      {/* tail */}
      <path
        d="M96 292C44 300 20 264 34 232c11-24 40-26 55-9"
        stroke="#eda069"
        strokeWidth="32"
        strokeLinecap="round"
        fill="none"
        filter="url(#furSoft)"
      />

      <g transform="translate(186 212) rotate(-9)">
        {/* legs mid-stride */}
        <g filter="url(#furSoft)">
          <path d="M-44 104c-20 24-52 40-78 38-14-1-16-20-4-28 18-12 56-8 82-10Z" fill="#4b3ed0" />
          <path d="M44 106c18 22 44 38 68 38 14 0 16-19 5-27-17-12-49-9-73-11Z" fill="#4b3ed0" />
        </g>

        <Arm d="M-78-10 L-120 34" width={38} />
        <Body eyes="open" mouth="smile" />
        <Arm d="M80-14 L122 30" width={40} />
        <Paw cx={126} cy={36} r={22} />
        <Paw cx={-124} cy={40} r={22} />

        {/* headband */}
        <g filter="url(#furSoft)">
          <path d="M-88-116q88-34 176 0l-7 27q-81-31-162 0Z" fill="#ef6a35" />
        </g>
      </g>
    </svg>
  )
}

/** Screen 3 — mascot cheering with both arms up. viewBox 360×400. */
export function MascotCheering({ width = 232 }: { width?: number }) {
  return (
    <svg width={width} viewBox="0 0 360 400" aria-hidden>
      <Defs />
      <GroundShadow cx={180} cy={378} rx={96} ry={14} />
      <g transform="translate(180 216) rotate(4)">
        <Arm d="M-76-34 L-104-116" width={38} />
        <Arm d="M76-34 L106-110" width={38} />
        <Body eyes="open" mouth="o" />
        <Foot cx={-52} cy={140} />
        <Foot cx={52} cy={140} flip />
        <Paw cx={-108} cy={-124} r={21} />
        <Paw cx={110} cy={-118} r={21} />
      </g>
    </svg>
  )
}

/** Screen 4 — mascot asleep, curled into a ball, back to the viewer. */
export function MascotSleeping({ width = 224 }: { width?: number }) {
  return (
    <svg width={width} viewBox="0 0 360 200" aria-hidden>
      <Defs />
      <GroundShadow cx={178} cy={180} rx={124} ry={12} />
      <g filter="url(#fur)">
        {/* curled back, head tucked left, rump to the right */}
        <path
          d="M46 172c-24 0-38-14-34-38 8-44 58-78 136-78 70 0 122 26 142 54 14 20 8 46-20 52-46 10-180 10-224 10Z"
          fill="url(#furBlue)"
        />
      </g>
      <g filter="url(#furSoft)">
        <ellipse cx="252" cy="164" rx="38" ry="14" fill="url(#furCream)" />
        <ellipse cx="306" cy="156" rx="26" ry="13" fill="#4b3ed0" />
      </g>
    </svg>
  )
}

/** Small running mascot bleeding out of a promo banner. */
export function MascotBannerRun({ width = 152 }: { width?: number }) {
  return (
    <svg width={width} viewBox="0 0 200 190" aria-hidden>
      <Defs />
      <g transform="translate(128 96) scale(0.42) rotate(-12)">
        <g filter="url(#furSoft)">
          <path d="M-56 96c-26 26-64 38-92 32-16-4-16-26-2-34 20-12 66-24 94-28Z" fill="#4b3ed0" />
          <path d="M52 96c22 24 50 40 76 40 16 0 20-20 8-30-18-14-58-26-84-30Z" fill="#4b3ed0" />
        </g>
        <Arm d="M-80-24 L-150-72" width={38} />
        <Body eyes="open" mouth="smile" />
        <Arm d="M82-26 L150 14" width={40} />
        <Paw cx={154} cy={18} r={22} />
        <Paw cx={-154} cy={-76} r={22} />
      </g>
      <g transform="translate(0 78)">
        <Berry size={30} />
      </g>
      <g transform="translate(160 108)">
        <Berry size={26} />
      </g>
    </svg>
  )
}

/** Mascot riding a bicycle, used in the Apple Health promo banner. */
export function MascotBannerBike({ width = 158 }: { width?: number }) {
  return (
    <svg width={width} viewBox="0 0 200 190" aria-hidden>
      <Defs />
      <g stroke="#cdd2da" strokeWidth="7" fill="none" strokeLinecap="round">
        <path d="M96 150v-34" />
        <path d="M62 116h68" />
        <circle cx="96" cy="184" r="34" />
      </g>
      <g transform="translate(104 76) scale(0.4)">
        <Arm d="M-80 10 L-124 96" width={38} />
        <Arm d="M80 10 L124 96" width={38} />
        <Body eyes="open" mouth="smile" />
      </g>
      <g transform="translate(2 26)">
        <Berry size={30} />
      </g>
      <g transform="translate(164 58)">
        <Berry size={26} />
      </g>
    </svg>
  )
}

/** Circular mascot face used as the profile tab. */
export function MascotFace({ size = 66 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="-104 -148 208 208" aria-hidden>
      <Defs />
      <Body eyes="open" mouth="smile" />
    </svg>
  )
}

/* ------------------------------------------------------------- campfire */

export function Campfire({ width = 112, streak }: { width?: number; streak: number }) {
  return (
    <svg width={width} viewBox="0 0 200 200" aria-hidden>
      <Defs />
      <g transform="translate(16 116)">
        <rect x="0" y="36" width="168" height="32" rx="16" fill="#a97245" transform="rotate(-10 84 52)" />
        <rect x="12" y="18" width="152" height="30" rx="15" fill="#8b5729" transform="rotate(9 88 33)" />
        <ellipse cx="16" cy="44" rx="10" ry="13" fill="#c99366" transform="rotate(-10 16 44)" />
      </g>
      <path
        d="M100 6c30 28 52 50 52 82 0 34-24 56-52 56s-52-22-52-56c0-24 14-40 28-54 4 14 11 21 16 21 7 0 7-27 8-49Z"
        fill="url(#flame)"
      />
      <text
        x="100"
        y="112"
        textAnchor="middle"
        fontFamily="'Alan Sans', sans-serif"
        fontSize="72"
        fontWeight="800"
        fill="#fffdf8"
      >
        {streak}
      </text>
    </svg>
  )
}

/* -------------------------------------------------------- challenge icons */

export function ShoeIcon({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} viewBox="0 0 60 56" aria-hidden>
      {/* high-top sneaker, three-quarter view */}
      <path
        d="M13 4c7 0 10 4 11 10 1 8 5 13 14 17 10 4 16 8 16 14H13c-5 0-8-3-8-8V12c0-5 3-8 8-8Z"
        fill="#c3dcf0"
      />
      <path
        d="M13 4c7 0 10 4 11 10 .5 5 2 8 5 11-6 3-11 3-16 1V12c0-5 0-8 0-8Z"
        fill="#a9caea"
      />
      <path d="M5 41h49a6 6 0 0 1 0 12H11a6 6 0 0 1-6-6v-6Z" fill="#fdfdfd" />
      <path d="M5 47h49" stroke="#e3e9f0" strokeWidth="2" />
      <g stroke="#fff" strokeWidth="2.4" strokeLinecap="round">
        <path d="M17 14h9" />
        <path d="M18 22h10" />
        <path d="M20 30h11" />
      </g>
      <circle cx="41" cy="34" r="4" fill="#fff" opacity="0.7" />
    </svg>
  )
}

export function FeatherIcon({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} viewBox="0 0 52 56" aria-hidden>
      <path d="M44 4C24 8 10 24 8 42c-1 6 2 9 7 9 16 0 30-16 33-38 .3-6-1-9-4-9Z" fill="#dceaf6" />
      <path d="M42 8C30 20 18 34 9 50" stroke="#a9c8e0" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <path d="M6 54 16 42" stroke="#c3d8ea" strokeWidth="4" strokeLinecap="round" />
    </svg>
  )
}

export function LotusIcon({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} viewBox="0 0 56 52" aria-hidden>
      <ellipse cx="28" cy="42" rx="26" ry="9" fill="#bcd8ef" />
      <path d="M28 6c7 6 10 14 8 22H20c-2-8 1-16 8-22Z" fill="#f4837f" />
      <path d="M12 14c8 2 13 8 15 14H8c-2-7 0-12 4-14Z" fill="#f79f7c" transform="rotate(-6 14 21)" />
      <path d="M44 14c-8 2-13 8-15 14h19c2-7 0-12-4-14Z" fill="#f79f7c" transform="rotate(6 42 21)" />
      <ellipse cx="28" cy="30" rx="10" ry="5" fill="#ffd08a" />
    </svg>
  )
}

export function JournalIcon({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} viewBox="0 0 52 46" aria-hidden>
      <rect x="6" y="4" width="42" height="36" rx="6" fill="#f4a3b6" />
      <rect x="6" y="4" width="10" height="36" rx="5" fill="#e97e99" />
      <rect x="22" y="12" width="20" height="3.4" rx="1.7" fill="#fff" opacity="0.75" />
      <rect x="22" y="21" width="20" height="3.4" rx="1.7" fill="#fff" opacity="0.75" />
      <path d="M6 40h42a5 5 0 0 1-5 4H11a5 5 0 0 1-5-4Z" fill="#fdfdfd" />
    </svg>
  )
}

/* ------------------------------------------------------------ people art */

/** Stylised 3D-style avatar bust used by the quiz card and profile. */
export function PersonAvatar({ size = 46, skin = '#8b5a3c', hair = '#2b1c14', shirt = '#f5f7fa' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden>
      <rect width="100" height="100" rx="50" fill="#f8d9b8" />
      <path d="M50 96c-20 0-32-9-32-20 0-9 14-15 32-15s32 6 32 15c0 11-12 20-32 20Z" fill={shirt} />
      <ellipse cx="50" cy="46" rx="23" ry="27" fill={skin} />
      <path d="M27 42c0-16 10-25 23-25s23 9 23 25c-4-9-12-13-23-13S31 33 27 42Z" fill={hair} />
      <ellipse cx="41" cy="48" rx="3" ry="4" fill="#1d1512" />
      <ellipse cx="59" cy="48" rx="3" ry="4" fill="#1d1512" />
      <path d="M43 60q7 6 14 0" stroke="#3d2418" strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  )
}

/** Neutral grey 3D bust (screen 2 profile chip). */
export function GreyAvatar({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden>
      <rect width="100" height="100" rx="50" fill="#f6cfa6" />
      <path d="M50 98c-21 0-34-10-34-22 0-10 15-17 34-17s34 7 34 17c0 12-13 22-34 22Z" fill="#dcdce0" />
      <ellipse cx="50" cy="44" rx="24" ry="28" fill="#e8e8ec" />
      <ellipse cx="41" cy="45" rx="2.6" ry="3.4" fill="#b9b9c0" />
      <ellipse cx="59" cy="45" rx="2.6" ry="3.4" fill="#b9b9c0" />
    </svg>
  )
}

/** Avatar with glasses (screen 3 profile chip). */
export function GlassesAvatar({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden>
      <rect width="100" height="100" rx="50" fill="#8f6bd8" />
      <path d="M50 98c-21 0-34-10-34-22 0-10 15-17 34-17s34 7 34 17c0 12-13 22-34 22Z" fill="#7fc4e8" />
      <ellipse cx="50" cy="44" rx="23" ry="27" fill="#f0c39c" />
      <path d="M27 40c0-15 10-24 23-24s23 9 23 24c-5-8-12-12-23-12s-18 4-23 12Z" fill="#3a2a20" />
      <g stroke="#2f2a3a" strokeWidth="2.6" fill="none">
        <circle cx="40" cy="48" r="7.5" />
        <circle cx="61" cy="48" r="7.5" />
        <path d="M47.5 48h6" />
      </g>
      <path d="M43 62q7 5 14 0" stroke="#8a5a3e" strokeWidth="2.8" strokeLinecap="round" fill="none" />
    </svg>
  )
}

/** Editorial thumbnail: person seated on a chair (back-pain programme). */
export function BackCareThumb({ width = 92, height = 76 }) {
  return (
    <svg width={width} height={height} viewBox="0 0 92 76" aria-hidden>
      <rect width="92" height="76" fill="#efe9e2" />
      <rect x="0" y="52" width="92" height="24" fill="#e2d9cf" />
      <rect x="6" y="8" width="26" height="32" rx="4" fill="#e6dfd6" />
      <path d="M52 34h20v34H52z" fill="#4c4a52" />
      <path d="M48 30c8 0 12 5 12 12v22H44V40c0-6 1-10 4-10Z" fill="#9c3f52" />
      <circle cx="50" cy="22" r="8" fill="#e6b899" />
      <path d="M43 20c0-6 4-9 8-9s8 3 8 8c-3-3-5-4-9-4s-6 2-7 5Z" fill="#3a2c24" />
      <path d="M44 64h26v4H44z" fill="#3f3d45" />
    </svg>
  )
}
