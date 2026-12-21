import { PHOTOS } from '../data'
import { Reveal, SectionLabel } from './Reveal'

const BENCH_NOTES = [
  ['Chassis', '4WD off-road tub with independent suspension and alloy deck plates'],
  ['Layout', 'RPLIDAR A1 centre-deck · Radxa board behind it · ESC and loom alongside'],
  ['Trials', 'Static indoor layouts and a ~50 sq ft semi-outdoor space'],
]

export function Gallery() {
  return (
    <section id="photos" className="section gallery">
      <div className="container">
        <SectionLabel index="04" label="Prototype gallery" />
        <div className="section-head">
          <Reveal>
            <h2 className="section-title">
              Built on the floor<span className="accent">,</span>
              <br />
              tested in the room.
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="section-head-side">
            <p>
              The real car: a 4WD RC tub, alloy deck plates, centre-mounted RPLIDAR A1, red Radxa board and an orange
              1300KV brushless motor. Hover any frame to bring the colour back.
            </p>
          </Reveal>
        </div>

        <div className="photo-grid">
          {PHOTOS.map((photo, i) => (
            <Reveal
              key={photo.src}
              delay={(i % 3) * 0.06}
              className={photo.span === 'wide' ? 'photo-tile is-wide' : 'photo-tile is-portrait'}
            >
              <figure className="photo-figure">
                <div className="photo-frame">
                  <img src={photo.src} alt={photo.title} loading="lazy" decoding="async" />
                  <span className="photo-index mono">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <figcaption>
                  <span className="photo-title">{photo.title}</span>
                  <span className="mono photo-meta">{photo.meta}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}

          <Reveal delay={0.08} className="photo-tile is-notes">
            <aside className="bench-card" aria-label="Bench notes">
              <header className="bench-head mono">
                <span>Bench notes</span>
                <span>REV. 05.1.2</span>
              </header>
              <p className="bench-statement">
                Off-the-shelf parts, bolted onto a stock 4WD tub. No machined frame, no custom gearbox — just careful
                placement of sense, compute and drive.
              </p>
              <dl className="bench-list">
                {BENCH_NOTES.map(([k, v]) => (
                  <div key={k}>
                    <dt className="mono">{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="bench-foot mono">
                <span>4 wheels</span>
                <span>·</span>
                <span>1 LiDAR</span>
                <span>·</span>
                <span>3 TOPS</span>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
