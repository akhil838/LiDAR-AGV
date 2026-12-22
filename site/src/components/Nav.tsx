import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'

// TODO: point this at the project repository once the link is available
const REPO_URL = '#'

const LINKS = [
  { href: '#build', label: 'Build log', primary: true },
  { href: '#stack', label: 'Stack' },
  { href: '#results', label: 'Results' },
  { href: '#hardware', label: 'Schematics' },
  { href: '#photos', label: 'Photos' },
  { href: '#credits', label: 'Notes' },
]

export function Nav() {
  const [dark, setDark] = useState(false)
  const [blueprint, setBlueprint] = useState(true)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 180, damping: 30, mass: 0.3 })

  useEffect(() => {
    const onScroll = () => {
      const coversNav = (id: string) => {
        const el = document.getElementById(id)
        if (!el) return false
        const rect = el.getBoundingClientRect()
        return rect.top <= 66 && rect.bottom > 90
      }
      setDark(coversNav('build') || coversNav('credits'))
      setBlueprint(coversNav('top'))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <header className={`nav${dark ? ' nav-dark' : blueprint ? ' nav-blue' : ''}`}>
      <div className="nav-inner">
        <a href="#top" className="nav-brand" aria-label="Back to top">
          <span className="nav-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <circle cx="12" cy="12" r="8" opacity="0.35" />
              <path d="M12 20a8 8 0 0 1-8-8" />
              <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
              <path d="M12 12 19.2 4.8" stroke="var(--accent)" />
              <circle cx="19.9" cy="4.1" r="1.5" fill="var(--accent)" stroke="none" />
            </svg>
          </span>
          <span className="nav-brand-text">
            AGV<span className="nav-slash">-</span>01
          </span>
        </a>

        <nav className="nav-links" aria-label="Sections">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className={link.primary ? 'nav-link is-primary' : 'nav-link'}>
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={REPO_URL}
          className="nav-gh"
          aria-label="View the project on GitHub"
          target="_blank"
          rel="noreferrer"
        >
          <svg viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
          </svg>
          <span className="nav-gh-text">GitHub</span>
          <span className="nav-gh-arrow" aria-hidden="true">
            ↗
          </span>
        </a>
      </div>
      <motion.div className="nav-progress" style={{ scaleX: progress }} aria-hidden="true" />
    </header>
  )
}
