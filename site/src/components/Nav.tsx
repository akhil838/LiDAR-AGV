import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'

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
    <header className={`nav${dark ? ' nav-dark' : ''}`}>
      <div className="nav-inner">
        <a href="#top" className="nav-brand" aria-label="Back to top">
          <span className="nav-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="nav-brand-text">
            AGV<span className="nav-slash">/</span>LIDAR
          </span>
        </a>

        <nav className="nav-links" aria-label="Sections">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className={link.primary ? 'nav-link is-primary' : 'nav-link'}>
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#build" className="nav-cta mono">
          Scroll to build <span aria-hidden="true">↓</span>
        </a>
      </div>
      <motion.div className="nav-progress" style={{ scaleX: progress }} aria-hidden="true" />
    </header>
  )
}
