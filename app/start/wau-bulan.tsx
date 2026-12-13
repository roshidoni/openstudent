import type { CSSProperties, ReactNode } from "react";

const ink = "#391935";
const jade = "#08716c";
const coral = "#fa5045";
const gold = "#ffb638";
const cream = "#fff0bc";

// Each paper cut sits on one of the moving bands. Coordinates share a
// 500 × 500 drawing grid, so every cut keeps its place as the kite shrinks.
function cut(x: number, y: number, w: number, h: number, art: ReactNode, angle = 0) {
  return {
    style: {
      "--x": `${x / 5}%`, "--y": `${y / 5}%`,
      "--w": `${w / 5}%`, "--h": `${h / 5}%`, "--angle": `${angle}deg`,
    } as CSSProperties,
    art: <svg viewBox={`0 0 ${w} ${h}`} fill={ink} strokeLinejoin="round" strokeLinecap="round">{art}</svg>,
  };
}

function pair(x: number, y: number, w: number, h: number, art: ReactNode) {
  return [
    cut(x, y, w, h, art),
    cut(500 - x - w, y, w, h, <g transform={`translate(${w} 0) scale(-1 1)`}>{art}</g>),
  ];
}

const bow = "M13 198C104 150 136 5 250 5S396 150 487 198C425 241 328 266 250 218C172 266 75 241 13 198Z";
const moon = "M6 5Q180 137 354 5C325 121 236 159 180 170C124 159 35 121 6 5Z";
const angles = [0, 72, 144, -144, -72];

// Keep the 22 cuts in the same order as the other country motifs.
export const wauBands = [
  cut(244, 44, 12, 391, <rect x="2" y="2" width="8" height="387" rx="4" fill={gold} stroke={ink} strokeWidth="4" />),

  cut(70, 281, 360, 178, <>
    <path d={moon} fill={gold} stroke={ink} strokeWidth="7" />
    <path d="M29 36Q180 139 331 36C301 110 230 146 180 155C130 146 59 110 29 36Z" fill={jade} stroke={ink} strokeWidth="4" />
    <path d="M58 65Q107 95 156 100M302 65Q253 95 204 100" stroke={cream} strokeWidth="5" strokeDasharray="1 12" fill="none" />
  </>),
  cut(0, 50, 500, 254, <>
    <path d={bow} fill={gold} stroke={ink} strokeWidth="7" />
    <path d="M40 197C115 147 151 20 250 20S385 147 460 197C402 227 316 250 250 201C184 250 98 227 40 197Z"
      fill={coral} stroke={ink} strokeWidth="4" />
    <path d="M59 196C124 141 163 34 250 34S376 141 441 196" stroke={cream} strokeWidth="5.5" strokeDasharray="1 13" fill="none" />
  </>),

  // Scrolls leave space around the flower and follow the curve of each wing.
  ...pair(60, 110, 150, 165, <g transform="translate(-60 -110)">
    <path d="M69 249C106 242 110 191 139 181C172 170 182 211 158 218C143 223 134 211 142 201C147 215 164 203 153 196C139 186 127 216 121 230Q105 261 69 249Z"
      fill={jade} stroke={ink} strokeWidth="4" />
    <path d="M115 255Q132 249 136 229Q120 233 115 255M135 261Q162 259 177 227Q149 230 135 261" stroke={ink} strokeWidth="3.5" fill={gold} />
    <path d="M165 264Q183 260 195 241Q175 243 165 264" fill={cream} />
    <path d="M145 169Q157 145 184 138Q174 167 145 169" fill={gold} stroke={ink} strokeWidth="3.5" />
    <path d="M88 247Q106 240 119 213Q110 243 88 247" fill={cream} />
    <circle cx="192" cy="124" r="4.5" fill={cream} />
  </g>),
  ...pair(142, 363, 83, 62, <g>
    <path d="M2 4Q27 9 37 32Q16 28 2 4M40 23Q64 22 78 49Q57 46 40 23" fill={gold} stroke={ink} strokeWidth="3" />
  </g>),

  // The ten petals share a single pivot, at (250, 188).
  ...angles.map(angle => cut(226, 106, 48, 82, <>
    <path d="M24 3Q67 42 24 79Q-19 42 24 3Z" fill={jade} stroke={ink} strokeWidth="4" />
    <path d="M24 14L30 26L24 39L18 26Z" fill={gold} />
  </>, angle + 36)),
  ...angles.map(angle => cut(218, 112, 64, 76, <>
    <path d="M32 73C22 64 1 43 4 24Q7 6 22 7L32 3L42 7Q57 6 60 24C63 43 42 64 32 73Z"
      fill={cream} stroke={ink} strokeWidth="4" />
    <path d="M32 66Q8 40 16 24L26 32L32 14L38 32L48 24Q56 40 32 66" fill={gold} />
    <path d="M32 60Q21 48 32 34Q43 48 32 60" fill={coral} />
  </>, angle)),
  cut(226, 164, 48, 48, <>
    <circle cx="24" cy="24" r="21" fill={coral} stroke={ink} strokeWidth="5" />
    <path d="M24 9Q28 20 39 24Q28 28 24 39Q20 28 9 24Q20 20 24 9" fill={cream} />
  </>),

  ...pair(-10, 242, 46, 124, <g stroke={ink} strokeWidth="4">
    <path d="M23 6V41" />
    <path d="M23 48C12 79 42 86 41 110C26 100 1 86 16 47Z" fill={gold} />
    <path d="M23 45C37 81 5 86 12 119C-13 81 26 68 18 45Z" fill={coral} />
    <circle cx="23" cy="24" r="8" fill={jade} />
    <path d="M9 49Q12 33 23 33Q34 33 37 49Z" fill={gold} />
  </g>),
  cut(211, 2, 78, 64, <g stroke={ink} strokeWidth="4">
    <path d="M39 59Q7 56 3 22Q33 26 39 59Q45 26 75 22Q71 56 39 59Z" fill={gold} />
    <path d="M39 59Q8 30 39 3Q70 30 39 59Z" fill={jade} />
    <path d="M39 51Q26 35 39 19Q52 35 39 51" stroke="none" fill={cream} />
  </g>),
  cut(216, 359, 68, 80, <>
    <path d="M34 13L58 41L34 70L10 41Z" fill={coral} stroke={ink} strokeWidth="5" />
    <path d="M34 24L48 41L34 59L20 41Z" fill={cream} />
    <path d="M34 33L40 41L34 49L28 41Z" fill={jade} />
  </>),
];
