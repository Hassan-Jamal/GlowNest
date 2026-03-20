"use client"

import { useEffect, useRef, useState } from "react"

const GOLD = "#D4AF37"
const WHITE = "#FFFFFF"
const TRAIL_LENGTH = 14
const LERP = 0.2
const DOT_SIZE = 12
const DOT_SIZE_HOVER = 22
const TRAIL_STROKE_WIDTH = 2

interface Point {
  x: number
  y: number
}

function prefersPointerFine() {
  if (typeof window === "undefined") return false
  return window.matchMedia("(pointer: fine)").matches
}

export function CursorTrail() {
  const [mounted, setMounted] = useState(false)
  const [hasPointer, setHasPointer] = useState(false)
  const [isHover, setIsHover] = useState(false)
  const mouseRef = useRef<Point>({ x: -100, y: -100 })
  const cursorRef = useRef<Point>({ x: -100, y: -100 })
  const trailRef = useRef<Point[]>([])
  const dotRef = useRef<HTMLDivElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const rafRef = useRef<number>(0)

  useEffect(() => {
    setMounted(true)
    setHasPointer(prefersPointerFine())
  }, [])

  useEffect(() => {
    if (!mounted) return

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY }
      const el = document.elementFromPoint(e.clientX, e.clientY)
      const interactive =
        el?.closest("a") ||
        el?.closest("button") ||
        el?.closest("[role='button']") ||
        el?.closest("input") ||
        el?.closest("select") ||
        el?.closest("textarea")
      setIsHover(!!interactive)
    }

    const animate = () => {
      const mouse = mouseRef.current
      const cursor = cursorRef.current
      const trail = trailRef.current

      cursor.x += (mouse.x - cursor.x) * LERP
      cursor.y += (mouse.y - cursor.y) * LERP

      trail.push({ x: cursor.x, y: cursor.y })
      if (trail.length > TRAIL_LENGTH) trail.shift()

      if (dotRef.current) {
        const size = isHover ? DOT_SIZE_HOVER : DOT_SIZE
        dotRef.current.style.left = `${cursor.x}px`
        dotRef.current.style.top = `${cursor.y}px`
        dotRef.current.style.width = `${size}px`
        dotRef.current.style.height = `${size}px`
        dotRef.current.style.marginLeft = `${-size / 2}px`
        dotRef.current.style.marginTop = `${-size / 2}px`
        const inner = dotRef.current.querySelector("[data-cursor-inner]") as HTMLElement
        if (inner) {
          inner.style.background = isHover ? WHITE : GOLD
          inner.style.boxShadow = isHover
            ? `0 0 ${size}px ${size / 2}px rgba(255,255,255,0.45), 0 0 ${size * 2}px ${size}px rgba(255,255,255,0.2)`
            : `0 0 ${size}px ${size / 2}px rgba(212,175,55,0.5), 0 0 ${size * 2}px ${size}px rgba(212,175,55,0.25)`
        }
      }

      if (pathRef.current && trail.length >= 2) {
        let d = `M ${trail[0].x} ${trail[0].y}`
        for (let i = 1; i < trail.length; i++) {
          const prev = trail[i - 1]
          const curr = trail[i]
          const cpX = (prev.x + curr.x) / 2
          const cpY = (prev.y + curr.y) / 2
          d += ` Q ${cpX} ${cpY} ${curr.x} ${curr.y}`
        }
        pathRef.current.setAttribute("d", d)
      }

      rafRef.current = requestAnimationFrame(animate)
    }

    window.addEventListener("mousemove", handleMouseMove, { passive: true })
    rafRef.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      cancelAnimationFrame(rafRef.current)
    }
  }, [mounted, isHover])

  if (!mounted || !hasPointer) return null

  return (
    <div
      className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden"
      aria-hidden
    >
      {/* Glowing dot */}
      <div
        ref={dotRef}
        className="absolute w-6 h-6 -translate-x-1/2 -translate-y-1/2 transition-shadow duration-200 ease-out"
        style={{
          left: -100,
          top: -100,
          width: DOT_SIZE,
          height: DOT_SIZE,
          marginLeft: -DOT_SIZE / 2,
          marginTop: -DOT_SIZE / 2,
        }}
      >
        <div
          data-cursor-inner
          className="absolute inset-0 rounded-full border-2 border-white/40"
          style={{
            background: GOLD,
            boxShadow: `0 0 ${DOT_SIZE}px ${DOT_SIZE / 2}px rgba(212,175,55,0.5), 0 0 ${DOT_SIZE * 2}px ${DOT_SIZE}px rgba(212,175,55,0.25)`,
            opacity: 0.92,
          }}
        />
      </div>

      {/* Smooth trail path */}
      <svg
        className="absolute left-0 top-0 w-full h-full overflow-visible"
        style={{ pointerEvents: "none" }}
      >
        <defs>
          <linearGradient id="cursorTrailGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={GOLD} stopOpacity="0" />
            <stop offset="40%" stopColor={GOLD} stopOpacity="0.12" />
            <stop offset="100%" stopColor={GOLD} stopOpacity="0.3" />
          </linearGradient>
          <filter id="cursorTrailBlur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="1.5" />
          </filter>
        </defs>
        <path
          ref={pathRef}
          fill="none"
          stroke="url(#cursorTrailGradient)"
          strokeWidth={TRAIL_STROKE_WIDTH}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ filter: "url(#cursorTrailBlur)" }}
        />
      </svg>
    </div>
  )
}
