import { METRICS, RESULTS_ROWS } from '../data'
import { Reveal, SectionLabel } from './Reveal'

export function Results() {
  return (
    <section id="results" className="section results">
      <div className="container">
        <SectionLabel index="02" label="Results & discussion" />

        <div className="section-head">
          <Reveal>
            <h2 className="section-title">
              It found the path<span className="accent">.</span>
              <br />
              Almost every time.
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="section-head-side">
            <p>
              Evaluated across static indoor layouts and a ~50 sq ft semi-outdoor space, the pipeline kept zero or
              near-zero collisions while staying close to the mathematically shortest route.
            </p>
          </Reveal>
        </div>

        <div className="metrics-grid">
          {METRICS.map((m, i) => (
            <Reveal key={m.label} delay={i * 0.07}>
              <article className="metric-card">
                <span className="metric-value">{m.value}</span>
                <span className="metric-label">{m.label}</span>
                <span className="metric-note mono">{m.note}</span>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="table-wrap">
          <div className="table-head mono">
            <span>Performance table</span>
            <span>Measured against report metrics</span>
          </div>
          <div className="table-scroll">
            <table className="results-table">
              <thead>
                <tr>
                  <th scope="col">Metric</th>
                  <th scope="col">
                    Indoor <span className="th-tag mono">static</span>
                  </th>
                  <th scope="col">
                    Semi-outdoor <span className="th-tag mono">~50 sq ft</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {RESULTS_ROWS.map((row) => (
                  <tr key={row.metric}>
                    <th scope="row">{row.metric}</th>
                    <td>{row.indoor}</td>
                    <td>{row.outdoor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <div className="discussion-grid">
          <Reveal>
            <article className="note-card">
              <span className="mono note-kicker">Why it holds up</span>
              <h3>Optimal by construction, safe by margin.</h3>
              <ul className="tick-list">
                <li>Euclidean heuristic keeps 8-connected A* admissible, so paths stay optimal within 1.00–1.08.</li>
                <li>Obstacle inflation via morphological dilation protects the AGV footprint with ≥ 2 cells of clearance.</li>
                <li>Speed drops 5 km/h for every grid cell closer to an obstacle — smooth braking instead of sudden stops.</li>
                <li>The PPO policy re-plans locally when dynamic obstacles or layout changes appear.</li>
              </ul>
            </article>
          </Reveal>
          <Reveal delay={0.1}>
            <article className="note-card note-card-dark">
              <span className="mono note-kicker">Scope &amp; next steps</span>
              <h3>A Level-2 co-pilot, not a robotaxi yet.</h3>
              <ul className="tick-list">
                <li>Designed for controlled indoor and semi-outdoor spaces; a supervisor stays in the loop.</li>
                <li>LiDAR accuracy depends on range, reflective surfaces and ambient noise.</li>
                <li>No semantic scene understanding or behavioural prediction yet.</li>
                <li>Future work: sensor fusion (LiDAR + vision), richer RL training and broader outdoor trials.</li>
              </ul>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
