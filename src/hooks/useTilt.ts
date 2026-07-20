import { useCallback, useRef } from 'react'
import { useMotionValue, useSpring } from 'motion/react'
import type { MouseEvent } from 'react'

const MAX_TILT = 10

export function useTilt<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const enabledRef = useRef<boolean | null>(null)

  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const springRotateX = useSpring(rotateX, { damping: 22, stiffness: 240 })
  const springRotateY = useSpring(rotateY, { damping: 22, stiffness: 240 })

  const isEnabled = () => {
    if (enabledRef.current === null) {
      enabledRef.current =
        !window.matchMedia('(pointer: coarse)').matches &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    }
    return enabledRef.current
  }

  const onMouseMove = useCallback((e: MouseEvent<T>) => {
    if (!isEnabled() || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    rotateY.set((px - 0.5) * MAX_TILT * 2)
    rotateX.set((0.5 - py) * MAX_TILT * 2)
    ref.current.style.setProperty('--glare-x', `${px * 100}%`)
    ref.current.style.setProperty('--glare-y', `${py * 100}%`)
    ref.current.style.setProperty('--glare-opacity', '1')
  }, [rotateX, rotateY])

  const onMouseLeave = useCallback(() => {
    rotateX.set(0)
    rotateY.set(0)
    ref.current?.style.setProperty('--glare-opacity', '0')
  }, [rotateX, rotateY])

  return {
    ref,
    onMouseMove,
    onMouseLeave,
    style: { rotateX: springRotateX, rotateY: springRotateY, transformPerspective: 900 },
  }
}
