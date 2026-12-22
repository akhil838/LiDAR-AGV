import type { ArtProps } from './common'
import { BLUE, GOLD, GOLD_DARK, INK, PAPER, PinDots, PL, STEEL } from './common'

/* 03 — A2212 1300KV outrunner: upright motor, 3φ leads on the left edge. */
export function MotorArt({ active }: ArtProps) {
  return (
    <svg
      className="part-art"
      viewBox="0 0 300 220"
      role="img"
      aria-label="Engineering drawing of the A2212 1300KV brushless outrunner motor"
    >
      <line x1="172" y1="4" x2="172" y2="216" stroke="#9b9587" strokeWidth="1" strokeDasharray="9 4 2 4" opacity="0.6" />

      <g fill="none" strokeWidth="4.4" strokeLinecap="round">
        <path d="M 0 92 C 36 92 62 148 106 166" stroke={GOLD} />
        <path d="M 0 120 C 36 120 58 160 106 172" stroke={BLUE} />
        <path d="M 0 148 C 34 148 58 170 104 178" stroke={INK} />
      </g>

      {/* mounting plate */}
      <rect x="96" y="148" width="148" height="34" rx="6" fill={STEEL} stroke={INK} strokeWidth="1.4" />
      <circle cx="106" cy="172" r="4.5" fill={PAPER} stroke={INK} strokeWidth="1.1" />
      <circle cx="236" cy="172" r="4.5" fill={PAPER} stroke={INK} strokeWidth="1.1" />

      {/* shaft + nut */}
      <rect x="166" y="14" width="12" height="50" fill={STEEL} stroke={INK} strokeWidth="1.3" />
      <rect x="159" y="7" width="26" height="10" rx="2" fill="#bdb7aa" stroke={INK} strokeWidth="1.2" />

      {/* gold bell */}
      <rect x="112" y="58" width="120" height="112" rx="18" fill={GOLD} stroke={INK} strokeWidth="1.5" />
      {[140, 156, 172, 188].map((x) => (
        <rect key={x} x={x} y="72" width="7" height="32" rx="3.5" fill={GOLD_DARK} opacity="0.8" />
      ))}
      <rect x="130" y="116" width="84" height="32" rx="3" fill={PAPER} stroke={INK} strokeWidth="1.2" />
      <text className="art-title" x="172" y="130" textAnchor="middle" fontSize="11">
        A2212
      </text>
      <text className="art-note" x="172" y="141" textAnchor="middle" fontSize="8">
        1300KV
      </text>
      <rect x="142" y="166" width="60" height="16" rx="4" fill="#3a3b3e" stroke={INK} strokeWidth="1.2" />

      <PL id="motor.a" x={13} y={84} size={11} />
      <PL id="motor.b" x={13} y={112} size={11} />
      <PL id="motor.c" x={13} y={140} size={11} />
      <PinDots
        active={active}
        pins={[
          ['motor.a', 0, 92],
          ['motor.b', 0, 120],
          ['motor.c', 0, 148],
        ]}
      />
    </svg>
  )
}

/* 03 — compact variant: motor laid horizontally, 3φ leads enter along the top edge. */
export function MotorCompactArt({ active }: ArtProps) {
  return (
    <svg
      className="part-art"
      viewBox="0 0 300 170"
      role="img"
      aria-label="Engineering drawing of the A2212 1300KV brushless outrunner motor"
    >
      <line x1="28" y1="88" x2="296" y2="88" stroke="#9b9587" strokeWidth="1" strokeDasharray="9 4 2 4" opacity="0.6" />

      <g fill="none" strokeWidth="4.2" strokeLinecap="round">
        <path d="M 242 0 C 242 24 202 24 196 48" stroke={GOLD} />
        <path d="M 258 0 C 258 22 206 28 202 56" stroke={BLUE} />
        <path d="M 274 0 C 274 22 212 32 208 66" stroke={INK} />
      </g>

      {/* stator base */}
      <rect x="42" y="40" width="34" height="96" rx="6" fill={STEEL} stroke={INK} strokeWidth="1.4" />
      <circle cx="55" cy="54" r="4.5" fill={PAPER} stroke={INK} strokeWidth="1.1" />
      <circle cx="55" cy="122" r="4.5" fill={PAPER} stroke={INK} strokeWidth="1.1" />
      <circle cx="60" cy="88" r="7" fill="#3a3b3e" stroke={INK} strokeWidth="1.2" />

      {/* shaft + nut */}
      <rect x="204" y="82" width="68" height="12" fill={STEEL} stroke={INK} strokeWidth="1.3" />
      <rect x="272" y="76" width="10" height="24" rx="2" fill="#bdb7aa" stroke={INK} strokeWidth="1.2" />

      {/* gold bell */}
      <rect x="72" y="44" width="136" height="88" rx="18" fill={GOLD} stroke={INK} strokeWidth="1.5" />
      {[56, 70, 84, 98].map((y) => (
        <rect key={y} x="86" y={y} width="42" height="5.5" rx="2.7" fill={GOLD_DARK} opacity="0.8" />
      ))}
      <rect x="142" y="64" width="58" height="48" rx="3" fill={PAPER} stroke={INK} strokeWidth="1.2" />
      <text className="art-title" x="171" y="82" textAnchor="middle" fontSize="10.5">
        A2212
      </text>
      <text className="art-note" x="171" y="96" textAnchor="middle" fontSize="8">
        1300KV
      </text>

      <PL id="motor.a" x={251} y={24} size={11} />
      <PL id="motor.b" x={267} y={24} size={11} />
      <PL id="motor.c" x={283} y={24} size={11} />
      <PinDots
        active={active}
        pins={[
          ['motor.a', 242, 0],
          ['motor.b', 258, 0],
          ['motor.c', 274, 0],
        ]}
      />
    </svg>
  )
}
