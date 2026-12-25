import { useEffect, useRef, useState } from 'react'

// Lightweight autoplaying preview video.
// `name` is the file name in public/videos (and of its poster).
// - Shows a small poster image first (no video bytes downloaded).
// - Attaches the video source only when the card is near the viewport.
// - Plays only while visible; pauses when scrolled away.
// - Respects "reduce motion" and data-saver: shows the poster only.

export default function LazyVideo({ name, label, className = '', rootMargin = '250px 0px' }) {
  const ref = useRef(null)
  const [activeSrc, setActiveSrc] = useState(null)
  const [posterSrc, setPosterSrc] = useState(undefined)

  useEffect(() => {
    const video = ref.current
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const saveData = Boolean(navigator.connection?.saveData)

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPosterSrc(`/videos/posters/${name}.webp`)
          if (!reduceMotion && !saveData) {
            setActiveSrc(`/videos/${name}.mp4`)
            video.play()?.catch(() => {})
          }
        } else {
          video.pause()
        }
      },
      { threshold: 0.05, rootMargin }
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [name, rootMargin])

  useEffect(() => {
    if (activeSrc) ref.current.play()?.catch(() => {})
  }, [activeSrc])

  return (
    <video
      ref={ref}
      src={activeSrc || undefined}
      poster={posterSrc}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
      title={label}
      className={className}
    />
  )
}
