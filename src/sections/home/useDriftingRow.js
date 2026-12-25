import { useEffect, useRef, useState } from 'react'

// A row that drifts slowly from left to right and can be swiped, dragged or
// nudged. The row must hold three copies of its items, so it can loop.
export function useDriftingRow() {
  const scrollerRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)
  // Live state of the scroll loop, kept out of React so changes never re-render.
  const live = useRef({
    pos: 0, velocity: 0, startX: 0, startScroll: 0, lastX: 0,
    hovered: false, touching: false, dragging: false, coasting: false, paused: false, didDrag: false,
    resumeTimer: 0, coastFrame: 0,
  }).current

  // Hold the auto-scroll for a moment, then let it carry on.
  const resumeAfter = (delay) => {
    clearTimeout(live.resumeTimer)
    live.coasting = true
    live.resumeTimer = setTimeout(() => {
      live.coasting = false
    }, delay)
  }

  // Jump by one copy at either end, so the row never runs out.
  const syncPosition = () => {
    const el = scrollerRef.current
    const setWidth = el.scrollWidth / 3
    if (el.scrollLeft <= 2) el.scrollLeft += setWidth
    else if (el.scrollLeft >= setWidth * 2 - 2) el.scrollLeft -= setWidth
    live.pos = el.scrollLeft
  }

  // Start in the middle copy and drift slowly from left to right.
  useEffect(() => {
    const el = scrollerRef.current
    let initialized = false
    let frame
    const tick = () => {
      if (live.hovered || live.touching || live.dragging || live.coasting || live.paused) {
        live.pos = el.scrollLeft
      } else {
        live.pos -= 0.75
        if (live.pos <= 2) live.pos += el.scrollWidth / 3
        el.scrollLeft = live.pos
      }
      frame = requestAnimationFrame(tick)
    }

    // Auto-scroll only while the section is on (or close to) the screen.
    const observer = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(frame)
        if (entry.isIntersecting) {
          if (!initialized) {
            initialized = true
            if (el.scrollLeft === 0) live.pos = el.scrollLeft = el.scrollWidth / 3
          }
          frame = requestAnimationFrame(tick)
        }
      },
      { rootMargin: '200px 0px' }
    )
    observer.observe(el)

    const handleMouseMove = (e) => {
      if (!live.dragging) return
      const distance = e.clientX - live.startX
      if (Math.abs(distance) > 6) live.didDrag = true
      live.velocity = e.clientX - live.lastX
      live.lastX = e.clientX
      el.scrollLeft = live.startScroll - distance
      syncPosition()
    }

    // Keep gliding after the mouse is released, slowing down each frame.
    const coast = () => {
      if (Math.abs(live.velocity) < 0.35 || live.touching || live.dragging) {
        resumeAfter(1200)
        return
      }
      el.scrollLeft -= live.velocity
      syncPosition()
      live.velocity *= 0.93
      live.coastFrame = requestAnimationFrame(coast)
    }

    const handleMouseUp = () => {
      if (!live.dragging) return
      live.dragging = false
      setIsDragging(false)
      if (Math.abs(live.velocity) > 1.2) {
        live.coasting = true
        live.coastFrame = requestAnimationFrame(coast)
      } else {
        resumeAfter(1200)
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      cancelAnimationFrame(live.coastFrame)
      clearTimeout(live.resumeTimer)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [])

  const handleScroll = () => {
    syncPosition()
    // Stay paused while touch or trackpad momentum is still gliding.
    if (live.coasting && !live.touching && !live.dragging) resumeAfter(1300)
  }

  const handleTouchStart = () => {
    cancelAnimationFrame(live.coastFrame)
    clearTimeout(live.resumeTimer)
    live.touching = live.coasting = true
  }

  const handleTouchEnd = () => {
    live.touching = false
    resumeAfter(1500)
  }

  const handleMouseDown = (e) => {
    if (e.target.closest('a, button')) return
    cancelAnimationFrame(live.coastFrame)
    Object.assign(live, {
      dragging: true, didDrag: false, velocity: 0,
      startX: e.clientX, lastX: e.clientX, startScroll: scrollerRef.current.scrollLeft,
    })
    setIsDragging(true)
  }

  const nudgeScroll = (direction) => {
    resumeAfter(1800)
    scrollerRef.current.scrollBy({ left: direction * (window.innerWidth < 640 ? 290 : 410), behavior: 'smooth' })
  }

  return {
    live,
    isDragging,
    nudgeScroll,
    scrollerProps: {
      ref: scrollerRef,
      onScroll: handleScroll,
      onTouchStart: handleTouchStart,
      onTouchEnd: handleTouchEnd,
      onMouseDown: handleMouseDown,
    },
  }
}
