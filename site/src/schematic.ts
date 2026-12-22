export type Side = 'left' | 'right' | 'top' | 'bottom'
export type Pt = { x: number; y: number }

export type PortDef = {
  id: string
  label: string
  side: Side
  color: string
}

export const C = {
  pwr: '#d8372a',
  gnd: '#17181b',
  sig: '#ff5a1f',
  uart: '#2f5bff',
  phaseA: '#d99a00',
  phaseB: '#2f5bff',
  phaseC: '#17181b',
}

export const PORTS: Record<string, PortDef[]> = {
  lidar: [
    { id: 'lidar.5v', label: '5V', side: 'right', color: C.pwr },
    { id: 'lidar.gnd', label: 'GND', side: 'right', color: C.gnd },
    { id: 'lidar.tx', label: 'TX', side: 'right', color: C.uart },
    { id: 'lidar.rx', label: 'RX', side: 'right', color: C.uart },
  ],
  radxa: [
    { id: 'radxa.5v', label: '5V', side: 'left', color: C.pwr },
    { id: 'radxa.gnd', label: 'GND', side: 'left', color: C.gnd },
    { id: 'radxa.rx', label: 'RX', side: 'left', color: C.uart },
    { id: 'radxa.tx', label: 'TX', side: 'left', color: C.uart },
    { id: 'radxa.gpio13', label: 'GPIO13', side: 'bottom', color: C.sig },
    { id: 'radxa.vsrv', label: '5V', side: 'bottom', color: C.pwr },
    { id: 'radxa.gsrv', label: 'GND', side: 'bottom', color: C.gnd },
    { id: 'radxa.vin', label: 'VIN', side: 'bottom', color: C.pwr },
    { id: 'radxa.gin', label: 'GND', side: 'bottom', color: C.gnd },
    { id: 'radxa.gpio12', label: 'GPIO12', side: 'bottom', color: C.sig },
  ],
  motor: [
    { id: 'motor.a', label: 'A', side: 'left', color: C.phaseA },
    { id: 'motor.b', label: 'B', side: 'left', color: C.phaseB },
    { id: 'motor.c', label: 'C', side: 'left', color: C.phaseC },
  ],
  esc: [
    { id: 'esc.bec', label: 'BEC 5V', side: 'top', color: C.pwr },
    { id: 'esc.gnd', label: 'GND', side: 'top', color: C.gnd },
    { id: 'esc.sig', label: 'SIG', side: 'top', color: C.sig },
    { id: 'esc.pos', label: '+', side: 'left', color: C.pwr },
    { id: 'esc.neg', label: '\u2212', side: 'left', color: C.gnd },
    { id: 'esc.a', label: 'A', side: 'right', color: C.phaseA },
    { id: 'esc.b', label: 'B', side: 'right', color: C.phaseB },
    { id: 'esc.c', label: 'C', side: 'right', color: C.phaseC },
  ],
  servo: [
    { id: 'servo.sig', label: 'SIG', side: 'top', color: C.sig },
    { id: 'servo.vcc', label: '5V', side: 'top', color: C.pwr },
    { id: 'servo.gnd', label: 'GND', side: 'top', color: C.gnd },
  ],
  lipo: [
    { id: 'lipo.pos', label: '+', side: 'right', color: C.pwr },
    { id: 'lipo.neg', label: '\u2212', side: 'right', color: C.gnd },
  ],
}

export function portsFor(id: string, compact: boolean): PortDef[] {
  const ports = PORTS[id] ?? []
  if (!compact) return ports
  if (id === 'esc') return ports.map((p) => (p.side === 'right' ? { ...p, side: 'bottom' as Side } : p))
  if (id === 'motor') return ports.map((p) => ({ ...p, side: 'top' as Side }))
  return ports
}

export type GroupId = 'power' | 'bec' | 'uart' | 'signal' | 'servo' | 'motor'

export type WireDef = {
  id: string
  from: string
  fromSide: Side
  to: string
  toSide: Side
  color: string
  width: number
  group: GroupId
}

const GROUPS: Record<GroupId, [number, number]> = {
  power: [0.02, 0.16],
  bec: [0.12, 0.27],
  uart: [0.23, 0.45],
  signal: [0.43, 0.56],
  servo: [0.53, 0.71],
  motor: [0.69, 0.93],
}

export const WIRES: WireDef[] = [
  // Battery -> ESC (main power)
  { id: 'pwr.pos', from: 'lipo.pos', fromSide: 'right', to: 'esc.pos', toSide: 'left', color: C.pwr, width: 3.2, group: 'power' },
  { id: 'pwr.neg', from: 'lipo.neg', fromSide: 'right', to: 'esc.neg', toSide: 'left', color: C.gnd, width: 3.2, group: 'power' },
  // ESC BEC -> Radxa 5V in
  { id: 'bec.5v', from: 'esc.bec', fromSide: 'top', to: 'radxa.vin', toSide: 'bottom', color: C.pwr, width: 2, group: 'bec' },
  { id: 'bec.gnd', from: 'esc.gnd', fromSide: 'top', to: 'radxa.gin', toSide: 'bottom', color: C.gnd, width: 2, group: 'bec' },
  // Radxa <-> LiDAR (UART + 5V)
  { id: 'uart.5v', from: 'radxa.5v', fromSide: 'left', to: 'lidar.5v', toSide: 'right', color: C.pwr, width: 1.8, group: 'uart' },
  { id: 'uart.gnd', from: 'radxa.gnd', fromSide: 'left', to: 'lidar.gnd', toSide: 'right', color: C.gnd, width: 1.8, group: 'uart' },
  { id: 'uart.tx', from: 'radxa.tx', fromSide: 'left', to: 'lidar.rx', toSide: 'right', color: C.uart, width: 1.8, group: 'uart' },
  { id: 'uart.rx', from: 'radxa.rx', fromSide: 'left', to: 'lidar.tx', toSide: 'right', color: C.uart, width: 1.8, group: 'uart' },
  // Radxa PWM -> ESC signal
  { id: 'sig.esc', from: 'radxa.gpio12', fromSide: 'bottom', to: 'esc.sig', toSide: 'top', color: C.sig, width: 1.8, group: 'signal' },
  // Radxa -> steering servo
  { id: 'srv.sig', from: 'radxa.gpio13', fromSide: 'bottom', to: 'servo.sig', toSide: 'top', color: C.sig, width: 1.8, group: 'servo' },
  { id: 'srv.5v', from: 'radxa.vsrv', fromSide: 'bottom', to: 'servo.vcc', toSide: 'top', color: C.pwr, width: 1.8, group: 'servo' },
  { id: 'srv.gnd', from: 'radxa.gsrv', fromSide: 'bottom', to: 'servo.gnd', toSide: 'top', color: C.gnd, width: 1.8, group: 'servo' },
  // ESC 3-phase -> motor
  { id: 'phase.a', from: 'esc.a', fromSide: 'right', to: 'motor.a', toSide: 'left', color: C.phaseA, width: 2.4, group: 'motor' },
  { id: 'phase.b', from: 'esc.b', fromSide: 'right', to: 'motor.b', toSide: 'left', color: C.phaseB, width: 2.4, group: 'motor' },
  { id: 'phase.c', from: 'esc.c', fromSide: 'right', to: 'motor.c', toSide: 'left', color: C.phaseC, width: 2.4, group: 'motor' },
]

export const WIRE_RANGES = new Map<string, [number, number]>()
{
  const byGroup = new Map<GroupId, WireDef[]>()
  for (const w of WIRES) {
    const arr = byGroup.get(w.group) ?? []
    arr.push(w)
    byGroup.set(w.group, arr)
  }
  byGroup.forEach((arr, g) => {
    const [s, e] = GROUPS[g]
    const n = arr.length
    const span = e - s
    arr.forEach((w, i) => {
      const lead = n > 1 ? (i / (n - 1)) * span * 0.22 : 0
      const tail = n > 1 ? ((n - 1 - i) / (n - 1)) * span * 0.22 : 0
      WIRE_RANGES.set(w.id, [s + lead, e - tail])
    })
  })
}

export const WIRE_LANES = new Map<string, number>()
{
  const byGroup = new Map<GroupId, WireDef[]>()
  for (const w of WIRES) {
    const arr = byGroup.get(w.group) ?? []
    arr.push(w)
    byGroup.set(w.group, arr)
  }
  byGroup.forEach((arr) => {
    const n = arr.length
    arr.forEach((w, i) => WIRE_LANES.set(w.id, n > 1 ? i / (n - 1) : 0.5))
  })
}

export function wireSides(w: WireDef, compact: boolean): [Side, Side] {
  if (compact && w.group === 'motor') return ['bottom', 'top']
  return [w.fromSide, w.toSide]
}

const NORMALS: Record<Side, [number, number]> = {
  left: [-1, 0],
  right: [1, 0],
  top: [0, -1],
  bottom: [0, 1],
}

export type Rect = { x: number; y: number; w: number; h: number }
export type CurveCtx = { compact: boolean; nodes: Record<string, Rect> }

function nestedBus(a: Pt, b: Pt, lane: number, nodes: Record<string, Rect>): string | null {
  const { radxa, servo, lidar, esc } = nodes
  if (!radxa || !servo || !lidar || !esc) return null
  const yServoTop = servo.y
  const yLidarBottom = lidar.y + lidar.h
  const rowGap = esc.y - a.y
  const corridor = yServoTop - yLidarBottom
  const colGap = radxa.x - (lidar.x + lidar.w)
  if (rowGap < 32 || corridor < 26 || colGap < 44) return null

  // Three nested lanes: power/signal leave the Radxa bottom edge, drop into the
  // open strip below it, rise through the gap beside the LiDAR, then run along
  // the strip above the servo before entering their top-edge pins.
  const yBot = a.y + rowGap * (0.26 + 0.42 * lane)
  const eGnd = Math.min(9, Math.max(5, corridor * 0.2))
  const gTop = Math.min(13, Math.max(8, (corridor - eGnd - 7) / 2))
  const yTop = yServoTop - eGnd - (1 - lane) * 2 * gTop
  if (yTop < yLidarBottom + 5 || yTop > b.y - 4) return null
  const xCol = lidar.x + lidar.w + colGap * (0.75 - 0.5 * lane)

  const raw: Pt[] = [a, { x: a.x, y: yBot }, { x: xCol, y: yBot }, { x: xCol, y: yTop }, { x: b.x, y: yTop }, b]
  const radii = raw.map(() => 0)
  for (let i = 1; i < raw.length - 1; i++) {
    const lp = Math.hypot(raw[i].x - raw[i - 1].x, raw[i].y - raw[i - 1].y)
    const ln = Math.hypot(raw[i + 1].x - raw[i].x, raw[i + 1].y - raw[i].y)
    radii[i] = Math.min(12, lp * 0.9, ln * 0.9)
  }
  for (let i = 1; i < raw.length - 2; i++) {
    const seg = Math.hypot(raw[i + 1].x - raw[i].x, raw[i + 1].y - raw[i].y)
    const sum = radii[i] + radii[i + 1]
    if (sum > seg && sum > 0) {
      const k = (seg * 0.98) / sum
      radii[i] *= k
      radii[i + 1] *= k
    }
  }
  let d = `M ${raw[0].x.toFixed(1)} ${raw[0].y.toFixed(1)}`
  for (let i = 1; i < raw.length - 1; i++) {
    const prev = raw[i - 1]
    const cur = raw[i]
    const next = raw[i + 1]
    const lp = Math.hypot(cur.x - prev.x, cur.y - prev.y)
    const ln = Math.hypot(next.x - cur.x, next.y - cur.y)
    const r = radii[i]
    const ex = cur.x + ((prev.x - cur.x) / lp) * r
    const ey = cur.y + ((prev.y - cur.y) / lp) * r
    const ox = cur.x + ((next.x - cur.x) / ln) * r
    const oy = cur.y + ((next.y - cur.y) / ln) * r
    d += ` L ${ex.toFixed(1)} ${ey.toFixed(1)} Q ${cur.x.toFixed(1)} ${cur.y.toFixed(1)} ${ox.toFixed(1)} ${oy.toFixed(1)}`
  }
  d += ` L ${raw[raw.length - 1].x.toFixed(1)} ${raw[raw.length - 1].y.toFixed(1)}`
  return d
}

export function curve(a: Pt, b: Pt, sa: Side, sb: Side, lane = 0.5, ctx?: CurveCtx): string {
  const dx = b.x - a.x
  const dy = b.y - a.y
  const ax = Math.abs(dx)
  const ay = Math.abs(dy)
  const hA = sa === 'left' || sa === 'right'
  const hB = sb === 'left' || sb === 'right'

  if (ctx && !ctx.compact && sa === 'bottom' && sb === 'top' && ax > 120 && dy < 24) {
    const routed = nestedBus(a, b, lane, ctx.nodes)
    if (routed) return routed
  }

  if (hA && hB && ax > 1 && ax < 60 && ay > ax * 1.5) {
    // compact grid: wires crossing a narrow column gap get separate lanes
    const dir = dx >= 0 ? 1 : -1
    const inset = Math.min(6, ax * 0.24)
    const cx = a.x + dir * (inset + (ax - 2 * inset) * lane)
    return `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} C ${cx.toFixed(1)} ${a.y.toFixed(1)}, ${cx.toFixed(1)} ${b.y.toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`
  }

  // Control length is bounded so the bend stays in the gap between cards
  // instead of looping under a neighbouring component.
  let kA: number
  let kB: number
  const crossBus =
    (sa === 'bottom' && sb === 'top' && dy > 8 && ax > ay * 1.8) ||
    (sa === 'top' && sb === 'bottom' && dy < -8 && ax > ay * 1.8)
  if (hA && hB) {
    kA = kB = Math.min(100, Math.max(7, ax * 0.42))
  } else if (crossBus) {
    // compact rows: bus across the row gap, fanned by lane into separate arcs
    kA = kB = Math.min(46, Math.max(10, ay * 1.1))
    const spread = Math.min(13, Math.max(0, (0.75 * ay - 0.281 * kA - 5) / 0.5625))
    const bow = (lane - 0.5) * 2 * spread
    const na0 = NORMALS[sa]
    const nb0 = NORMALS[sb]
    const c1x0 = a.x + na0[0] * kA
    const c1y0 = a.y + na0[1] * kA + bow
    const c2x0 = b.x + nb0[0] * kB
    const c2y0 = b.y + nb0[1] * kB + bow
    return `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} C ${c1x0.toFixed(1)} ${c1y0.toFixed(1)}, ${c2x0.toFixed(1)} ${c2y0.toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`
  } else if (!hA && !hB) {
    if (sa === 'bottom' && sb === 'top' && dy < 16) {
      // near-level bus: drop clear of the source card, then rise above the target top edge
      kA = 120
      kB = 110
    } else if (sa === 'top' && sb === 'bottom' && dy > -16) {
      kA = 110
      kB = 120
    } else {
      kA = kB = Math.min(80, Math.max(7, Math.max(ax, ay) * 0.42))
    }
  } else {
    kA = kB = Math.min(52, Math.max(7, Math.min(ax, ay) * 0.42 + 8))
  }
  const na = NORMALS[sa]
  const nb = NORMALS[sb]
  const c1x = a.x + na[0] * kA
  const c1y = a.y + na[1] * kA
  const c2x = b.x + nb[0] * kB
  const c2y = b.y + nb[1] * kB
  return `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`
}

export function localT(id: string, p: number): number {
  const [s, e] = WIRE_RANGES.get(id) ?? [0, 1]
  return Math.min(1, Math.max(0, (p - s) / (e - s)))
}

export const SOFTWARE = [
  'Ubuntu 22.04',
  'ROS 2 Humble',
  'Python 3.10 / C++',
  'NumPy',
  'OpenCV',
  'PyTorch',
  'SciPy',
  'Matplotlib',
  'RViz2',
]
