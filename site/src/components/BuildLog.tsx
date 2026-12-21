import { useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { BUILD_STEPS, stepForProgress } from '../data'
import { createSceneStore } from '../three/CarModel'
import { smooth } from '../three/helpers'
import { BuildScene } from '../three/BuildScene'
import { EASE } from './Reveal'

export function BuildLog() {
  const sectionRef = useRef<HTMLElement>(null)
  const pctRef = useRef<HTMLSpanElement>(null)
  const store = useMemo(() => createSceneStore(), [])
  const [active, setActive] = useState(0)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    store.progress = v
    store.colorMix = smooth(0.8, 0.93, v)
    if (pctRef.current) {
      pctRef.current.textContent = String(Math.round(v * 100)).padStart(2, '0')
    }
    const idx = stepForProgress(v)
    setActive((prev) => (prev === idx ? prev : idx))
  })

  const step = BUILD_STEPS[active]

  return (
    <section id="build" ref={sectionRef} className="build" aria-label="Scroll-driven 3D assembly">
      <div className="build-sticky">
        <div className="build-canvas">
          <BuildScene store={store} />
        </div>

        <div className="build-ui">
          <div className="build-top mono">
            <span className="build-top-label">FIG. 02 — BUILD LOG</span>
            <div className="build-ticks" aria-hidden="true">
              {BUILD_STEPS.map((s, i) => (
                <div
                  key={s.id}
                  className={`build-tick${i === active ? ' is-active' : ''}${i < active ? ' is-done' : ''}`}
                >
                  <span className="build-tick-num">{s.index}</span>
                  <span className="build-tick-bar" />
                </div>
              ))}
            </div>
            <span className="build-pct">
              <span ref={pctRef}>00</span>%
            </span>
          </div>

          <div className="build-copy">
            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                key={step.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.34, ease: EASE }}
              >
                <div className="build-step-meta mono">
                  <span className="build-step-index">{step.index}</span>
                  <span className="build-step-total">/ 06</span>
                  <span className="build-step-kicker">{step.kicker}</span>
                </div>
                <h2>{step.title}</h2>
                <p>{step.body}</p>
                <ul className="chips chips-dark" aria-label="Specifications">
                  {step.specs.map((spec) => (
                    <li key={spec}>{spec}</li>
                  ))}
                </ul>
              </motion.article>
            </AnimatePresence>
          </div>

          <div className="build-foot mono">
            <span className="build-live">
              <span className="build-live-dot" aria-hidden="true" />
              {active >= 6 ? 'SYSTEM ONLINE' : 'ASSEMBLY IN PROGRESS'}
            </span>
            <span className="build-hint">
              {active >= 6 ? 'SCROLL ON FOR THE RESULTS' : 'KEEP SCROLLING TO ASSEMBLE'}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
