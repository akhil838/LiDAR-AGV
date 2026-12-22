import { motion } from 'motion/react'
import { EASE } from './Reveal'
import { asset } from '../asset'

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
    <figure className="blueprint" aria-label="CAD-derived blueprint drawings of the AGV">
      <div className="blueprint-stage">
        <svg viewBox="0 0 760 540" role="img" aria-label="CAD-derived wireframe drawings of the AGV: isometric assembly and side elevation">
          <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
            {/* isometric assembly drawing, generated from the CAD model */}
            <image
              className="bp-draw"
              href={asset('/blueprint/iso.png')}
              x="90"
              y="0"
              width="650"
              height="461.6"
              preserveAspectRatio="xMidYMid meet"
              opacity="0.96"
            />

            {/* side elevation */}
            <image
              className="bp-draw"
              style={{ animationDelay: '0.22s' }}
              href={asset('/blueprint/side.png')}
              x="16"
              y="424"
              width="290"
              height="89.1"
              preserveAspectRatio="xMidYMid meet"
              opacity="0.94"
            />

            <g className="bp-mono" fill="currentColor" stroke="none">
              <text x="16" y="418" opacity="0.66">
                SIDE ELEVATION
              </text>
              <g opacity="0.8">
                <path d="M74.9 520v6M247.7 520v6M80 523h162" stroke="currentColor" strokeWidth="0.7" />
                <path d="M74.9 523l6-2.2v4.4zM247.7 523l-6-2.2v4.4z" fill="currentColor" />
                <text x="161.3" y="518" textAnchor="middle" fontSize="6.8">
                  259 MM WHEELBASE
                </text>
              </g>
            </g>

            {/* callouts anchored to the projected CAD positions */}
            <g className="bp-labels" strokeWidth="0.7">
              <g className="bp-label-lead" strokeDasharray="2 2.4" opacity="0.85">
                <path d="M120 33h40l237 130" />
                <path d="M700 32l-40 10-108 36" />
                <path d="M108 324l140 -12 209 -19.5" />
                <path d="M506 515l-30 -30 -45 -58" />
              </g>
              <g fill="currentColor" stroke="none">
                <circle cx="397" cy="162.9" r="1.8" />
                <circle cx="550.9" cy="78.3" r="1.8" />
                <circle cx="457.3" cy="292.5" r="1.8" />
                <circle cx="431.4" cy="426.7" r="1.8" />
              </g>
              <g className="bp-mono bp-label-text" fill="currentColor" stroke="none">
                <text x="16" y="36">
                  RPLIDAR A1 · 360° / 12 M
                </text>
                <text x="744" y="36" textAnchor="end">
                  1300KV BLDC
                </text>
                <text x="16" y="327">
                  RADXA CUBIE A7A · 3 TOPS
                </text>
                <text x="508" y="518">
                  Ø101.9 TYRE
                </text>
              </g>
            </g>
          </g>
        </svg>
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
              The room doesn't come with a map. The robot draws one while it moves.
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
