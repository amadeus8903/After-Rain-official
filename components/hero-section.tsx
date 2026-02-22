"use client"

import { useEffect, useRef, useCallback, useMemo } from "react"
import { motion } from "framer-motion"

// Characters to scatter across the background (source code / data feel)
const CODE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789{}[]()<>=+-*/&|!?;:#@$%^~"

interface FloatingChar {
  char: string
  x: number
  y: number
  size: number
  opacity: number
  speed: number
  drift: number
  phase: number
}

interface GridLine {
  x: number
  opacity: number
  speed: number
}

function CyberCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouseRef = useRef({ x: -1000, y: -1000 })
  const charsRef = useRef<FloatingChar[]>([])
  const gridLinesRef = useRef<GridLine[]>([])
  const timeRef = useRef(0)

  const handleMouseMove = useCallback((e: MouseEvent) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top }
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationId: number

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      canvas.width = canvas.offsetWidth * dpr
      canvas.height = canvas.offsetHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const createElements = () => {
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight

      // Floating code characters
      const charCount = Math.min(180, Math.floor((w * h) / 8000))
      charsRef.current = Array.from({ length: charCount }, () => ({
        char: CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)],
        x: Math.random() * w,
        y: Math.random() * h,
        size: Math.random() * 14 + 8,
        opacity: Math.random() * 0.12 + 0.03,
        speed: Math.random() * 0.15 + 0.05,
        drift: (Math.random() - 0.5) * 0.3,
        phase: Math.random() * Math.PI * 2,
      }))

      // Vertical grid lines
      const lineCount = Math.floor(w / 120)
      gridLinesRef.current = Array.from({ length: lineCount }, (_, i) => ({
        x: (i + 1) * (w / (lineCount + 1)) + (Math.random() - 0.5) * 40,
        opacity: Math.random() * 0.06 + 0.02,
        speed: Math.random() * 0.5 + 0.2,
      }))
    }

    const draw = () => {
      timeRef.current += 0.008
      const t = timeRef.current
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight
      const mx = mouseRef.current.x
      const my = mouseRef.current.y

      // Clear with deep navy
      ctx.fillStyle = "#000b1a"
      ctx.fillRect(0, 0, w, h)

      // Subtle radial glow from center
      const gradient = ctx.createRadialGradient(w * 0.5, h * 0.45, 0, w * 0.5, h * 0.45, w * 0.6)
      gradient.addColorStop(0, "rgba(20, 80, 180, 0.08)")
      gradient.addColorStop(0.5, "rgba(10, 50, 120, 0.04)")
      gradient.addColorStop(1, "rgba(0, 0, 0, 0)")
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, w, h)

      // Mouse glow
      if (mx > 0 && my > 0) {
        const mouseGlow = ctx.createRadialGradient(mx, my, 0, mx, my, 250)
        mouseGlow.addColorStop(0, "rgba(40, 120, 220, 0.07)")
        mouseGlow.addColorStop(1, "rgba(0, 0, 0, 0)")
        ctx.fillStyle = mouseGlow
        ctx.fillRect(0, 0, w, h)
      }

      // Grid lines (vertical, subtle)
      gridLinesRef.current.forEach((line) => {
        const shimmer = Math.sin(t * line.speed) * 0.02
        ctx.beginPath()
        ctx.moveTo(line.x, 0)
        ctx.lineTo(line.x, h)
        ctx.strokeStyle = `rgba(60, 140, 255, ${line.opacity + shimmer})`
        ctx.lineWidth = 0.5
        ctx.stroke()
      })

      // Horizontal grid lines (fewer, very subtle)
      const hLineCount = Math.floor(h / 160)
      for (let i = 1; i <= hLineCount; i++) {
        const yPos = i * (h / (hLineCount + 1))
        const shimmer = Math.sin(t * 0.3 + i) * 0.015
        ctx.beginPath()
        ctx.moveTo(0, yPos)
        ctx.lineTo(w, yPos)
        ctx.strokeStyle = `rgba(60, 140, 255, ${0.03 + shimmer})`
        ctx.lineWidth = 0.5
        ctx.stroke()
      }

      // Floating code characters
      ctx.textBaseline = "middle"
      charsRef.current.forEach((c) => {
        c.y -= c.speed
        c.x += c.drift + Math.sin(t + c.phase) * 0.15

        // Recycle when off screen
        if (c.y < -30) {
          c.y = h + 30
          c.x = Math.random() * w
          c.char = CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)]
        }
        if (c.x < -30) c.x = w + 30
        if (c.x > w + 30) c.x = -30

        // Mouse proximity brightening
        const dx = c.x - mx
        const dy = c.y - my
        const dist = Math.sqrt(dx * dx + dy * dy)
        let extraOpacity = 0
        let extraGlow = false
        if (dist < 200) {
          extraOpacity = (1 - dist / 200) * 0.2
          extraGlow = dist < 120
        }

        const finalOpacity = c.opacity + extraOpacity

        // Character glow for nearby ones
        if (extraGlow) {
          ctx.shadowBlur = 12
          ctx.shadowColor = `rgba(80, 160, 255, ${finalOpacity * 1.5})`
        }

        ctx.font = `${c.size}px 'Geist Mono', monospace`
        ctx.fillStyle = `rgba(100, 170, 255, ${finalOpacity})`
        ctx.fillText(c.char, c.x, c.y)

        ctx.shadowBlur = 0
        ctx.shadowColor = "transparent"
      })

      // Subtle scan line effect
      const scanY = (t * 40) % (h + 100) - 50
      const scanGradient = ctx.createLinearGradient(0, scanY - 30, 0, scanY + 30)
      scanGradient.addColorStop(0, "rgba(40, 120, 255, 0)")
      scanGradient.addColorStop(0.5, "rgba(40, 120, 255, 0.03)")
      scanGradient.addColorStop(1, "rgba(40, 120, 255, 0)")
      ctx.fillStyle = scanGradient
      ctx.fillRect(0, scanY - 30, w, 60)

      // Connection dots near mouse
      if (mx > 0 && my > 0) {
        const nearby = charsRef.current.filter((c) => {
          const dx = c.x - mx
          const dy = c.y - my
          return Math.sqrt(dx * dx + dy * dy) < 180
        })
        for (let i = 0; i < nearby.length; i++) {
          for (let j = i + 1; j < nearby.length; j++) {
            const dx = nearby[i].x - nearby[j].x
            const dy = nearby[i].y - nearby[j].y
            const dist = Math.sqrt(dx * dx + dy * dy)
            if (dist < 140) {
              const alpha = 0.08 * (1 - dist / 140)
              ctx.beginPath()
              ctx.moveTo(nearby[i].x, nearby[i].y)
              ctx.lineTo(nearby[j].x, nearby[j].y)
              ctx.strokeStyle = `rgba(80, 160, 255, ${alpha})`
              ctx.lineWidth = 0.5
              ctx.stroke()
            }
          }
        }
      }

      animationId = requestAnimationFrame(draw)
    }

    resize()
    createElements()
    draw()

    const handleResize = () => {
      resize()
      createElements()
    }

    window.addEventListener("resize", handleResize)
    window.addEventListener("mousemove", handleMouseMove)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener("resize", handleResize)
      window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [handleMouseMove])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  )
}

export function HeroSection() {
  return (
    <section
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
      style={{ backgroundColor: "#000b1a" }}
    >
      <CyberCanvas />

      {/* Vignette overlay for depth */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: "radial-gradient(ellipse at center, transparent 40%, rgba(0, 8, 20, 0.5) 100%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-6 py-32 text-center lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 3.0, ease: "easeOut" }}
        >
          <h1
            className="mb-8 text-5xl font-bold leading-tight tracking-tight md:text-7xl lg:text-8xl"
            style={{ color: "#FFFFFF" }}
          >
            <span className="text-balance italic" style={{ fontFamily: "'Noto Serif JP', serif" }}>
              {"After the Rain,"}
              <br />
              {"Comes Growth."}
            </span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 3.4, ease: "easeOut" }}
        >
          <p
            className="mx-auto mb-12 max-w-2xl text-base leading-relaxed md:text-lg"
            style={{ color: "rgba(160, 200, 255, 0.7)" }}
          >
            {"デジタルで、ビジネスを研ぎ澄ます。"}
          </p>
        </motion.div>


      </div>


    </section>
  )
}
