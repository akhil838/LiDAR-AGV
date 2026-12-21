import { useMemo } from 'react'
import { motion } from 'motion/react'

const W = 26
const H = 15
const CELL = 20
const PANEL_W = W * CELL
const PANEL_H = H * CELL
const START: [number, number] = [2, 12]
const GOAL: [number, number] = [23, 2]

// [x0, y0, width, height] in cells
const BLOCKS: [number, number, number, number][] = [
  [6, 4, 3, 5],
  [13, 9, 4, 4],
  [17, 2, 4, 3],
  [11, 3, 2, 2],
]

type Pt = { x: number; y: number }

function buildGrid() {
  const raw: number[][] = Array.from({ length: H }, () => Array<number>(W).fill(0))
  for (let x = 0; x < W; x++) {
    raw[0][x] = 1
    raw[H - 1][x] = 1
  }
  for (let y = 0; y < H; y++) {
    raw[y][0] = 1
    raw[y][W - 1] = 1
  }
  for (const [x0, y0, w, h] of BLOCKS) {
    for (let y = y0; y < y0 + h; y++) {
      for (let x = x0; x < x0 + w; x++) raw[y][x] = 1
    }
  }

  const inflated: number[][] = raw.map((row, y) =>
    row.map((v, x) => {
      if (v) return 1
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          if (raw[y + dy]?.[x + dx] === 1) return 1
        }
      }
      return 0
    }),
  )
  inflated[START[1]][START[0]] = 0
  inflated[GOAL[1]][GOAL[0]] = 0

  // 8-connected A* with Euclidean heuristic
  const key = (x: number, y: number) => y * W + x
  const gScore = new Map<number, number>()
  const fScore = new Map<number, number>()
  const cameFrom = new Map<number, number>()
  const open = new Set<number>([key(...START)])
  gScore.set(key(...START), 0)
  fScore.set(key(...START), Math.hypot(GOAL[0] - START[0], GOAL[1] - START[1]))

  const dirs: [number, number, number][] = [
    [1, 0, 1],
    [-1, 0, 1],
    [0, 1, 1],
    [0, -1, 1],
    [1, 1, Math.SQRT2],
    [1, -1, Math.SQRT2],
    [-1, 1, Math.SQRT2],
    [-1, -1, Math.SQRT2],
  ]

  let found = false
  while (open.size) {
    let current = -1
    let best = Infinity
    for (const k of open) {
      const f = fScore.get(k) ?? Infinity
      if (f < best) {
        best = f
        current = k
      }
    }
    if (current === -1) break
    const cx = current % W
    const cy = Math.floor(current / W)
    if (cx === GOAL[0] && cy === GOAL[1]) {
      found = true
      break
    }
    open.delete(current)
    for (const [dx, dy, cost] of dirs) {
      const nx = cx + dx
      const ny = cy + dy
      if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue
      if (inflated[ny][nx]) continue
      if (dx !== 0 && dy !== 0 && (inflated[cy][nx] || inflated[ny][cx])) continue
      const nk = key(nx, ny)
      const tentative = (gScore.get(current) ?? Infinity) + cost
      if (tentative < (gScore.get(nk) ?? Infinity)) {
        cameFrom.set(nk, current)
        gScore.set(nk, tentative)
        fScore.set(nk, tentative + Math.hypot(GOAL[0] - nx, GOAL[1] - ny))
        open.add(nk)
      }
    }
  }

  const path: [number, number][] = []
  if (found) {
    let cur: number | undefined = key(...GOAL)
    while (cur !== undefined) {
      path.push([cur % W, Math.floor(cur / W)])
      cur = cameFrom.get(cur)
    }
    path.reverse()
  }

  return { raw, inflated, path }
}

function edgePoints(raw: number[][]): Pt[] {
  const pts: Pt[] = []
  let seed = 7
  const rand = () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      if (!raw[y][x]) continue
      const sides: [number, number][] = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]
      for (const [dx, dy] of sides) {
        const nx = x + dx
        const ny = y + dy
        if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue
        if (raw[ny][nx]) continue
        if (rand() < 0.44) continue
        const bx = dx === 0 ? x + 0.5 : dx > 0 ? x + 1 : x
        const by = dy === 0 ? y + 0.5 : dy > 0 ? y + 1 : y
        pts.push({
          x: (bx + (rand() - 0.5) * 0.16) * CELL,
          y: (by + (rand() - 0.5) * 0.16) * CELL,
        })
      }
    }
  }
  return pts
}

function scanRays(raw: number[][], ox: number, oy: number) {
  const rays: { x1: number; y1: number; x2: number; y2: number }[] = []
  const originX = (ox + 0.5) * CELL
  const originY = (oy + 0.5) * CELL
  for (let i = 0; i < 44; i++) {
    const angle = (i / 44) * Math.PI * 2 + 0.06
    const dx = Math.cos(angle)
    const dy = Math.sin(angle)
    let dist = 0
    let hit = false
    while (dist < 36) {
      dist += 0.16
      const gx = ox + 0.5 + dx * dist
      const gy = oy + 0.5 + dy * dist
      const cx = Math.floor(gx)
      const cy = Math.floor(gy)
      if (cx < 0 || cy < 0 || cx >= W || cy >= H) break
      if (raw[cy][cx]) {
        hit = true
        break
      }
    }
    if (hit) {
      rays.push({
        x1: originX,
        y1: originY,
        x2: originX + dx * dist * CELL,
        y2: originY + dy * dist * CELL,
      })
    }
  }
  return rays
}

const FILLS = { free: '#F6F4ED', inflated: '#EBC5AE', obstacle: '#0F1012' }

function GridCells({ raw, inflated }: { raw: number[][]; inflated: number[][] }) {
  const cells = useMemo(() => {
    const out: { x: number; y: number; kind: 'free' | 'inflated' | 'obstacle' }[] = []
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const kind = raw[y][x] ? 'obstacle' : inflated[y][x] ? 'inflated' : 'free'
        out.push({ x, y, kind })
      }
    }
    return out
  }, [raw, inflated])

  return (
    <g>
      {cells.map((c) => (
        <rect key={`${c.x}-${c.y}`} x={c.x * CELL} y={c.y * CELL} width={CELL} height={CELL} fill={FILLS[c.kind]} />
      ))}
      {Array.from({ length: W + 1 }, (_, i) => (
        <line
          key={`v${i}`}
          x1={i * CELL}
          y1={0}
          x2={i * CELL}
          y2={PANEL_H}
          stroke="#0F1012"
          strokeOpacity={0.13}
          strokeWidth={0.7}
        />
      ))}
      {Array.from({ length: H + 1 }, (_, i) => (
        <line
          key={`h${i}`}
          x1={0}
          y1={i * CELL}
          x2={PANEL_W}
          y2={i * CELL}
          stroke="#0F1012"
          strokeOpacity={0.13}
          strokeWidth={0.7}
        />
      ))}
    </g>
  )
}

function Markers() {
  const sx = (START[0] + 0.5) * CELL
  const sy = (START[1] + 0.5) * CELL
  const gx = (GOAL[0] + 0.5) * CELL
  const gy = (GOAL[1] + 0.5) * CELL
  return (
    <g>
      <circle cx={sx} cy={sy} r={6.5} fill="#D8372A" stroke="#F6F4ED" strokeWidth={1.6} />
      <circle cx={gx} cy={gy} r={6.5} fill="#1E8E5A" stroke="#F6F4ED" strokeWidth={1.6} />
      <text x={sx} y={sy + 18} textAnchor="middle" fontSize={8} fill="#0F1012" fontWeight={600} letterSpacing={1}>
        START
      </text>
      <text x={gx} y={gy + 18} textAnchor="middle" fontSize={8} fill="#0F1012" fontWeight={600} letterSpacing={1}>
        GOAL
      </text>
    </g>
  )
}

export function PipelineFigure() {
  const { raw, inflated, path } = useMemo(buildGrid, [])
  const points = useMemo(() => edgePoints(raw), [raw])
  const rays = useMemo(() => scanRays(raw, START[0], START[1]), [raw])
  const pathD = useMemo(
    () =>
      path
        .map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${((x + 0.5) * CELL).toFixed(1)} ${((y + 0.5) * CELL).toFixed(1)}`)
        .join(' '),
    [path],
  )

  const ox = (START[0] + 0.5) * CELL
  const oy = (START[1] + 0.5) * CELL

  return (
    <figure className="pipeline-figure">
      <div className="pipeline-figure-head mono">
        <span>FIG. 03 — PERCEPTION → MAPPING → PLANNING</span>
        <span>{path.length} CELL PATH · 8-CONNECTED A*</span>
      </div>

      <div className="pipeline-panels">
        <div className="pipeline-panel">
          <svg className="figure-svg" viewBox={`0 0 ${PANEL_W} ${PANEL_H}`} role="img" aria-label="Raw LiDAR scan panel">
            <defs>
              <clipPath id="clip-scan">
                <rect x={0} y={0} width={PANEL_W} height={PANEL_H} rx={2} />
              </clipPath>
            </defs>
            <rect x={0} y={0} width={PANEL_W} height={PANEL_H} fill="#0C0D0F" rx={2} />
            <g clipPath="url(#clip-scan)">
              <g stroke="#F1EFE8" strokeOpacity={0.2} strokeWidth={0.5} fill="none">
                <circle cx={ox} cy={oy} r={70} strokeDasharray="2 5" />
                <circle cx={ox} cy={oy} r={130} strokeDasharray="2 5" />
                <circle cx={ox} cy={oy} r={190} strokeDasharray="2 5" />
                <circle cx={ox} cy={oy} r={250} strokeDasharray="2 5" />
              </g>
              {rays.map((r, i) => (
                <line key={i} x1={r.x1} y1={r.y1} x2={r.x2} y2={r.y2} stroke="#F1EFE8" strokeOpacity={0.14} strokeWidth={0.6} />
              ))}
              <g className="scan-sweep" style={{ transformOrigin: `${ox}px ${oy}px` }}>
                <path
                  d={`M${ox} ${oy} L${ox + 240} ${oy - 26} A248 248 0 0 0 ${ox + 232} ${oy - 88} Z`}
                  fill="#FF5A1F"
                  fillOpacity={0.14}
                />
                <line x1={ox} y1={oy} x2={ox + 248} y2={oy} stroke="#FF5A1F" strokeOpacity={0.6} strokeWidth={1} />
              </g>
              {points.map((p, i) => (
                <circle key={i} cx={p.x} cy={p.y} r={1.5} fill="#FF6A33" opacity={0.86} />
              ))}
              <circle cx={ox} cy={oy} r={5} fill="#FF5A1F" />
              <circle cx={ox} cy={oy} r={10} fill="none" stroke="#FF5A1F" strokeWidth={1} />
            </g>
          </svg>
          <div className="pipeline-panel-caption">
            <span className="mono pipeline-panel-id">A · Raw LiDAR scan</span>
            <span className="pipeline-panel-sub">Polar hits projected onto the room</span>
          </div>
        </div>

        <div className="pipeline-panel">
          <svg className="figure-svg" viewBox={`0 0 ${PANEL_W} ${PANEL_H}`} role="img" aria-label="Occupancy grid with inflation panel">
            <defs>
              <clipPath id="clip-grid">
                <rect x={0} y={0} width={PANEL_W} height={PANEL_H} rx={2} />
              </clipPath>
            </defs>
            <g clipPath="url(#clip-grid)">
              <GridCells raw={raw} inflated={inflated} />
              <Markers />
            </g>
            <rect x={0} y={0} width={PANEL_W} height={PANEL_H} fill="none" stroke="#0F1012" strokeWidth={1.6} rx={2} />
          </svg>
          <div className="pipeline-panel-caption">
            <span className="mono pipeline-panel-id">B · Occupancy grid</span>
            <span className="pipeline-panel-sub">Binary cells + 1-cell safety inflation</span>
          </div>
        </div>

        <div className="pipeline-panel">
          <svg className="figure-svg" viewBox={`0 0 ${PANEL_W} ${PANEL_H}`} role="img" aria-label="A-star planned path panel">
            <defs>
              <clipPath id="clip-path">
                <rect x={0} y={0} width={PANEL_W} height={PANEL_H} rx={2} />
              </clipPath>
            </defs>
            <g clipPath="url(#clip-path)">
              <GridCells raw={raw} inflated={inflated} />
              <Markers />
              <motion.path
                d={pathD}
                fill="none"
                stroke="#2F5BFF"
                strokeWidth={2.8}
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 1.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              />
              {path.map(([x, y], i) =>
                i % 6 === 0 ? (
                  <circle
                    key={i}
                    cx={(x + 0.5) * CELL}
                    cy={(y + 0.5) * CELL}
                    r={2.6}
                    fill="#F6F4ED"
                    stroke="#2F5BFF"
                    strokeWidth={1.4}
                  />
                ) : null,
              )}
            </g>
            <rect x={0} y={0} width={PANEL_W} height={PANEL_H} fill="none" stroke="#0F1012" strokeWidth={1.6} rx={2} />
          </svg>
          <div className="pipeline-panel-caption">
            <span className="mono pipeline-panel-id">C · A* planned path</span>
            <span className="pipeline-panel-sub">Collision-free route, cost 1 &amp; √2</span>
          </div>
        </div>
      </div>

      <figcaption className="pipeline-legend mono">
        <span>
          <i style={{ background: '#F6F4ED', border: '1px solid #0F1012' }} /> Free
        </span>
        <span>
          <i style={{ background: '#EBC5AE' }} /> Inflated
        </span>
        <span>
          <i style={{ background: '#0F1012' }} /> Obstacle
        </span>
        <span>
          <i style={{ background: '#2F5BFF' }} /> A* path
        </span>
        <span>
          <i style={{ background: '#D8372A' }} /> Start
        </span>
        <span>
          <i style={{ background: '#1E8E5A' }} /> Goal
        </span>
      </figcaption>
    </figure>
  )
}
