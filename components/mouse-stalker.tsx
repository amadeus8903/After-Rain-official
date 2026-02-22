"use client"

import { useEffect } from "react"
import { useMotionValue, motion } from "framer-motion"

export function MouseStalker() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }

    window.addEventListener("mousemove", handleMouseMove)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [x, y])

  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 rounded-full"
      style={{
        x,
        y,
        width: 36,
        height: 36,
        translateX: "-50%",
        translateY: "-50%",
        background: "radial-gradient(circle, #2563EB 0%, #2563EB 50%, transparent 100%)",
        boxShadow: "0 0 40px rgba(37, 99, 235, 0.25)",
        filter: "blur(1px)",
        opacity: 0.85,
        zIndex: 2147483647,
      }}
    />
  )
}
