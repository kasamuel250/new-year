import { useEffect, useRef } from 'react'

const PALETTE = ['#e9c97f', '#d8b66a', '#fff8ec', '#a3263f', '#4f7a63', '#f3d795']

export default function Fireworks({
  active = true,
  intensity = 'full',
  burstSignal = 0,
  reducedMotion = false,
}) {
  const canvasRef = useRef(null)
  const burstRef = useRef(burstSignal)
  const activeRef = useRef(active)

  useEffect(() => {
    burstRef.current = burstSignal
  }, [burstSignal])

  useEffect(() => {
    activeRef.current = active
  }, [active])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    let width = 0
    let height = 0
    let dpr = 1
    let frame = 0
    let elapsed = 0
    let spawnTimer = 0
    let handledSignal = burstSignal
    let particles = []
    let visible = true
    let inView = true
    let staticDrawn = false

    const resize = () => {
      width = canvas.clientWidth || canvas.parentElement?.clientWidth || 800
      height = canvas.clientHeight || canvas.parentElement?.clientHeight || 600
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      staticDrawn = false
    }

    const spawnBurst = (x, y, power = 1) => {
      const count = Math.round((intensity === 'soft' ? 26 : 44) * power)
      const colorA = PALETTE[Math.floor(Math.random() * PALETTE.length)]
      const colorB = PALETTE[Math.floor(Math.random() * PALETTE.length)]
      for (let i = 0; i < count; i += 1) {
        const angle = Math.random() * Math.PI * 2
        const speed = (0.6 + Math.random() * 2.6) * power
        particles.push({
          x,
          y,
          px: x,
          py: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          ttl: 70 + Math.random() * 60,
          size: 0.7 + Math.random() * 1.8,
          color: Math.random() > 0.5 ? colorA : colorB,
        })
      }
    }

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height)
      ctx.globalCompositeOperation = 'lighter'
      for (let i = 0; i < 90; i += 1) {
        const x = ((i * 97.3) % 100) / 100 * width
        const y = ((i * 61.7) % 100) / 100 * height
        ctx.beginPath()
        ctx.fillStyle = i % 7 === 0 ? 'rgba(216,182,106,0.5)' : 'rgba(255,248,236,0.28)'
        ctx.arc(x, y, i % 9 === 0 ? 1.8 : 0.9, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalCompositeOperation = 'source-over'
      staticDrawn = true
    }

    const render = (delta) => {
      if (reducedMotion) {
        if (!staticDrawn) drawStatic()
        return
      }
      elapsed += delta
      ctx.clearRect(0, 0, width, height)
      ctx.globalCompositeOperation = 'lighter'

      if (activeRef.current && visible) {
        spawnTimer -= delta
        if (spawnTimer <= 0) {
          spawnTimer = intensity === 'soft' ? 2.2 + Math.random() * 1.4 : 1.1 + Math.random() * 1.1
          const x = width * (0.16 + Math.random() * 0.68)
          const y = height * (0.12 + Math.random() * 0.34)
          spawnBurst(x, y, 0.8 + Math.random() * 0.6)
        }
      }

      if (handledSignal !== burstRef.current) {
        handledSignal = burstRef.current
        for (let i = 0; i < 6; i += 1) {
          spawnBurst(
            width * (0.14 + Math.random() * 0.72),
            height * (0.1 + Math.random() * 0.36),
            1.1,
          )
        }
      }

      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i]
        p.px = p.x
        p.py = p.y
        p.life += 1
        p.vy += 0.026
        p.vx *= 0.995
        p.vy *= 0.995
        p.x += p.vx
        p.y += p.vy
        const alpha = Math.max(0, 1 - p.life / p.ttl)
        if (p.life > p.ttl) {
          particles.splice(i, 1)
          continue
        }
        ctx.globalAlpha = alpha
        ctx.strokeStyle = p.color
        ctx.lineWidth = p.size
        ctx.beginPath()
        ctx.moveTo(p.px, p.py)
        ctx.lineTo(p.x, p.y)
        ctx.stroke()
      }

      ctx.globalAlpha = 1
      ctx.globalCompositeOperation = 'source-over'
    }

    let last = performance.now()
    const loop = (now) => {
      frame = requestAnimationFrame(loop)
      const delta = Math.min((now - last) / 16.67, 3)
      last = now
      if (!visible || !inView) return
      render(delta)
    }

    const onVisibility = () => {
      visible = !document.hidden
    }

    resize()
    if (reducedMotion) drawStatic()
    frame = requestAnimationFrame(loop)
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVisibility)

    const resizeObserver = new ResizeObserver(resize)
    if (canvas.parentElement) resizeObserver.observe(canvas.parentElement)

    const viewObserver = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting
      },
      { threshold: 0.01 },
    )
    viewObserver.observe(canvas)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
      resizeObserver.disconnect()
      viewObserver.disconnect()
      particles = []
    }
  }, [intensity, reducedMotion])

  return (
    <canvas
      ref={canvasRef}
      className={`fireworks-canvas ${intensity === 'soft' ? 'is-soft' : ''}`}
      aria-hidden="true"
    />
  )
}
