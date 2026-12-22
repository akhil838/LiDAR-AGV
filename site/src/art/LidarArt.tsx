import type { ArtProps } from './common'
import { ACCENT, BLUE, INK, INK_SOFT, MUTE, PAPER, PAPER_2, PinDots, PL, RED, STEEL } from './common'

/* 01 — RPLIDAR A1: rotating 360° turret on a base plate, 4-pin UART adapter on the right edge. */
export function LidarArt({ active }: ArtProps) {
  return (
    <svg
      className="part-art"
      viewBox="0 0 320 150"
      role="img"
      aria-label="Engineering drawing of the RPLIDAR A1 360-degree LiDAR scanner with a 4-pin UART adapter"
    >
      {/* rotation sweep callout */}
      <path d="M 52 48 A 78 34 0 0 1 194 48" fill="none" stroke={MUTE} strokeWidth="1" strokeDasharray="4 4" opacity="0.7" />
      <path d="M 187 39 L 196 48 L 183 52" fill="none" stroke={MUTE} strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" opacity="0.85" />
      <text className="art-note" x="124" y="13" textAnchor="middle">
        360° SCAN
      </text>

      {/* adapter harness */}
      <g fill="none" strokeWidth="2.2" strokeLinecap="round">
        <path d="M 262 38 C 236 38 226 96 204 108" stroke={RED} />
        <path d="M 262 64 C 238 64 228 104 204 111" stroke={INK_SOFT} />
        <path d="M 262 90 C 238 90 228 108 202 114" stroke={BLUE} />
        <path d="M 262 116 C 238 116 228 112 200 117" stroke={BLUE} />
      </g>

      {/* base plate */}
      <rect x="26" y="100" width="180" height="28" rx="9" fill="#3a3b3e" stroke={INK} strokeWidth="1.4" />
      <circle cx="44" cy="114" r="4.5" fill={STEEL} stroke={INK} strokeWidth="1.2" />
      <circle cx="188" cy="114" r="4.5" fill={STEEL} stroke={INK} strokeWidth="1.2" />

      {/* turret body */}
      <path
        d="M 60 56 A 62 20 0 0 1 184 56 L 184 84 A 62 20 0 0 1 60 84 Z"
        fill="#27292c"
        stroke={INK}
        strokeWidth="1.5"
      />
      <path d="M 60 70 A 62 20 0 0 0 184 70" fill="none" stroke={ACCENT} strokeWidth="2.2" />
      <ellipse cx="122" cy="56" rx="62" ry="20" fill="#34373b" stroke={INK} strokeWidth="1.5" />
      <circle cx="122" cy="55" r="25" fill="#2c2e31" stroke={INK} strokeWidth="1.2" />
      <circle cx="122" cy="55" r="12" fill="#3f4246" stroke={INK} strokeWidth="1.2" />
      <circle cx="122" cy="55" r="3" fill={PAPER} opacity="0.6" />
      <ellipse cx="161" cy="78" rx="10" ry="6.8" fill={ACCENT} stroke={INK} strokeWidth="1.2" />
      <ellipse cx="161" cy="78" rx="4" ry="2.5" fill={INK} />

      {/* adapter board */}
      <rect x="262" y="18" width="58" height="116" rx="4" fill={PAPER_2} stroke={INK} strokeWidth="1.4" />
      <g stroke={INK} strokeWidth="0.8" opacity="0.22">
        <line x1="266" y1="51" x2="318" y2="51" />
        <line x1="266" y1="77" x2="318" y2="77" />
        <line x1="266" y1="103" x2="318" y2="103" />
      </g>
      <PL id="lidar.5v" x={300} y={42} anchor="end" />
      <PL id="lidar.gnd" x={300} y={68} anchor="end" />
      <PL id="lidar.tx" x={300} y={94} anchor="end" />
      <PL id="lidar.rx" x={300} y={120} anchor="end" />

      <PinDots
        active={active}
        pins={[
          ['lidar.5v', 320, 38],
          ['lidar.gnd', 320, 64],
          ['lidar.tx', 320, 90],
          ['lidar.rx', 320, 116],
        ]}
      />
    </svg>
  )
}
