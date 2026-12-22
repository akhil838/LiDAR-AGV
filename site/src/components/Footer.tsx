import { Reveal, SectionLabel } from './Reveal'

export function Footer() {
  return (
    <footer id="credits" className="footer">
      <div className="container">
        <SectionLabel index="05" label="Colophon" dark />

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
              Printed 1:10 rally chassis, RC wheel set, SLAMTEC RPLIDAR A1 and a Radxa Cubie A7A. CAD from Printables
              and the manufacturers' official models; assembled, wired and tested in Hyderabad.
            </p>
            <a href="#top" className="btn btn-chalk">
              Back to top <span aria-hidden="true">↑</span>
            </a>
          </Reveal>
        </div>

        <div className="footer-bottom mono">
          <span>AGV-01 — AUTONOMOUS GROUND VEHICLE USING LIDAR PERCEPTION</span>
          <span className="footer-bottom-right">
            <span>© 2026</span>
          </span>
        </div>
      </div>
    </footer>
  )
}
