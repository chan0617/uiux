import { useEffect } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'

const PUNCH = [0.16, 1, 0.3, 1] as const

const LINES = ['사용자의 경험을 설계하는', '디자이너 김찬미입니다']

export default function Hero() {
  const mvX = useMotionValue(0)
  const mvY = useMotionValue(0)
  const springX = useSpring(mvX, { damping: 30, stiffness: 60 })
  const springY = useSpring(mvY, { damping: 30, stiffness: 60 })
  const accentX = useTransform(springX, (v) => -v * 0.6)
  const accentY = useTransform(springY, (v) => -v * 0.6)

  useEffect(() => {
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (coarsePointer || reduceMotion) return

    const onMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5
      const ny = e.clientY / window.innerHeight - 0.5
      mvX.set(nx * 22)
      mvY.set(ny * 16)
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [mvX, mvY])

  return (
    <section className="hero">
      <motion.div
        className="hero-shape hero-shape-main"
        style={{ x: springX, y: springY }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.85, ease: PUNCH }}
      />
      <motion.div
        className="hero-shape hero-shape-accent"
        style={{ x: accentX, y: accentY }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.7, delay: 0.18, ease: PUNCH }}
      />

      <div className="hero-content container">
        <motion.span
          className="eyebrow"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35, ease: PUNCH }}
        >
          GRAPHIC &amp; UIUX DESIGNER
        </motion.span>

        <h1 className="hero-title">
          {LINES.map((line, li) => (
            <span className="hero-line-mask" key={line}>
              <motion.span
                className="hero-line"
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{
                  duration: 0.65,
                  delay: 0.42 + li * 0.1,
                  ease: PUNCH,
                }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="hero-desc"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8, ease: PUNCH }}
        >
          브랜드 아이덴티티부터 UIUX, 데이터 시각화까지 — 보이는 것과 쓰이는
          것을 함께 디자인합니다.
        </motion.p>

        <motion.a
          href="#work"
          className="hero-scroll"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.95 }}
        >
          <span className="hero-scroll-line" aria-hidden="true" />
          <span>Selected Work</span>
        </motion.a>
      </div>
    </section>
  )
}

