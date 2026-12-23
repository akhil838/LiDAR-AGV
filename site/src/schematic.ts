export type Side = 'left' | 'right' | 'top' | 'bottom'
export type Pt = { x: number; y: number }

export type PortDef = {
  id: string
  label: string
  side: Side
  color: string
  /** Anchor on the part drawing, as a fraction of the figure box. */
  at: Pt
  /** Where the label sits relative to the dot; defaults to `side`. */
  labelSide?: Side | 'none'
  /** Rotate the label to run vertically (dense pin headers). */
  vertical?: boolean
  /** Extra offset step for labels that would otherwise collide. */
  stagger?: number
  /** Pin dot scale; dense headers use smaller dots so none overlap. */
  scale?: number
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

/* Cubie A7A 40-pin header: pin 1 is the leftmost column (official pinout
   diagram) and pins 1/2 share a column, so pin n sits at column (n-1)/2. */
const rdx = (pin: number): Pt => ({
  x: 0.095 + Math.floor((pin - 1) / 2) * 0.02836,
  y: pin % 2 ? 0.062 : 0.084,
})

export const PORTS: Record<string, PortDef[]> = {
  // 4-pin adapter connector, datasheet order: VCC_5, TX, RX, GND.
  lidar: [
    { id: 'lidar.5v', label: '5V', side: 'left', labelSide: 'top', color: C.pwr, at: { x: 0.0315, y: 0.3052 }, vertical: true, stagger: 0, scale: 0.78 },
    { id: 'lidar.tx', label: 'TX', side: 'left', labelSide: 'top', color: C.uart, at: { x: 0.0600, y: 0.3052 }, vertical: true, stagger: 1, scale: 0.78 },
    { id: 'lidar.rx', label: 'RX', side: 'left', labelSide: 'top', color: C.uart, at: { x: 0.0890, y: 0.3052 }, vertical: true, stagger: 0, scale: 0.78 },
    { id: 'lidar.gnd', label: 'GND', side: 'left', labelSide: 'top', color: C.gnd, at: { x: 0.1180, y: 0.3052 }, vertical: true, stagger: 1, scale: 0.78 },
  ],
  // Physical pin numbers on the Cubie A7A 40-pin header (official pinout).
  radxa: [
    { id: 'radxa.5v', label: '2', side: 'top', labelSide: 'bottom', color: C.pwr, at: rdx(2), vertical: true, stagger: 0, scale: 0.58 },
    { id: 'radxa.vsrv', label: '4', side: 'top', labelSide: 'bottom', color: C.pwr, at: rdx(4), vertical: true, stagger: 0, scale: 0.58 },
    { id: 'radxa.gnd', label: '6', side: 'top', labelSide: 'bottom', color: C.gnd, at: rdx(6), vertical: true, stagger: 0, scale: 0.58 },
    { id: 'radxa.gsrv', label: '9', side: 'top', labelSide: 'bottom', color: C.gnd, at: rdx(9), vertical: true, stagger: 0, scale: 0.58 },
    { id: 'radxa.gpio13', label: '19', side: 'top', labelSide: 'bottom', color: C.sig, at: rdx(19), vertical: true, stagger: 0, scale: 0.58 },
    { id: 'radxa.rx', label: '27', side: 'top', labelSide: 'bottom', color: C.uart, at: rdx(27), vertical: true, stagger: 0, scale: 0.30 },
    { id: 'radxa.tx', label: '28', side: 'top', labelSide: 'bottom', color: C.uart, at: rdx(28), vertical: true, stagger: 1, scale: 0.30 },
    { id: 'radxa.gpio12', label: '32', side: 'top', labelSide: 'bottom', color: C.sig, at: rdx(32), vertical: true, stagger: 0, scale: 0.58 },
    { id: 'radxa.gin', label: '34', side: 'top', labelSide: 'bottom', color: C.gnd, at: rdx(34), vertical: true, stagger: 0, scale: 0.58 },
  ],
  // A2212 rotated so its leads exit at the bottom: black, yellow, red.
  // A/B/C map left-to-right to the ESC pads for a non-crossing 3-phase fan.
  motor: [
    { id: 'motor.a', label: '', side: 'bottom', color: C.phaseA, at: { x: 0.4462, y: 0.985 }, scale: 0.36 },
    { id: 'motor.b', label: '', side: 'bottom', color: C.phaseB, at: { x: 0.5012, y: 0.985 }, scale: 0.36 },
    { id: 'motor.c', label: '', side: 'bottom', color: C.phaseC, at: { x: 0.5563, y: 0.985 }, scale: 0.36 },
  ],
  esc: [
    { id: 'esc.a', label: '', side: 'top', color: C.phaseA, at: { x: 0.1940, y: 0.0200 }, scale: 0.36 },
    { id: 'esc.b', label: '', side: 'top', color: C.phaseB, at: { x: 0.4999, y: 0.0200 }, scale: 0.36 },
    { id: 'esc.c', label: '', side: 'top', color: C.phaseC, at: { x: 0.8058, y: 0.0200 }, scale: 0.36 },
    { id: 'esc.pos', label: '+', side: 'bottom', color: C.pwr, at: { x: 0.1730, y: 0.9850 }, scale: 0.6 },
    { id: 'esc.gnd', label: '', side: 'left', color: C.gnd, at: { x: 0.6328, y: 0.9720 }, scale: 0.27 },
    { id: 'esc.bec', label: '', side: 'left', color: C.pwr, at: { x: 0.6765, y: 0.9720 }, scale: 0.27 },
    { id: 'esc.sig', label: '', side: 'left', color: C.sig, at: { x: 0.7219, y: 0.9720 }, scale: 0.27 },
    { id: 'esc.neg', label: '\u2212', side: 'bottom', color: C.gnd, at: { x: 0.8285, y: 0.9850 }, scale: 0.6 },
  ],
  // 3-pin lead at the bottom, left to right: GND, 5V, SIG.
  servo: [
    { id: 'servo.gnd', label: '', side: 'bottom', color: C.gnd, at: { x: 0.4085, y: 0.9550 }, scale: 0.42 },
    { id: 'servo.vcc', label: '', side: 'bottom', color: C.pwr, at: { x: 0.4978, y: 0.9550 }, scale: 0.42 },
    { id: 'servo.sig', label: '', side: 'bottom', color: C.sig, at: { x: 0.5904, y: 0.9550 }, scale: 0.42 },
  ],
  // Rotated 90° CCW: pack lies flat, leads exit upward toward the ESC.
  lipo: [
    { id: 'lipo.pos', label: '+', side: 'top', labelSide: 'left', color: C.pwr, at: { x: 0.020, y: 0.626 } },
    { id: 'lipo.neg', label: '\u2212', side: 'top', labelSide: 'left', color: C.gnd, at: { x: 0.020, y: 0.804 } },
  ],
}

const PORT_BY_ID = new Map<string, PortDef>()
for (const list of Object.values(PORTS)) for (const p of list) PORT_BY_ID.set(p.id, p)

export function portSide(id: string): Side {
  return PORT_BY_ID.get(id)?.side ?? 'bottom'
}

export function portsFor(id: string, _compact: boolean): PortDef[] {
  return PORTS[id] ?? []
}

export type GroupId = 'power' | 'bec' | 'uart' | 'signal' | 'servo' | 'motor'

export type WireDef = {
  id: string
  from: string
  to: string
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
  { id: 'pwr.pos', from: 'lipo.pos', to: 'esc.pos', color: C.pwr, width: 3.2, group: 'power' },
  { id: 'pwr.neg', from: 'lipo.neg', to: 'esc.neg', color: C.gnd, width: 3.2, group: 'power' },
  // ESC BEC -> shared 5V rail on the Radxa header (pin 4 also feeds the servo)
  { id: 'bec.5v', from: 'radxa.vsrv', to: 'esc.bec', color: C.pwr, width: 1.4, group: 'bec' },
  { id: 'bec.gnd', from: 'radxa.gin', to: 'esc.gnd', color: C.gnd, width: 1.4, group: 'bec' },
  // Radxa <-> LiDAR (UART + 5V)
  { id: 'uart.5v', from: 'radxa.5v', to: 'lidar.5v', color: C.pwr, width: 1.8, group: 'uart' },
  { id: 'uart.gnd', from: 'radxa.gnd', to: 'lidar.gnd', color: C.gnd, width: 1.8, group: 'uart' },
  { id: 'uart.tx', from: 'radxa.tx', to: 'lidar.rx', color: C.uart, width: 1.8, group: 'uart' },
  { id: 'uart.rx', from: 'radxa.rx', to: 'lidar.tx', color: C.uart, width: 1.8, group: 'uart' },
  // Radxa PWM -> ESC signal
  { id: 'sig.esc', from: 'radxa.gpio12', to: 'esc.sig', color: C.sig, width: 1.4, group: 'signal' },
  // Radxa -> steering servo
  { id: 'srv.sig', from: 'radxa.gpio13', to: 'servo.sig', color: C.sig, width: 1.8, group: 'servo' },
  { id: 'srv.5v', from: 'radxa.vsrv', to: 'servo.vcc', color: C.pwr, width: 1.8, group: 'servo' },
  { id: 'srv.gnd', from: 'radxa.gsrv', to: 'servo.gnd', color: C.gnd, width: 1.8, group: 'servo' },
  // ESC 3-phase -> motor
  { id: 'phase.a', from: 'esc.a', to: 'motor.a', color: C.phaseA, width: 2.0, group: 'motor' },
  { id: 'phase.b', from: 'esc.b', to: 'motor.b', color: C.phaseB, width: 2.0, group: 'motor' },
  { id: 'phase.c', from: 'esc.c', to: 'motor.c', color: C.phaseC, width: 2.0, group: 'motor' },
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

export function wireSides(w: WireDef, _compact: boolean): [Side, Side] {
  return [portSide(w.from), portSide(w.to)]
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

const f1 = (n: number) => n.toFixed(1)

/** Rounded orthogonal trace through a list of waypoints. */
function roundedTrace(input: Pt[], baseR = 7): string {
  const pts = input.filter((p, i) => i === 0 || Math.hypot(p.x - input[i - 1].x, p.y - input[i - 1].y) > 0.5)
  if (pts.length < 2) return ''
  if (pts.length === 2) return `M ${f1(pts[0].x)} ${f1(pts[0].y)} L ${f1(pts[1].x)} ${f1(pts[1].y)}`
  const radii = pts.map((p, i) => {
    if (i === 0 || i === pts.length - 1) return 0
    const lp = Math.hypot(p.x - pts[i - 1].x, p.y - pts[i - 1].y)
    const ln = Math.hypot(pts[i + 1].x - p.x, pts[i + 1].y - p.y)
    return Math.min(baseR, lp * 0.45, ln * 0.45)
  })
  let d = `M ${f1(pts[0].x)} ${f1(pts[0].y)}`
  for (let i = 1; i < pts.length - 1; i++) {
    const prev = pts[i - 1]
    const cur = pts[i]
    const next = pts[i + 1]
    const lp = Math.hypot(cur.x - prev.x, cur.y - prev.y)
    const ln = Math.hypot(next.x - cur.x, next.y - cur.y)
    const r = radii[i]
    const ex = cur.x + ((prev.x - cur.x) / lp) * r
    const ey = cur.y + ((prev.y - cur.y) / lp) * r
    const ox = cur.x + ((next.x - cur.x) / ln) * r
    const oy = cur.y + ((next.y - cur.y) / ln) * r
    d += ` L ${f1(ex)} ${f1(ey)} Q ${f1(cur.x)} ${f1(cur.y)} ${f1(ox)} ${f1(oy)}`
  }
  const last = pts[pts.length - 1]
  d += ` L ${f1(last.x)} ${f1(last.y)}`
  return d
}

/** Compact top-channel lanes: k=9 is topmost, k=0 sits next to the Radxa. */
const COMPACT_LANE: Record<string, number> = {
  'srv.5v': 9,
  'srv.gnd': 8,
  'srv.sig': 7,
  'uart.5v': 6,
  'uart.gnd': 5,
  'uart.rx': 4,
  'uart.tx': 3,
  'bec.5v': 2,
  'sig.esc': 1,
  'bec.gnd': 0,
}

/**
 * Compact (two-column) schematic routing. Every wire is a Manhattan trace on
 * its own lane: radxa signals fan through a top channel, servo + ESC buses run
 * down dedicated gutters and return on fanned lanes, and battery leads wrap
 * left below the ESC on separate columns.
 */
function compactPath(w: WireDef, a: Pt, b: Pt, nodes: Record<string, Rect>): string {
  const { radxa, lidar, esc, lipo, motor, servo } = nodes
  if (!radxa || !lidar || !esc || !lipo || !motor || !servo) {
    return curve(a, b, 'top', 'bottom', 0.5)
  }

  // 10-lane top channel in the gutter above the Radxa.
  const bandBottom = radxa.y - 8
  const pitch = Math.max(4.4, (bandBottom - 8) / 9)
  const laneY = (k: number) => bandBottom - k * pitch
  const ch = laneY(COMPACT_LANE[w.id] ?? 0)

  // Gutter columns: ESC control between the columns, servo at the right edge.
  const midSig = radxa.x + radxa.w + 6
  const midBec = midSig + 5.5
  const midGnd = midBec + 5.5
  const srvSig = lidar.x + lidar.w + 4
  const srvVcc = srvSig + 5
  const srvGnd = srvVcc + 5

  // Return lanes under the servo (top to bottom: signal, 5V, ground).
  const srvBottom = servo.y + servo.h
  const srvSigY = srvBottom + 5.5
  const srvVccY = srvSigY + 5.5
  const srvGndY = srvVccY + 5.5

  // ESC bottom bus (top to bottom: battery -, signal, BEC, ground, battery +).
  const escBottom = esc.y + esc.h
  const busNeg = escBottom + 5.5
  const busSig = busNeg + 5.5
  const busBec = busSig + 5.5
  const busGnd = busBec + 5.5
  const busPos = busGnd + 5.5

  // Battery leads exit left of the pack on staggered columns.
  const lipoPosX = lipo.x - 8
  const lipoNegX = lipo.x - 14

  switch (w.id) {
    case 'uart.5v':
    case 'uart.gnd':
    case 'uart.rx':
    case 'uart.tx': {
      // Stacked header pins 27/28 get their own stub columns.
      if (w.id === 'uart.rx' || w.id === 'uart.tx') {
        const xc = w.id === 'uart.rx' ? a.x - 2.6 : a.x + 2.6
        return roundedTrace([a, { x: xc, y: a.y }, { x: xc, y: ch }, { x: b.x, y: ch }, b], 4)
      }
      return roundedTrace([a, { x: a.x, y: ch }, { x: b.x, y: ch }, b], 4)
    }

    case 'srv.5v':
    case 'srv.gnd':
    case 'srv.sig': {
      const col = w.id === 'srv.sig' ? srvSig : w.id === 'srv.5v' ? srvVcc : srvGnd
      const under = w.id === 'srv.sig' ? srvSigY : w.id === 'srv.5v' ? srvVccY : srvGndY
      return roundedTrace(
        [a, { x: a.x, y: ch }, { x: col, y: ch }, { x: col, y: under }, { x: b.x, y: under }, b],
        4,
      )
    }

    case 'bec.5v':
    case 'bec.gnd':
    case 'sig.esc': {
      // The three ESC control pads sit only ~1.3px apart on the drawing, so
      // fan them out below the ESC to three spaced columns before the bus.
      const offs = { 'bec.gnd': 8.8, 'bec.5v': 5.6, 'sig.esc': 2.4 }
      const jogs = { 'bec.gnd': escBottom + 2, 'bec.5v': escBottom + 4, 'sig.esc': escBottom + 6 }
      const col = b.x - offs[w.id as keyof typeof offs]
      const lane = w.id === 'bec.gnd' ? busGnd : w.id === 'bec.5v' ? busBec : busSig
      const corr = w.id === 'bec.gnd' ? midGnd : w.id === 'bec.5v' ? midBec : midSig
      return roundedTrace(
        [a, { x: a.x, y: ch }, { x: corr, y: ch }, { x: corr, y: lane }, { x: col, y: lane }, { x: col, y: jogs[w.id as keyof typeof jogs] }, { x: b.x, y: jogs[w.id as keyof typeof jogs] }, b],
        4,
      )
    }

    case 'pwr.pos':
      return roundedTrace(
        [a, { x: lipoPosX, y: a.y }, { x: lipoPosX, y: busPos }, { x: b.x, y: busPos }, b],
        4,
      )

    case 'pwr.neg':
      return roundedTrace(
        [a, { x: lipoNegX, y: a.y }, { x: lipoNegX, y: busNeg }, { x: b.x, y: busNeg }, b],
        4,
      )

    case 'phase.a':
    case 'phase.b':
    case 'phase.c': {
      const gapTop = b.y
      const gapBot = a.y
      const t = w.id === 'phase.a' ? 0.32 : w.id === 'phase.b' ? 0.5 : 0.68
      const y = gapTop + (gapBot - gapTop) * t
      return roundedTrace([a, { x: a.x, y }, { x: b.x, y }, b], 4)
    }

    default:
      return curve(a, b, 'top', 'bottom', 0.5)
  }
}

const DESK_LANE: Record<string, number> = {
  'uart.gnd': 0,
  'uart.tx': 1,
  'uart.rx': 3,
  'uart.5v': 5,
  'srv.sig': 4,
  'srv.5v': 7,
  'srv.gnd': 6,
  'bec.5v': 2,
  'bec.gnd': 1,
  'sig.esc': 7,
}

/**
 * Desktop routing: Manhattan traces with rounded corners. Radxa header wires
 * drop into a 10-track channel above the board, fan left to LiDAR / servo or
 * right around the ESC. ESC control and battery leads use ordered lanes below
 * the ESC so the return fan lands on each pad without crossing a neighbour.
 */
function desktopPath(w: WireDef, a: Pt, b: Pt, nodes: Record<string, Rect>): string {
  const { radxa, lidar, esc, lipo, motor, servo } = nodes
  if (!radxa || !lidar || !esc || !lipo || !motor || !servo) {
    return curve(a, b, 'top', 'bottom', 0.5)
  }

  const bottomLane = radxa.y - 7.5
  const topLimit = Math.max(lidar.y + lidar.h, servo.y + servo.h) + 6.5
  const pitch = Math.min(8.8, Math.max(4.6, (bottomLane - topLimit) / 7))
  const laneY = (k: number) => bottomLane - (7 - k) * pitch
  const ch = laneY(DESK_LANE[w.id] ?? 7)

  const escBottom = esc.y + esc.h
  const sub = {
    pos: escBottom + 7,
    gnd: escBottom + 16,
    bec: escBottom + 25,
    sig: escBottom + 34,
    neg: escBottom + 43,
  }
  const corrSig = esc.x - 46
  const corrBec = esc.x - 37
  const corrGnd = esc.x - 28
  const lipoPosX = lipo.x - 12
  const lipoNegX = lipo.x - 20

  switch (w.id) {
    /* Radxa -> LiDAR (UART + 5V) */
    case 'uart.5v':
    case 'uart.gnd':
    case 'uart.rx':
    case 'uart.tx': {
      // Stacked pins 27/28 leave on separate stub columns.
      if (w.id === 'uart.rx' || w.id === 'uart.tx') {
        const xc = w.id === 'uart.rx' ? a.x - 4.2 : a.x + 4.2
        return roundedTrace([a, { x: xc, y: a.y }, { x: xc, y: ch }, { x: b.x, y: ch }, b], 5)
      }
      return roundedTrace([a, { x: a.x, y: ch }, { x: b.x, y: ch }, b], 5)
    }

    /* Radxa -> steering servo */
    case 'srv.5v':
    case 'srv.gnd':
    case 'srv.sig':
      return roundedTrace([a, { x: a.x, y: ch }, { x: b.x, y: ch }, b], 5)

    /* ESC BEC / signal -> Radxa header */
    case 'bec.5v':
    case 'bec.gnd':
    case 'sig.esc': {
      // Spread the three tightly packed ESC control pads below the ESC to
      // 6px columns, then fan into the ordered under-ESC lanes and corridors.
      const escBottom = esc.y + esc.h
      const offs = { 'bec.gnd': 10.3, 'bec.5v': 6.5, 'sig.esc': 2.9 }
      const jogs = { 'bec.gnd': escBottom + 2.5, 'bec.5v': escBottom + 5.5, 'sig.esc': escBottom + 8 }
      const col = b.x - offs[w.id as keyof typeof offs]
      const lane = w.id === 'bec.gnd' ? sub.gnd : w.id === 'bec.5v' ? sub.bec : sub.sig
      const corr = w.id === 'bec.gnd' ? corrGnd : w.id === 'bec.5v' ? corrBec : corrSig
      const jog = jogs[w.id as keyof typeof jogs]
      return roundedTrace(
        [a, { x: a.x, y: ch }, { x: corr, y: ch }, { x: corr, y: lane }, { x: col, y: lane }, { x: col, y: jog }, { x: b.x, y: jog }, b],
        5,
      )
    }

    /* Battery -> ESC main power */
    case 'pwr.pos':
      return roundedTrace(
        [a, { x: lipoPosX, y: a.y }, { x: lipoPosX, y: sub.pos }, { x: b.x, y: sub.pos }, b],
        6,
      )
    case 'pwr.neg':
      return roundedTrace(
        [a, { x: lipoNegX, y: a.y }, { x: lipoNegX, y: sub.neg }, { x: b.x, y: sub.neg }, b],
        6,
      )

    /* ESC three-phase -> motor (non-crossing fan in the gap between them) */
    case 'phase.a':
    case 'phase.b':
    case 'phase.c': {
      if (w.id === 'phase.b') return roundedTrace([a, b], 5)
      const gapTop = b.y
      const gapBot = a.y
      const t = w.id === 'phase.a' ? 0.32 : 0.68
      const y = gapTop + (gapBot - gapTop) * t
      return roundedTrace([a, { x: a.x, y }, { x: b.x, y }, b], 4)
    }

    default:
      return curve(a, b, 'top', 'bottom', 0.5)
  }
}

export function wirePath(w: WireDef, a: Pt, b: Pt, _lane: number, ctx: CurveCtx): string {
  if (ctx.compact) return compactPath(w, a, b, ctx.nodes)
  return desktopPath(w, a, b, ctx.nodes)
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
