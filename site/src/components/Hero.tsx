import { motion } from 'motion/react'
import { EASE } from './Reveal'

const TICKER = [
  'RPLIDAR A1 · 360° / 12 M',
  'RADXA CUBIE A7A · 3 TOPS NPU',
  'OCCUPANCY GRID MAPPING',
  'A* · 8-CONNECTED · OPTIMAL',
  'PPO · 8,000 EPISODES',
  'ROS 2 HUMBLE',
  'ADAPTIVE SPEED CONTROL',
]

export function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div className="marquee-group" key={copy}>
            {TICKER.map((item) => (
              <span className="marquee-item mono" key={`${copy}-${item}`}>
                <span className="marquee-star">✦</span>
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

const meta = [
  { k: 'Platform', v: '4WD RC tub chassis · alloy deck plates' },
  { k: 'Perception', v: 'RPLIDAR A1 · 360° scan · 0.15 – 12 m' },
  { k: 'Compute', v: 'Radxa Cubie A7A · Ubuntu 22.04 · ROS 2 Humble' },
  { k: 'Autonomy level', v: 'SAE Level-2 · Supervised' },
]

const keywords = [
  'LiDAR Perception',
  'Occupancy Grid',
  'A* Path Planning',
  'PPO Policy',
  'Dynamic Replanning',
  'Obstacle Avoidance',
  'Motion Control',
]

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="container hero-inner">
        <div className="hero-top mono">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
            AUTONOMOUS AGV · BUILD LOG
          </motion.span>
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.15 }}>
            HYDERABAD, IN · 2026
          </motion.span>
        </div>

        <div className="hero-main">
          <div className="hero-copy">
            <motion.h1
              initial={{ opacity: 0, y: 34 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE }}
            >
              Autonomous
              <br />
              Ground Vehicle
              <span className="hero-dot">.</span>
            </motion.h1>

            <motion.p
              className="hero-sub"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.12, ease: EASE }}
            >
              A 4-wheel robot that sees with a <strong>360° LiDAR</strong>, thinks in occupancy grids and drives with{' '}
              <strong>A* + reinforcement learning</strong>. This is how it went together — piece by piece.
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.22, ease: EASE }}
            >
              <a href="#build" className="btn btn-solid">
                Watch it assemble <span aria-hidden="true">↓</span>
              </a>
              <a href="#results" className="btn btn-line">
                Read the results
              </a>
            </motion.div>

            <motion.div
              className="hero-byline"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.34 }}
            >
              <div>
                <span className="mono eyebrow">Platform</span>
                <p>4WD RC tub chassis · RPLIDAR A1 · Radxa Cubie A7A</p>
              </div>
              <div>
                <span className="mono eyebrow">Stack</span>
                <p>Ubuntu 22.04 · ROS 2 Humble · A* + PPO</p>
              </div>
            </motion.div>
          </div>

          <motion.div
            className="blueprint-wrap"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: EASE }}
          >
            <Blueprint />
          </motion.div>
        </div>

        <div className="hero-facts">
          {[
            ['360°', 'LiDAR field of view'],
            ['12 m', 'scan range · RPLIDAR A1'],
            ['3 TOPS', 'NPU · Radxa Cubie A7A'],
            ['98%', 'goal success rate'],
          ].map(([v, l]) => (
            <div className="hero-fact" key={l}>
              <span className="hero-fact-value">{v}</span>
              <span className="mono hero-fact-label">{l}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Blueprint() {
  return (
    <figure className="blueprint">
      <figcaption className="blueprint-head mono">
        <span>FIG. 01 — SIDE ELEVATION</span>
        <span>SCALE 1 : 1</span>
      </figcaption>

      <div className="blueprint-stage">
        <svg viewBox="0 0 760 440" role="img" aria-label="Wireframe side elevation of the AGV, no colours">
          <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
            {/* registration marks */}
            <g strokeWidth="1" opacity="0.5">
              <path d="M14 30V14h16M730 14h16v16M746 410v16h-16M30 426H14v-16" />
              <path d="M380 8v14M380 418v14M8 220h14M738 220h14" />
            </g>

            {/* ground */}
            <path d="M42 346h676" strokeWidth="1.2" />
            <path d="M42 354h676" strokeWidth="0.7" strokeDasharray="2 10" opacity="0.55" />

            {/* rear wing + strut */}
            <g className="bp-draw" style={{ animationDelay: '0.05s' }}>
              <rect x="78" y="168" width="16" height="78" strokeWidth="2" />
              <path d="M164 238L88 184" strokeWidth="1.6" />
            </g>

            {/* front wing + strut */}
            <g className="bp-draw" style={{ animationDelay: '0.15s' }}>
              <rect x="666" y="168" width="16" height="78" strokeWidth="2" />
              <path d="M604 236L672 184" strokeWidth="1.6" />
            </g>

            {/* wheels — rear */}
            <g className="bp-wheel bp-draw" style={{ animationDelay: '0.2s' }}>
              <circle cx="190" cy="278" r="68" strokeWidth="1.4" />
              <circle cx="190" cy="278" r="71" strokeWidth="5" strokeDasharray="5 9" opacity="0.8" />
              <circle cx="190" cy="278" r="31" strokeWidth="1.8" />
              <circle cx="190" cy="278" r="8" strokeWidth="1.6" />
              {[0, 1, 2, 3, 4].map((i) => {
                const a = (i / 5) * Math.PI * 2 + 0.3
                return (
                  <path
                    key={i}
                    d={`M${190 + Math.cos(a) * 9} ${278 + Math.sin(a) * 9}L${190 + Math.cos(a) * 30} ${278 + Math.sin(a) * 30}`}
                    strokeWidth="1.5"
                  />
                )
              })}
            </g>

            {/* wheels — front */}
            <g className="bp-wheel bp-draw" style={{ animationDelay: '0.28s' }}>
              <circle cx="566" cy="278" r="68" strokeWidth="1.4" />
              <circle cx="566" cy="278" r="71" strokeWidth="5" strokeDasharray="5 9" opacity="0.8" />
              <circle cx="566" cy="278" r="31" strokeWidth="1.8" />
              <circle cx="566" cy="278" r="8" strokeWidth="1.6" />
              {[0, 1, 2, 3, 4].map((i) => {
                const a = (i / 5) * Math.PI * 2 + 0.3
                return (
                  <path
                    key={i}
                    d={`M${566 + Math.cos(a) * 9} ${278 + Math.sin(a) * 9}L${566 + Math.cos(a) * 30} ${278 + Math.sin(a) * 30}`}
                    strokeWidth="1.5"
                  />
                )
              })}
            </g>

            {/* chassis tub */}
            <path
              className="bp-draw"
              style={{ animationDelay: '0.35s' }}
              d="M205 300L155 274L168 252H592L632 280L606 300Z"
              strokeWidth="2.2"
            />
            <path d="M232 300v-18M520 300v-18" strokeWidth="1.4" opacity="0.7" />

            {/* deck plates */}
            <g className="bp-draw" style={{ animationDelay: '0.42s' }}>
              <rect x="222" y="208" width="332" height="12" strokeWidth="2" />
              <path d="M262 220v32M398 220v32M534 220v32" strokeWidth="1.5" />
              <path d="M250 208v-6h276v6" strokeWidth="1.2" opacity="0.75" />
            </g>

            {/* suspension bump */}
            <g className="bp-draw" style={{ animationDelay: '0.48s' }}>
              <path d="M132 286L166 256M622 288L590 256" strokeWidth="1.6" />
              <circle cx="164" cy="254" r="5" strokeWidth="1.4" />
              <circle cx="592" cy="254" r="5" strokeWidth="1.4" />
            </g>

            {/* Radxa board */}
            <g className="bp-draw" style={{ animationDelay: '0.52s' }}>
              <rect x="242" y="188" width="94" height="20" strokeWidth="1.8" />
              <rect x="252" y="180" width="38" height="8" strokeWidth="1.6" />
              <rect x="300" y="182" width="24" height="6" strokeWidth="1.3" />
              {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <path key={i} d={`M${306 + i * 4} 188v-8`} strokeWidth="1.1" />
              ))}
            </g>

            {/* LiDAR */}
            <g className="bp-draw" style={{ animationDelay: '0.58s' }}>
              <rect x="362" y="186" width="76" height="22" strokeWidth="2" />
              <rect x="352" y="120" width="96" height="66" strokeWidth="2.2" />
              <rect x="354" y="108" width="92" height="12" strokeWidth="2" />
              <path d="M352 146h96M360 108v12M440 108v12" strokeWidth="1.2" opacity="0.7" />
              <path d="M360 186v-8M440 186v-8" strokeWidth="1.4" opacity="0.7" />
            </g>

            {/* LiDAR scan ring + sweep */}
            <g className="bp-scan" style={{ transformOrigin: '400px 146px' }}>
              <circle cx="400" cy="146" r="84" strokeWidth="1.3" strokeDasharray="4 8" opacity="0.65" />
              <circle cx="400" cy="146" r="118" strokeWidth="1" strokeDasharray="2 12" opacity="0.4" />
              <path d="M400 146L478 118" strokeWidth="1.2" />
              <circle cx="478" cy="118" r="3.5" fill="#FF5A1F" stroke="none" />
            </g>

            {/* motor + mount */}
            <g className="bp-draw" style={{ animationDelay: '0.64s' }}>
              <rect x="510" y="160" width="60" height="38" strokeWidth="2" />
              <path d="M516 160v38M564 160v38" strokeWidth="1.3" opacity="0.8" />
              <path d="M500 156v46M580 156v46" strokeWidth="1.8" />
              <path d="M570 179h32" strokeWidth="1.6" />
              <circle cx="606" cy="179" r="9" strokeWidth="1.6" />
            </g>

            {/* servo + steering */}
            <g className="bp-draw" style={{ animationDelay: '0.7s' }}>
              <rect x="606" y="196" width="34" height="26" strokeWidth="1.8" />
              <path d="M640 216l26 18M632 226l-18 20" strokeWidth="1.5" />
              <circle cx="606" cy="209" r="4" strokeWidth="1.4" />
            </g>

            {/* wiring */}
            <path
              className="bp-draw"
              style={{ animationDelay: '0.76s' }}
              d="M336 196C350 176 350 168 364 176M470 178C484 150 492 144 510 162M502 196C494 214 470 218 452 220M242 196C224 224 214 240 206 244"
              strokeWidth="1.3"
            />

            {/* callouts */}
            <g className="bp-labels" strokeWidth="1">
              <path d="M400 56v42" />
              <text x="400" y="44" textAnchor="middle">
                RPLIDAR A1 · 360° / 12 M
              </text>

              <path d="M116 148h94l34 34" />
              <text x="116" y="138">
                RADXA CUBIE A7A · 3 TOPS
              </text>

              <path d="M664 136h-54l-34 20" />
              <text x="664" y="126" textAnchor="end">
                1300KV BLDC MOTOR
              </text>

              <path d="M68 378h110l56-62" />
              <text x="68" y="396">
                4WD TUB CHASSIS · ALLOY DECK
              </text>

              <path d="M700 264h-64" />
              <text x="700" y="282" textAnchor="end">
                MG90S SERVO
              </text>
            </g>
          </g>
        </svg>
      </div>

      <div className="blueprint-foot mono">
        <span>
          <i className="legend-dot" /> WIREFRAME — NO COLOUR
        </span>
        <span>REV. 05.1.2</span>
      </div>
    </figure>
  )
}

export function Abstract() {
  return (
    <section className="section abstract" id="abstract">
      <div className="container">
        <div className="split">
          <div className="split-aside">
            <span className="mono section-kicker">00 / Abstract</span>
          </div>
          <div className="split-main">
            <motion.h2
              className="statement"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              A Level-2 autonomous ground vehicle that turns a 360° laser scan into a safe, collision-free path — in real
              time.
            </motion.h2>

            <div className="abstract-cols">
              <p>
                Conventional navigation leans on pre-built maps, markers or GPS, which fall apart indoors and in dynamic
                spaces. This project closes the loop from perception to motion: an <strong>RPLIDAR A1</strong> scans the
                room, an <strong>occupancy grid</strong> turns that scan into navigable space, <strong>A*</strong> finds
                the shortest safe route and a <strong>PPO reinforcement-learning policy</strong> handles local decisions.
              </p>
              <p>
                Everything runs on a <strong>Radxa Cubie A7A</strong> over <strong>ROS 2 Humble</strong>. A 1300KV
                brushless motor and MG90S steering servo execute smooth acceleration and deceleration profiles, while
                the controller sheds speed as obstacles get closer. The result: zero collisions indoors, near-optimal
                paths and a 98% goal success rate.
              </p>
            </div>

            <dl className="meta-list">
              {meta.map((m) => (
                <div key={m.k} className="meta-item">
                  <dt className="mono">{m.k}</dt>
                  <dd>{m.v}</dd>
                </div>
              ))}
            </dl>

            <div className="keyword-row">
              {keywords.map((k) => (
                <span className="chip" key={k}>
                  {k}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
