import type { ArtProps } from './common'
import { DARK, GOLD, INK, PAPER_2, PinDots, PL } from './common'

/* 06 — 3S LiPo pack: brick with orange label, balance plug and XT60 main leads. */
export function LipoArt({ active }: ArtProps) {
  return (
    <svg
      className="part-art"
      viewBox="0 0 330 120"
      role="img"
      aria-label="Engineering drawing of the 3S LiPo battery pack with XT60 plug"
    >
      {/* balance lead */}
      <g fill="none" strokeWidth="1.6" strokeLinecap="round">
        <path d="M 32 10 C 44 10 42 22 54 22" stroke="#d99a00" />
        <path d="M 32 14 C 46 14 46 22 58 22" stroke="#bdb7aa" />
        <path d="M 32 18 C 46 18 50 22 62 22" stroke="#d8372a" />
        <path d="M 32 22 C 48 22 54 24 66 24" stroke="#17181b" />
      </g>
      <rect x="8" y="6" width="24" height="20" rx="2" fill={PAPER_2} stroke={INK} strokeWidth="1.2" />
      <g stroke={INK} strokeWidth="1" opacity="0.5">
        <line x1="14" y1="9" x2="14" y2="23" />
        <line x1="20" y1="9" x2="20" y2="23" />
        <line x1="26" y1="9" x2="26" y2="23" />
      </g>

      {/* main leads to XT60 */}
      <g fill="none" strokeWidth="4.4" strokeLinecap="round">
        <path d="M 206 60 C 236 60 260 52 294 52" stroke="#d8372a" />
        <path d="M 206 82 C 236 82 260 76 294 76" stroke="#17181b" />
      </g>

      {/* pack brick */}
      <rect x="30" y="22" width="176" height="78" rx="8" fill={DARK} stroke={INK} strokeWidth="1.5" />
      <g stroke="#3a3b3e" strokeWidth="1.2">
        <line x1="74" y1="24" x2="74" y2="98" />
        <line x1="118" y1="24" x2="118" y2="98" />
        <line x1="162" y1="24" x2="162" y2="98" />
      </g>
      <rect x="48" y="30" width="126" height="54" rx="3" fill="#ff5a1f" stroke={INK} strokeWidth="1.3" />
      <text className="art-title is-light" x="111" y="49" textAnchor="middle" fontSize="15" letterSpacing="-0.01em">
        3S LiPo
      </text>
      <text className="art-title is-light" x="111" y="62" textAnchor="middle" fontSize="8.6">
        11.1V · 2200mAh
      </text>
      <text className="art-title is-light" x="111" y="74" textAnchor="middle" fontSize="7.6" opacity="0.9">
        30C · XT60
      </text>

      {/* XT60 connector */}
      <rect x="290" y="34" width="40" height="60" rx="5" fill={GOLD} stroke={INK} strokeWidth="1.5" />
      <rect x="296" y="40" width="28" height="48" rx="3" fill="#e8b53a" stroke={INK} strokeWidth="1.1" />
      <text className="art-note" x="310" y="128" textAnchor="middle" fontSize="7" opacity="0">
        XT60
      </text>
      <PL id="lipo.pos" x={306} y={56} anchor="middle" size={13} />
      <PL id="lipo.neg" x={306} y={80} anchor="middle" size={13} />

      <PinDots
        active={active}
        pins={[
          ['lipo.pos', 330, 52],
          ['lipo.neg', 330, 76],
        ]}
      />
    </svg>
  )
}
