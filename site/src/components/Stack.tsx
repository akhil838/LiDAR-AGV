import { PIPELINE } from '../data'
import { Reveal, SectionLabel } from './Reveal'
import { PipelineFigure } from './PipelineFigure'

export function Stack() {
  return (
    <section id="stack" className="section stack">
      <div className="container">
        <SectionLabel index="01" label="Software pipeline" />
        <div className="section-head">
          <Reveal>
            <h2 className="section-title">
              The stack<span className="accent">.</span>
              <br />
              From one laser pulse
              <br />
              to a planned path.
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="section-head-side">
            <p>
              Six modules run as a closed loop on Ubuntu 22.04 and ROS 2 Humble. Perception feeds mapping, mapping feeds
              planning, and the controller closes the loop back at the wheels.
            </p>
            <div className="stack-tags mono">
              <span>ROS 2 Humble</span>
              <span>Python 3.10</span>
              <span>PyTorch PPO</span>
              <span>OpenCV · NumPy · SciPy</span>
            </div>
          </Reveal>
        </div>

        <div className="pipeline-grid">
          {PIPELINE.map((item, i) => (
            <Reveal key={item.index} delay={(i % 3) * 0.08} className="pipeline-card-wrap">
              <article className="pipeline-card">
                <header className="pipeline-card-head mono">
                  <span>{item.index}</span>
                  <span>{item.tag}</span>
                </header>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <div className="formula mono">{item.formula}</div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <PipelineFigure />
        </Reveal>
      </div>
    </section>
  )
}
