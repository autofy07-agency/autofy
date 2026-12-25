import { useEffect, useRef } from 'react'

// Soft glow that follows the mouse. The glow is drawn once and then only moved
// (GPU transform), so no React render or repaint happens per mouse event.
export default function MouseSpotlight() {
  const wrapRef = useRef(null)
  const glowRef = useRef(null)

  useEffect(() => {
    let frame = 0
    let x = 0
    let y = 0

    const move = () => {
      frame = 0
      glowRef.current.style.transform = `translate(${x}px, ${y}px)`
    }
    const handleMouseMove = (e) => {
      x = e.clientX
      y = e.clientY
      wrapRef.current.style.opacity = '1'
      if (!frame) frame = requestAnimationFrame(move)
    }
    const handleMouseLeave = () => {
      wrapRef.current.style.opacity = '0'
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    document.body.addEventListener('mouseleave', handleMouseLeave)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('mousemove', handleMouseMove)
      document.body.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden transition-opacity duration-500"
      style={{ opacity: 0 }}
    >
      <div
        ref={glowRef}
        className="absolute -left-[550px] -top-[550px] w-[1100px] h-[1100px] will-change-transform"
        style={{
          transform: 'translate(-1000px, -1000px)',
          background:
            'radial-gradient(550px circle at center, rgba(139, 92, 246, 0.15) 0%, rgba(99, 102, 241, 0.08) 45%, rgba(255, 255, 255, 0) 100%)',
        }}
      />
    </div>
  )
}
