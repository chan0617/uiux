import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

const HOVER_SELECTOR = 'a, button, .tilt-card, .work-card'

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState(false)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const springX = useSpring(x, { damping: 28, stiffness: 320, mass: 0.4 })
  const springY = useSpring(y, { damping: 28, stiffness: 320, mass: 0.4 })

  useEffect(() => {
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (coarsePointer || reduceMotion) return

    setEnabled(true)

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const target = e.target as Element | null
      setHovering(Boolean(target?.closest(HOVER_SELECTOR)))
    }

    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [x, y])

  if (!enabled) return null

  return (
    <motion.div
      className="custom-cursor"
      style={{ translateX: springX, translateY: springY }}
      animate={{ scale: hovering ? 1.8 : 1 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      aria-hidden="true"
    />
  )
}
