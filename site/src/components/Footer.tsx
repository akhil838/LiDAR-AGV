import { Reveal, SectionLabel } from './Reveal'

const NOTES = [
  { label: 'Platform', value: '4WD RC tub chassis, alloy deck plates, RPLIDAR A1 and Radxa Cubie A7A' },
  { label: 'Software', value: 'Ubuntu 22.04 · ROS 2 Humble · Python 3.10 · PyTorch PPO' },
  { label: 'Evaluation', value: 'Static indoor layouts and a ~50 sq ft semi-outdoor space' },
  { label: 'Documentation', value: 'Project report (revised) & technical paper v5.1.2' },
]

export function Footer() {
  return (
    <footer id="credits" className="footer">
      <div className="container">
        <SectionLabel index="05" label="Notes & sources" dark />

        <div className="footer-head">
          <Reveal>
            <h2 className="footer-title">
              Built, wired,
              <br />
              mapped<span className="accent">.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="footer-head-side">
            <p>
              An autonomous ground vehicle that reads the room with a 360° LiDAR, plans with A* and learns local
              decisions with PPO — assembled from off-the-shelf parts and documented here step by step.
            </p>
            <a href="#top" className="btn btn-chalk">
              Back to top <span aria-hidden="true">↑</span>
            </a>
          </Reveal>
        </div>

        <div className="footer-credits">
          {NOTES.map((note) => (
            <div key={note.label}>
              <span className="mono footer-credit-label">{note.label}</span>
              <p>{note.value}</p>
            </div>
          ))}
        </div>

        <div className="footer-bottom mono">
          <span>AGV / LIDAR — AUTONOMOUS GROUND VEHICLE USING LIDAR PERCEPTION</span>
          <span className="footer-bottom-right">
            <span>© 2026</span>
          </span>
        </div>
      </div>
    </footer>
  )
}
