import { motion, useReducedMotion } from 'motion/react'

const SERVICES = ['Brand Identity', 'UI / UX Design', 'Data Visualization', 'Digital Operations']

export default function Marquee() {
  const reduceMotion = useReducedMotion()
  const items = [...SERVICES, ...SERVICES]

  return (
    <div className="marquee">
      <motion.div
        className="marquee-track"
        animate={reduceMotion ? undefined : { x: ['0%', '-50%'] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
      >
        {items.map((item, i) => (
          <span className="marquee-item" key={`${item}-${i}`}>
            {item}
            <span className="marquee-dot" aria-hidden="true">
              ·
            </span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}
