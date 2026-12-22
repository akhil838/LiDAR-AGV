import type { ArtProps } from './common'
import { DARK, GOLD, GREEN, INK, PAPER, PAPER_2, PinDots, PL, TRACE } from './common'

/* 02 — Radxa Cubie A7A: single-board computer, top-down PCB drawing. */
export function RadxaArt({ active }: ArtProps) {
  return (
    <svg
      className="part-art"
      viewBox="0 0 460 190"
      role="img"
      aria-label="Engineering drawing of the Radxa Cubie A7A single-board computer"
    >
      {/* PCB */}
      <rect x="14" y="8" width="434" height="172" rx="10" fill={GREEN} stroke={INK} strokeWidth="1.6" />

      {/* copper traces */}
      <g fill="none" stroke={TRACE} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 186 68 H 154 L 136 50 H 26" />
        <path d="M 186 86 H 150 L 128 64 H 26" />
        <path d="M 186 104 H 160 L 140 124 H 96 V 150" />
        <path d="M 270 80 H 298" />
        <path d="M 270 96 H 298" />
        <path d="M 226 124 V 160" />
        <path d="M 191 124 V 156" />
        <path d="M 261 120 V 158" />
        <path d="M 296 146 V 160" />
        <path d="M 331 124 V 158" />
        <path d="M 350 92 H 434" />
        <path d="M 350 126 H 436" />
      </g>

      {/* 40-pin style edge header + chip pins */}
      <rect x="60" y="8" width="112" height="14" rx="2" fill={DARK} stroke={INK} strokeWidth="1.2" />
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={i} x={65 + i * 8.7} y="11" width="4" height="8" fill="#c9a44c" />
      ))}
      <g stroke="#c9a44c" strokeWidth="1" opacity="0.85">
        {Array.from({ length: 7 }, (_, i) => (
          <line key={`t${i}`} x1={197 + i * 10} y1="49" x2={197 + i * 10} y2="54" />
        ))}
        {Array.from({ length: 7 }, (_, i) => (
          <line key={`b${i}`} x1={197 + i * 10} y1="120" x2={197 + i * 10} y2="125" />
        ))}
        {Array.from({ length: 6 }, (_, i) => (
          <line key={`l${i}`} x1="181" y1={64 + i * 9} x2="186" y2={64 + i * 9} />
        ))}
        {Array.from({ length: 6 }, (_, i) => (
          <line key={`r${i}`} x1="270" y1={64 + i * 9} x2="275" y2={64 + i * 9} />
        ))}
      </g>

      {/* SoC */}
      <rect x="186" y="54" width="84" height="66" rx="4" fill="#202426" stroke={INK} strokeWidth="1.4" />
      <rect x="204" y="72" width="48" height="32" rx="2" fill="#30373a" />
      <circle cx="195" cy="63" r="2" fill={GOLD} />
      <text className="art-silk" x="228" y="92" textAnchor="middle" fontSize="9">
        A733
      </text>

      {/* RAM + PMIC */}
      <rect x="298" y="58" width="52" height="42" rx="3" fill="#202426" stroke={INK} strokeWidth="1.3" />
      <text className="art-silk is-mute" x="324" y="82" textAnchor="middle" fontSize="7.5">
        LPDDR4
      </text>
      <rect x="298" y="112" width="44" height="28" rx="3" fill="#202426" stroke={INK} strokeWidth="1.3" />
      <text className="art-silk is-mute" x="320" y="129" textAnchor="middle" fontSize="7.5">
        PMIC
      </text>

      {/* passives */}
      <g fill="#d5d0c4" stroke={INK} strokeWidth="1">
        <circle cx="166" cy="136" r="4" />
        <circle cx="178" cy="140" r="3.2" />
        <circle cx="360" cy="52" r="4" />
        <rect x="356" y="122" width="18" height="9" rx="1.5" />
        <rect x="60" y="128" width="22" height="14" rx="3" fill="#3a3b3e" />
      </g>
      <rect x="86" y="112" width="30" height="12" rx="2" fill="#202426" stroke={INK} strokeWidth="1" />

      {/* mounting holes */}
      {[
        [32, 26],
        [430, 26],
        [430, 162],
      ].map(([cx, cy]) => (
        <g key={`${cx}-${cy}`}>
          <circle cx={cx} cy={cy} r="5.5" fill={PAPER_2} stroke={INK} strokeWidth="1.2" />
          <circle cx={cx} cy={cy} r="2.4" fill={PAPER} stroke={INK} strokeWidth="1" />
        </g>
      ))}

      {/* board edge ports */}
      <rect x="434" y="28" width="24" height="20" rx="2" fill="#bdb7aa" stroke={INK} strokeWidth="1.2" />
      <rect x="442" y="32" width="12" height="12" rx="1" fill={DARK} />
      <rect x="434" y="54" width="24" height="20" rx="2" fill="#bdb7aa" stroke={INK} strokeWidth="1.2" />
      <rect x="442" y="58" width="12" height="12" rx="1" fill={DARK} />
      <rect x="438" y="86" width="20" height="14" rx="5" fill="#bdb7aa" stroke={INK} strokeWidth="1.2" />
      <rect x="436" y="108" width="22" height="18" rx="2" fill="#bdb7aa" stroke={INK} strokeWidth="1.2" />
      <circle cx="442" cy="146" r="6" fill="#bdb7aa" stroke={INK} strokeWidth="1.2" />
      <circle cx="442" cy="146" r="2.2" fill={DARK} />

      {/* silkscreen labels */}
      <text className="art-silk" x="184" y="27" fontSize="9.5" letterSpacing="0.1em">
        RADXA CUBIE A7A
      </text>
      <text className="art-silk is-mute" x="432" y="170" textAnchor="end" fontSize="7.5">
        REV 1.0
      </text>
      <text className="art-silk is-mute" x="60" y="108" fontSize="7.5">
        5V / 3A
      </text>

      {/* header strips */}
      <rect x="0" y="44" width="28" height="88" rx="3" fill={DARK} stroke={INK} strokeWidth="1.3" />
      <rect x="142" y="170" width="204" height="20" rx="2" fill={DARK} stroke={INK} strokeWidth="1.3" />
      <PL id="radxa.5v" x={34} y={57.5} light size={10.5} />
      <PL id="radxa.gnd" x={34} y={79.5} light size={10.5} />
      <PL id="radxa.rx" x={34} y={101.5} light size={10.5} />
      <PL id="radxa.tx" x={34} y={123.5} light size={10.5} />
      <PL id="radxa.gpio13" x={156} y={163} anchor="middle" light size={9} />
      <PL id="radxa.vsrv" x={191} y={163} anchor="middle" light size={9} />
      <PL id="radxa.gsrv" x={226} y={163} anchor="middle" light size={9} />
      <PL id="radxa.vin" x={261} y={163} anchor="middle" light size={9} />
      <PL id="radxa.gin" x={296} y={163} anchor="middle" light size={9} />
      <PL id="radxa.gpio12" x={331} y={163} anchor="middle" light size={9} />

      <PinDots
        active={active}
        pins={[
          ['radxa.5v', 0, 54],
          ['radxa.gnd', 0, 76],
          ['radxa.rx', 0, 98],
          ['radxa.tx', 0, 120],
          ['radxa.gpio13', 156, 190],
          ['radxa.vsrv', 191, 190],
          ['radxa.gsrv', 226, 190],
          ['radxa.vin', 261, 190],
          ['radxa.gin', 296, 190],
          ['radxa.gpio12', 331, 190],
        ]}
      />
    </svg>
  )
}
