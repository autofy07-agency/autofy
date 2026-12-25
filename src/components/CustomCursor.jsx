import { memo, useEffect, useState } from 'react'
import { m } from 'framer-motion'

const CLICKABLE = 'a, button, input, select, textarea, [role="button"], .cursor-pointer'
const HIDDEN = { x: -100, y: -100, isPointer: false, isVisible: false }

const CursorIcon = memo(function CursorIcon({ isPointer }) {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      {/* Top, right, bottom and left chevrons */}
      <path
        d="M10 9L14 5L18 9M19 10L23 14L19 18M18 19L14 23L10 19M9 18L5 14L9 10"
        stroke={isPointer ? '#0d9488' : '#0f172a'}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-colors duration-200"
      />
      {/* Center dot */}
      <circle
        cx="14"
        cy="14"
        r="1.8"
        fill={isPointer ? '#6366f1' : '#0f172a'}
        className="transition-colors duration-200"
      />
    </svg>
  )
})

export default function CustomCursor() {
  const [cursor, setCursor] = useState(HIDDEN)

  useEffect(() => {
    // Only run on desktop devices with mouse pointer
    const mediaQuery = window.matchMedia('(pointer: fine)')
    if (!mediaQuery.matches) return

    let frame = 0
    let lastEvent = null

    // Mouse events can fire many times per frame; render at most once.
    const update = () => {
      frame = 0
      const { clientX: x, clientY: y, target } = lastEvent
      setCursor({ x, y, isPointer: Boolean(target.closest?.(CLICKABLE)), isVisible: true })
    }
    const handleMouseMove = (e) => {
      lastEvent = e
      if (!frame) frame = requestAnimationFrame(update)
    }
    const handleMouseLeave = () => {
      cancelAnimationFrame(frame)
      frame = 0
      setCursor((prev) => ({ ...prev, isVisible: false }))
    }
    const handleMouseEnter = () => setCursor((prev) => ({ ...prev, isVisible: true }))

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    document.body.addEventListener('mouseleave', handleMouseLeave)
    document.body.addEventListener('mouseenter', handleMouseEnter)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('mousemove', handleMouseMove)
      document.body.removeEventListener('mouseleave', handleMouseLeave)
      document.body.removeEventListener('mouseenter', handleMouseEnter)
    }
  }, [])

  const { x, y, isPointer, isVisible } = cursor
  if (!isVisible) return null

  return (
    <div className="hidden lg:block pointer-events-none fixed inset-0 z-50 overflow-hidden">
      <m.div
        className="fixed top-0 left-0"
        animate={{
          x: x - 14,
          y: y - 14,
          scale: isPointer ? 1.25 : 1,
        }}
        transition={{ type: 'spring', damping: 30, stiffness: 500, mass: 0.1 }}
      >
        <CursorIcon isPointer={isPointer} />
      </m.div>
    </div>
  )
}
