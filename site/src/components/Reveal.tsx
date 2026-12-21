import type { ReactNode } from 'react'
import { motion } from 'motion/react'

export const EASE = [0.16, 1, 0.3, 1] as const

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  once?: boolean
}

export function Reveal({ children, className, delay = 0, y = 26, once = true }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.18 }}
      transition={{ duration: 0.75, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

type SectionLabelProps = {
  index: string
  label: string
  dark?: boolean
}

export function SectionLabel({ index, label, dark = false }: SectionLabelProps) {
  return (
    <div className={`section-label${dark ? ' is-dark' : ''}`}>
      <span className="mono">{index}</span>
      <span className="section-label-rule" aria-hidden="true" />
      <span className="mono">{label}</span>
    </div>
  )
}
