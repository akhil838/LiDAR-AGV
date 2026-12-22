import type { ArtProps } from './common'
import { ACCENT, INK, INK_SOFT, PAPER, PAPER_2, PinDots, PL, RED, SERVO, SERVO_TOP } from './common'

/* 05 — MG90S micro servo: blue case, top gear cap + horn, 3-pin lead on the top edge. */
export function ServoArt({ active }: ArtProps) {
  return (
    <svg
      className="part-art"
      viewBox="0 0 300 180"
      role="img"
      aria-label="Engineering drawing of the MG90S metal-gear micro servo"
    >
      {/* servo lead harness */}
      <g fill="none" strokeWidth="2.4" strokeLinecap="round">
        <path d="M 111 36 C 150 46 196 40 204 82" stroke={ACCENT} />
        <path d="M 150 36 C 178 46 206 52 207 86" stroke={RED} />
        <path d="M 189 36 C 202 44 214 60 209 90" stroke={INK_SOFT} />
      </g>

      {/* mounting tabs */}
      <rect x="50" y="130" width="34" height="20" rx="3" fill={SERVO} stroke={INK} strokeWidth="1.3" />
      <rect x="216" y="130" width="34" height="20" rx="3" fill={SERVO} stroke={INK} strokeWidth="1.3" />
      <circle cx="61" cy="140" r="4.5" fill={PAPER} stroke={INK} strokeWidth="1.2" />
      <circle cx="231" cy="140" r="4.5" fill={PAPER} stroke={INK} strokeWidth="1.2" />

      {/* body */}
      <rect x="76" y="72" width="140" height="82" rx="6" fill={SERVO} stroke={INK} strokeWidth="1.5" />
      <rect x="84" y="64" width="124" height="28" rx="6" fill={SERVO_TOP} stroke={INK} strokeWidth="1.4" />
      <line x1="76" y1="136" x2="216" y2="136" stroke={INK} strokeWidth="1" opacity="0.3" />
      <circle cx="87" cy="82" r="2.6" fill={PAPER_2} stroke={INK} strokeWidth="1" />
      <circle cx="205" cy="82" r="2.6" fill={PAPER_2} stroke={INK} strokeWidth="1" />
      <circle cx="87" cy="145" r="2.6" fill={PAPER_2} stroke={INK} strokeWidth="1" />
      <circle cx="205" cy="145" r="2.6" fill={PAPER_2} stroke={INK} strokeWidth="1" />

      {/* label */}
      <rect x="96" y="98" width="100" height="34" rx="3" fill={PAPER} stroke={INK} strokeWidth="1.2" />
      <text className="art-title" x="146" y="113" textAnchor="middle" fontSize="13" letterSpacing="0.04em">
        MG90S
      </text>
      <text className="art-note" x="146" y="125" textAnchor="middle" fontSize="6.8">
        METAL GEAR · 180°
      </text>

      {/* horn + hub */}
      <rect x="104" y="52" width="84" height="10" rx="5" fill={PAPER} stroke={INK} strokeWidth="1.3" />
      <circle cx="114" cy="57" r="2.2" fill={PAPER_2} stroke={INK} strokeWidth="1" />
      <circle cx="178" cy="57" r="2.2" fill={PAPER_2} stroke={INK} strokeWidth="1" />
      <circle cx="146" cy="62" r="12" fill={PAPER_2} stroke={INK} strokeWidth="1.4" />
      <circle cx="146" cy="62" r="4" fill="#bdb7aa" stroke={INK} strokeWidth="1.1" />

      {/* 3-pin connector on the top edge */}
      <rect x="88" y="0" width="124" height="36" rx="5" fill={INK} stroke={INK} strokeWidth="1.4" />
      <g stroke="#c9a44c" strokeWidth="1.3">
        <line x1="111" y1="8" x2="111" y2="14" />
        <line x1="150" y1="8" x2="150" y2="14" />
        <line x1="189" y1="8" x2="189" y2="14" />
      </g>
      <PL id="servo.sig" x={111} y={26} anchor="middle" light size={9.5} />
      <PL id="servo.vcc" x={150} y={26} anchor="middle" light size={9.5} />
      <PL id="servo.gnd" x={189} y={26} anchor="middle" light size={9.5} />

      <PinDots
        active={active}
        pins={[
          ['servo.sig', 111, 0],
          ['servo.vcc', 150, 0],
          ['servo.gnd', 189, 0],
        ]}
      />
    </svg>
  )
}
