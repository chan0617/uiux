import { motion } from 'motion/react'
import GlowCanvas from './GlowCanvas'
import Grain from './Grain'

export default function Hero() {
  return (
    <section className="hero">
      <GlowCanvas />
      <Grain />
      <div className="hero-content container">
        <motion.span
          className="eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          Graphic &amp; Brand Designer
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
        >
          김찬미
        </motion.h1>
        <motion.p
          className="hero-desc"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
        >
          브랜드의 인상을 설계하고, 사용자의 경험을 그리고, 데이터를 읽히게 만듭니다.
        </motion.p>
        <motion.a
          href="#work"
          className="hero-scroll"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <span>Selected Work</span>
          <span className="hero-scroll-line" aria-hidden="true" />
        </motion.a>
      </div>
    </section>
  )
}
