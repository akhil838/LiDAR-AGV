import type { ArtProps } from './common'
import { BLUE, DARK, GOLD, INK, INK_SOFT, PAPER, PinDots, PL, RED, STEEL } from './common'

function EscBody() {
  return (
    <g>
      <rect x="58" y="38" width="184" height="94" rx="16" fill="#1d1e21" stroke={INK} strokeWidth="1.5" />
      <rect x="68" y="46" width="164" height="78" rx="11" fill="#26282c" />
      <rect x="86" y="54" width="92" height="48" rx="4" fill={PAPER} stroke={INK} strokeWidth="1.2" />
      <text className="art-title" x="132" y="72" textAnchor="middle" fontSize="15">
        30A ESC
      </text>
      <text className="art-note" x="132" y="86" textAnchor="middle" fontSize="7.4">
        2–4S · 5V BEC
      </text>
      <text className="art-note" x="132" y="96" textAnchor="middle" fontSize="6.4">
        BI-DIRECTIONAL
      </text>
      {[204, 228, 204].map((cx, i) => (
        <g key={cx + '-' + i}>
          <circle cx={cx} cy={i === 2 ? 90 : 68} r="8" fill={STEEL} stroke={INK} strokeWidth="1.2" />
          <circle cx={cx} cy={i === 2 ? 90 : 68} r="2.4" fill={INK} />
        </g>
      ))}
      <rect x="218" y="82" width="26" height="16" rx="2" fill="#3a3b3e" stroke={INK} strokeWidth="1" />
      {Array.from({ length: 7 }, (_, i) => (
        <rect key={i} x={73 + i * 20} y="110" width="12" height="8" rx="1" fill="#3a3b3e" stroke={INK} strokeWidth="0.8" />
      ))}
    </g>
  )
}

function EscTop({ active }: ArtProps) {
  return (
    <g>
      <rect x="92" y="0" width="116" height="38" rx="5" fill={DARK} stroke={INK} strokeWidth="1.4" />
      <PL id="esc.bec" x={112} y={24} anchor="middle" light size={9.2} />
      <PL id="esc.gnd" x={150} y={24} anchor="middle" light size={9.2} />
      <PL id="esc.sig" x={188} y={24} anchor="middle" light size={9.2} />
      <PinDots
        active={active}
        pins={[
          ['esc.bec', 112, 0],
          ['esc.gnd', 150, 0],
          ['esc.sig', 188, 0],
        ]}
      />
    </g>
  )
}

/* 04 — 30A bi-directional ESC, desktop: power in on the left, signal on top, 3φ out on the right. */
export function EscArt({ active }: ArtProps) {
  return (
    <svg
      className="part-art"
      viewBox="0 0 300 165"
      role="img"
      aria-label="Engineering drawing of the 30A bi-directional ESC with 5V BEC"
    >
      <g fill="none" strokeWidth="4.2" strokeLinecap="round">
        <path d="M 0 66 C 24 66 40 72 62 72" stroke={RED} />
        <path d="M 0 90 C 24 90 40 86 62 86" stroke={INK_SOFT} />
        <path d="M 242 88 C 264 88 284 82 300 82" stroke={GOLD} />
        <path d="M 242 102 C 264 102 282 104 300 104" stroke={BLUE} />
        <path d="M 242 116 C 264 116 284 126 300 126" stroke={INK} />
      </g>
      <EscBody />
      <EscTop active={active} />

      <PL id="esc.pos" x={12} y={59} size={12} />
      <PL id="esc.neg" x={12} y={83} size={12} />
      <PL id="esc.a" x={274} y={74} anchor="end" size={11} />
      <PL id="esc.b" x={274} y={96} anchor="end" size={11} />
      <PL id="esc.c" x={274} y={118} anchor="end" size={11} />

      <g stroke={INK} strokeWidth="1.1">
        <rect x="282" y="77.5" width="12" height="9" rx="3" fill={GOLD} />
        <rect x="282" y="99.5" width="12" height="9" rx="3" fill={BLUE} />
        <rect x="282" y="121.5" width="12" height="9" rx="3" fill={INK} />
      </g>
      <PinDots
        active={active}
        pins={[
          ['esc.pos', 0, 66],
          ['esc.neg', 0, 90],
          ['esc.a', 300, 82],
          ['esc.b', 300, 104],
          ['esc.c', 300, 126],
        ]}
      />
    </svg>
  )
}

/* 04 — compact variant: 3φ out runs along the bottom edge for a vertical feed to the motor. */
export function EscCompactArt({ active }: ArtProps) {
  return (
    <svg
      className="part-art"
      viewBox="0 0 300 190"
      role="img"
      aria-label="Engineering drawing of the 30A bi-directional ESC with 5V BEC"
    >
      <g fill="none" strokeWidth="4.2" strokeLinecap="round">
        <path d="M 0 64 C 24 64 40 70 62 70" stroke={RED} />
        <path d="M 0 86 C 24 86 40 88 62 88" stroke={INK_SOFT} />
        <path d="M 198 132 C 198 164 220 172 242 190" stroke={GOLD} />
        <path d="M 212 132 C 212 162 242 170 258 190" stroke={BLUE} />
        <path d="M 226 132 C 226 160 258 170 274 190" stroke={INK} />
      </g>
      <EscBody />
      <EscTop active={active} />

      <PL id="esc.pos" x={12} y={57} size={12} />
      <PL id="esc.neg" x={12} y={79} size={12} />
      <PL id="esc.a" x={242} y={166} anchor="middle" size={9.5} />
      <PL id="esc.b" x={258} y={166} anchor="middle" size={9.5} />
      <PL id="esc.c" x={274} y={166} anchor="middle" size={9.5} />

      <g stroke={INK} strokeWidth="1.1">
        <rect x="237.5" y="172" width="9" height="15" rx="3" fill={GOLD} />
        <rect x="253.5" y="172" width="9" height="15" rx="3" fill={BLUE} />
        <rect x="269.5" y="172" width="9" height="15" rx="3" fill={INK} />
      </g>
      <PinDots
        active={active}
        pins={[
          ['esc.pos', 0, 64],
          ['esc.neg', 0, 86],
          ['esc.a', 242, 190],
          ['esc.b', 258, 190],
          ['esc.c', 274, 190],
        ]}
      />
    </svg>
  )
}
