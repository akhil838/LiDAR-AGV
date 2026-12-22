import type { CSSProperties } from 'react'
import { PORTS } from '../schematic'
import type { PortDef } from '../schematic'

/* Flat engineering-drawing palette. No gradients anywhere. */
export const INK = '#0e0f11'
export const INK_SOFT = '#2b2923'
export const MUTE = '#6d685d'
export const PAPER = '#f1efe8'
export const PAPER_2 = '#e8e4d8'
export const STEEL = '#c9c4b8'
export const STEEL_DARK = '#a8a294'
export const DARK = '#1b1c1e'
export const ACCENT = '#ff5a1f'
export const GOLD = '#d99a00'
export const GOLD_DARK = '#8a5e00'
export const RED = '#d8372a'
export const BLUE = '#2f5bff'
export const GREEN = '#2f6b50'
export const TRACE = '#4c8a6c'
export const SERVO = '#2f5ea8'
export const SERVO_TOP = '#3b6fc0'

export const PORT = new Map<string, PortDef>()
for (const list of Object.values(PORTS)) for (const p of list) PORT.set(p.id, p)

export type ArtProps = { active: Set<string> }

export function Pin({ id, x, y, active }: { id: string; x: number; y: number; active: Set<string> }) {
  const p = PORT.get(id)
  if (!p) return null
  return (
    <circle
      data-port={id}
      className={`sport-dot${active.has(id) ? ' is-on' : ''}`}
      cx={x}
      cy={y}
      r={6.2}
      style={{ '--pin': p.color } as CSSProperties}
    />
  )
}

export function PL({
  id,
  x,
  y,
  anchor = 'start',
  light = false,
  size = 11,
}: {
  id: string
  x: number
  y: number
  anchor?: 'start' | 'middle' | 'end'
  light?: boolean
  size?: number
}) {
  const p = PORT.get(id)
  if (!p) return null
  return (
    <text
      className={`pin-label${light ? ' is-light' : ''}`}
      x={x}
      y={y}
      textAnchor={anchor}
      fontSize={size}
    >
      {p.label}
    </text>
  )
}

export function PinDots({ active, pins }: { active: Set<string>; pins: Array<[string, number, number]> }) {
  return (
    <g>
      {pins.map(([id, x, y]) => (
        <Pin key={id} id={id} x={x} y={y} active={active} />
      ))}
    </g>
  )
}
