import { HARDWARE } from '../data'
import { Reveal, SectionLabel } from './Reveal'

function HwIcon({ index }: { index: string }) {
  const common = {
    width: 44,
    height: 44,
    viewBox: '0 0 44 44',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  }
  switch (index) {
    case '01':
      return (
        <svg {...common}>
          <circle cx="22" cy="22" r="13" />
          <circle cx="22" cy="22" r="6" />
          <path d="M22 5v8M22 31v8M5 22h8M31 22h8" />
          <path d="M22 22l11-8" />
        </svg>
      )
    case '02':
      return (
        <svg {...common}>
          <rect x="8" y="10" width="28" height="24" rx="1.5" />
          <rect x="16" y="17" width="12" height="10" rx="1" />
          <path d="M12 10V5M16 10V5M20 10V5M28 10V5M32 10V5M12 39v-5M28 39v-5M32 39v-5" />
          <circle cx="12" cy="14" r="1" fill="currentColor" stroke="none" />
        </svg>
      )
    case '03':
      return (
        <svg {...common}>
          <rect x="6" y="14" width="26" height="16" rx="2" />
          <path d="M11 14v16M27 14v16M32 22h7M36 22v-3M36 22v3" />
        </svg>
      )
    case '04':
      return (
        <svg {...common}>
          <rect x="9" y="11" width="26" height="22" rx="2" />
          <path d="M15 11V5M21 11V5M27 11V5M15 33v6M21 33v6M27 33v6" />
          <path d="M16 19h12M16 25h12" />
        </svg>
      )
    case '05':
      return (
        <svg {...common}>
          <rect x="10" y="15" width="20" height="22" rx="1.5" />
          <path d="M15 15V7M30 8h8M38 8l-4 7M24 15v-3" />
          <circle cx="22" cy="8" r="3" />
        </svg>
      )
    default:
      return (
        <svg {...common}>
          <path d="M5 28h34v6H5zM9 28v-7h18l5 7" />
          <circle cx="13" cy="27" r="7" />
          <circle cx="32" cy="27" r="7" />
          <path d="M13 27h.01M32 27h.01" strokeWidth="3" />
        </svg>
      )
  }
}

const SOFTWARE = [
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

export function Hardware() {
  return (
    <section id="hardware" className="section hardware">
      <div className="container">
        <SectionLabel index="03" label="Bill of materials" />
        <div className="section-head">
          <Reveal>
            <h2 className="section-title">
              Six parts. One
              <br />
              sense–plan–drive loop.
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="section-head-side">
            <p>
              Off-the-shelf hardware, all mounted on a four-wheel RC platform. The Radxa board talks UART to the LiDAR
              and PWM to steering and throttle.
            </p>
          </Reveal>
        </div>

        <div className="hardware-grid">
          {HARDWARE.map((item, i) => (
            <Reveal key={item.index} delay={(i % 3) * 0.07}>
              <article className="hw-card">
                <div className="hw-card-top">
                  <span className="hw-icon">
                    <HwIcon index={item.index} />
                  </span>
                  <span className="mono hw-index">{item.index}</span>
                </div>
                <span className="mono hw-kind">{item.kind}</span>
                <h3>{item.name}</h3>
                <p>{item.body}</p>
                <ul className="hw-specs mono">
                  {item.specs.map((spec) => (
                    <li key={spec}>{spec}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="software-bar">
          <span className="mono software-bar-label">Software stack</span>
          <div className="software-chips mono">
            {SOFTWARE.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
