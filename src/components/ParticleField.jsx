import { useEffect, useRef } from 'react'

export default function ParticleField({ reducedMotion = false }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    let width = 0
    let height = 0
    let dpr = 1
    let frame = 0
    let particles = []
    let visible = true

    const buildParticles = () => {
      const isMobile = width < 720
      const snowCount = reducedMotion ? 26 : isMobile ? 46 : 105
      const goldCount = reducedMotion ? 10 : isMobile ? 22 : 52
      const snow = Array.from({ length: snowCount }, () => ({
        type: 'snow',
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.5 + 0.5,
        vy: Math.random() * 0.35 + 0.12,
        vx: Math.random() * 0.2 - 0.1,
        phase: Math.random() * Math.PI * 2,
        alpha: Math.random() * 0.55 + 0.2,
      }))
      const gold = Array.from({ length: goldCount }, () => ({
        type: 'gold',
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.7 + 0.7,
        vy: -(Math.random() * 0.22 + 0.05),
        vx: Math.random() * 0.16 - 0.08,
        phase: Math.random() * Math.PI * 2,
        alpha: Math.random() * 0.5 + 0.15,
      }))
      particles = [...snow, ...gold]
    }

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      buildParticles()
    }

    const draw = (time = 0) => {
      ctx.clearRect(0, 0, width, height)
      const t = reducedMotion ? 0 : time * 0.001
      for (const p of particles) {
        const drift = Math.sin(t * 0.5 + p.phase) * (p.type === 'snow' ? 14 : 8)
        const x = p.x + drift
        const y = p.y
        ctx.beginPath()
        if (p.type === 'gold') {
          const flicker = Math.sin(t * 1.4 + p.phase) * 0.25 + 0.75
          ctx.fillStyle = `rgba(232, 203, 137, ${p.alpha * flicker})`
          ctx.shadowColor = 'rgba(216, 182, 106, 0.85)'
          ctx.shadowBlur = 8
        } else {
          ctx.fillStyle = `rgba(255, 250, 240, ${p.alpha})`
          ctx.shadowColor = 'rgba(255, 248, 236, 0.5)'
          ctx.shadowBlur = 4
        }
        ctx.arc(x, y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.shadowBlur = 0
    }

    const update = (time) => {
      if (!visible) {
        frame = requestAnimationFrame(update)
        return
      }
      if (!reducedMotion) {
        for (const p of particles) {
          p.y += p.vy
          p.x += p.vx
          if (p.type === 'snow') {
            if (p.y > height + 6) {
              p.y = -6
              p.x = Math.random() * width
            }
          } else if (p.y < -6) {
            p.y = height + 6
            p.x = Math.random() * width
          }
          if (p.x > width + 10) p.x = -10
          if (p.x < -10) p.x = width + 10
        }
      }
      draw(time)
      frame = requestAnimationFrame(update)
    }

    const onVisibility = () => {
      visible = !document.hidden
    }

    resize()
    draw(0)
    frame = requestAnimationFrame(update)
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [reducedMotion])

  return <canvas ref={canvasRef} className="particle-field" aria-hidden="true" />
}
