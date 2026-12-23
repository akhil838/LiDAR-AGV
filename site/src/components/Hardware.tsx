import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react'
import type { MotionValue } from 'motion/react'
import { HARDWARE } from '../data'
import { C, SOFTWARE, WIRE_LANES, WIRE_RANGES, WIRES, localT, portsFor, wirePath } from '../schematic'
import type { CurveCtx, Pt, Rect, WireDef } from '../schematic'
import { Reveal, SectionLabel } from './Reveal'

const LEGEND = [
  { label: '5V / +', colors: [C.pwr] },
  { label: 'GND / \u2212', colors: [C.gnd] },
  { label: 'UART', colors: [C.uart] },
  { label: 'PWM / SIG', colors: [C.sig] },
  { label: 'MOTOR 3\u03c6', colors: [C.phaseA, C.phaseB, C.phaseC] },
]

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

function useCompact() {
  const [compact, setCompact] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 980px)').matches : false,
  )
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 980px)')
    const onChange = () => setCompact(mq.matches)
    onChange()
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return compact
}

type WireProps = {
  d: string
  color: string
  width: number
  start: number
  end: number
  progress: MotionValue<number>
}

function useWireMotion(progress: MotionValue<number>, start: number, end: number) {
  const eased = useTransform(progress, (v) => easeInOutCubic(Math.min(1, Math.max(0, (v - start) / (end - start)))))
  const offset = useTransform(eased, (v) => 1 - v)
  const opacity = useTransform(eased, (v) => (v > 0.001 ? 1 : 0))
  return { offset, opacity }
}

type WirePartProps = (
  | (Omit<WireProps, 'color' | 'width'> & { kind: 'halo'; width: number })
  | (WireProps & { kind: 'core' })
) & { pad: number }

function WirePart(props: WirePartProps) {
  const { d, kind, start, end, progress, pad } = props
  const { offset, opacity } = useWireMotion(progress, start, end)
  const width = props.width
  const stroke = kind === 'halo' ? 'var(--paper)' : props.color
  return (
    <motion.path
      d={d}
      fill="none"
      stroke={stroke}
      strokeWidth={kind === 'halo' ? width + pad * 2 : width}
      strokeLinecap="round"
      strokeLinejoin="round"
      pathLength={1}
      strokeDasharray="1 1"
      style={{ strokeDashoffset: offset, opacity }}
    />
  )
}

export function Hardware() {
  const trackRef = useRef<HTMLDivElement>(null)
  const boardRef = useRef<HTMLDivElement>(null)
  const compact = useCompact()
  const [paths, setPaths] = useState<Record<string, string>>({})
  const [p, setP] = useState(0)

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  })

  useMotionValueEvent(scrollYProgress, 'change', (v) => setP(v))

  const measure = useCallback(() => {
    const board = boardRef.current
    if (!board) return
    const br = board.getBoundingClientRect()
    const pts: Record<string, Pt> = {}
    board.querySelectorAll<HTMLElement>('[data-port]').forEach((el) => {
      const r = el.getBoundingClientRect()
      const id = el.dataset.port
      if (id) pts[id] = { x: r.left - br.left + r.width / 2, y: r.top - br.top + r.height / 2 }
    })
    const nodes: Record<string, Rect> = {}
    board.querySelectorAll<HTMLElement>('.snode').forEach((el) => {
      const m = el.className.match(/snode-(\w+)/)
      if (!m) return
      const r = el.getBoundingClientRect()
      nodes[m[1]] = { x: r.left - br.left, y: r.top - br.top, w: r.width, h: r.height }
    })
    const ctx: CurveCtx = { compact, nodes }
    const next: Record<string, string> = {}
    for (const w of WIRES) {
      const a = pts[w.from]
      const b = pts[w.to]
      if (!a || !b) return
      next[w.id] = wirePath(w, a, b, WIRE_LANES.get(w.id) ?? 0.5, ctx)
    }
    setPaths((prev) => {
      let same = true
      for (const w of WIRES) {
        if (prev[w.id] !== next[w.id]) {
          same = false
          break
        }
      }
      return same ? prev : next
    })
  }, [compact])

  useLayoutEffect(() => {
    const board = boardRef.current
    if (!board) return
    let raf = 0
    let dead = false
    const run = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(measure)
    }
    measure()
    const ro = new ResizeObserver(run)
    ro.observe(board)
    board.querySelectorAll('.snode').forEach((n) => ro.observe(n))
    window.addEventListener('resize', run)
    const fonts = document.fonts
    if (fonts?.ready) fonts.ready.then(() => { if (!dead) run() }).catch(() => {})
    return () => {
      dead = true
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('resize', run)
    }
  }, [measure])

  const wireWidth = (w: WireDef) => (compact ? w.width * 0.58 : w.width)
  const wirePad = compact ? 2.4 : 2.5
  const activePorts = new Set<string>()
  for (const w of WIRES) {
    if (localT(w.id, p) >= 0.9) {
      activePorts.add(w.from)
      activePorts.add(w.to)
    }
  }

  return (
    <section id="hardware" className="hardware schematic-section" aria-labelledby="schematic-title">
      <div className="schematic-track" ref={trackRef}>
        <div className="schematic-sticky">
          <div className="container schematic-shell">
            <div className="schematic-head">
              <SectionLabel index="03" label="Schematics" />
              <div className="schematic-head-row">
                <h2 id="schematic-title" className="schematic-title">
                  Six modules. One harness.
                </h2>
                <p>
                  Real parts, true pinouts. Scroll to route power, perception and drive across the Radxa board — from
                  LiPo pack to LiDAR, ESC, servo and brushless motor.
                </p>
              </div>
            </div>

            <div className="schematic-stage">
              <div className="schematic-bar mono">
                <span className="schematic-bar-title">FIG. 03 — WIRING HARNESS</span>
              </div>
              <div className="schematic-progress" aria-hidden="true">
                <motion.i style={{ scaleX: scrollYProgress }} />
              </div>

              <div className="schematic-board" ref={boardRef}>
                <svg className="wire-layer" aria-hidden="true">
                  {/* Halos for every trace render first so a later halo never cuts an earlier colour. */}
                  <g className="wire-halos">
                    {WIRES.map((w: WireDef) => {
                      const d = paths[w.id]
                      if (!d) return null
                      const range = WIRE_RANGES.get(w.id) ?? [0, 1]
                      return (
                        <WirePart
                          key={w.id}
                          kind="halo"
                          d={d}
                          width={wireWidth(w)}
                          pad={wirePad}
                          start={range[0]}
                          end={range[1]}
                          progress={scrollYProgress}
                        />
                      )
                    })}
                  </g>
                  <g className="wire-cores">
                    {WIRES.map((w: WireDef) => {
                      const d = paths[w.id]
                      if (!d) return null
                      const range = WIRE_RANGES.get(w.id) ?? [0, 1]
                      return (
                        <WirePart
                          key={w.id}
                          kind="core"
                          d={d}
                          color={w.color}
                          width={wireWidth(w)}
                          pad={wirePad}
                          start={range[0]}
                          end={range[1]}
                          progress={scrollYProgress}
                        />
                      )
                    })}
                  </g>
                </svg>

                {HARDWARE.map((part) => {
                  const ports = portsFor(part.id, compact)
                  return (
                    <article key={part.id} className={`snode snode-${part.id}`}>
                      <div className="snode-figure">
                        <img src={part.img} alt={part.alt} draggable={false} onLoad={measure} />
                        {ports.map((port) => (
                          <span
                            key={port.id}
                            className={`sport sport-lbl-${port.labelSide ?? port.side}${
                              port.vertical ? ' is-vert' : ''
                            }${port.scale ? ' is-dense' : ''}${activePorts.has(port.id) ? ' is-on' : ''}`}
                            style={
                              {
                                left: `${port.at.x * 100}%`,
                                top: `${port.at.y * 100}%`,
                                '--stagger': port.stagger ?? 0,
                                '--pin-scale': compact && port.scale ? port.scale * 0.65 : (port.scale ?? 1),
                              } as CSSProperties
                            }
                          >
                            <i
                              className="sport-dot"
                              data-port={port.id}
                              style={{ '--pin': port.color } as CSSProperties}
                            />
                            {port.label ? <span className="sport-label mono">{port.label}</span> : null}
                          </span>
                        ))}
                      </div>
                      <div className="snode-head">
                        <span className="snode-index mono">{part.index}</span>
                        <h3 className="snode-name">{part.name}</h3>
                      </div>
                      <div className="snode-foot mono">{part.tag}</div>
                    </article>
                  )
                })}

                <span className="schematic-sheet mono" aria-hidden="true">
                  SHEET 1 / 1 · POWER → PERCEPTION → DRIVE
                </span>

                <div className="schematic-key mono">
                  {HARDWARE.map((part) => (
                    <span key={part.id} className="schematic-key-item">
                      <i>{part.index}</i>
                      {part.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="schematic-legend mono">
              <span className="schematic-legend-title">Trace key</span>
              {LEGEND.map((item) => (
                <span className="schematic-legend-item" key={item.label}>
                  <span className="schematic-swatches">
                    {item.colors.map((color) => (
                      <i key={color} style={{ background: color }} />
                    ))}
                  </span>
                  {item.label}
                </span>
              ))}
              <span className="schematic-legend-count">6 modules · 15 lines</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container schematic-outro">
        <Reveal>
          <div className="software-bar">
            <span className="mono software-bar-label">Software stack</span>
            <div className="software-chips mono">
              {SOFTWARE.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
