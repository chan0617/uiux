import { useEffect, useRef } from 'react'

type Blob = {
  x: number
  y: number
  r: number
  dx: number
  dy: number
  color: string
}

export default function GlowCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    let width = 0
    let height = 0
    const resize = () => {
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const blobs: Blob[] = [
      { x: width * 0.25, y: height * 0.35, r: Math.max(width, height) * 0.32, dx: 0.15, dy: 0.08, color: 'rgba(59,130,246,0.28)' },
      { x: width * 0.75, y: height * 0.25, r: Math.max(width, height) * 0.26, dx: -0.1, dy: 0.12, color: 'rgba(30,64,175,0.32)' },
      { x: width * 0.55, y: height * 0.7, r: Math.max(width, height) * 0.3, dx: 0.08, dy: -0.1, color: 'rgba(96,165,250,0.2)' },
    ]

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = '#0a0e1a'
      ctx.fillRect(0, 0, width, height)
      for (const b of blobs) {
        const gradient = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r)
        gradient.addColorStop(0, b.color)
        gradient.addColorStop(1, 'rgba(10,14,26,0)')
        ctx.fillStyle = gradient
        ctx.fillRect(0, 0, width, height)
      }
    }

    let frame = 0
    const animate = () => {
      for (const b of blobs) {
        b.x += b.dx
        b.y += b.dy
        if (b.x < 0 || b.x > width) b.dx *= -1
        if (b.y < 0 || b.y > height) b.dy *= -1
      }
      draw()
      frame = requestAnimationFrame(animate)
    }

    draw()
    if (!reduceMotion) {
      frame = requestAnimationFrame(animate)
    }

    const onResize = () => {
      resize()
      draw()
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return <canvas ref={canvasRef} className="glow-canvas" aria-hidden="true" />
}
