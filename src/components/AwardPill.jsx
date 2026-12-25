import { useEffect, useRef, useState } from 'react'
import { ChevronRight, Trophy, X } from 'lucide-react'
import { award } from '../data/award'

// Dots around the pill: a ring of small ones and four bright amber ones.
// Uses GPU-composited opacity animation instead of continuous stroke-dashoffset repaints.
function DotRing({ moving }) {
  const style = { animationPlayState: moving ? 'running' : 'paused' }
  return (
    <svg aria-hidden="true" className="absolute -inset-[7px] w-[calc(100%+14px)] h-[calc(100%+14px)] overflow-visible pointer-events-none" fill="none" strokeLinecap="round">
      <rect width="100%" height="100%" rx="35" pathLength="56" strokeDasharray="0 1" strokeWidth="3" className="stroke-indigo-400/80" />
      <rect width="100%" height="100%" rx="35" pathLength="4" strokeDasharray="0 1" strokeWidth="8" className="stroke-amber-400 motion-safe:animate-dots-pulse" style={style} />
    </svg>
  )
}

// Home page heading that opens a small box with the award photo.
// The native <dialog> handles Esc, focus trapping and returning focus.
export default function AwardPill({ children }) {
  const wrapRef = useRef(null)
  const dialogRef = useRef(null)

  // Everything moves only while it is on screen. The arrow and glow stop once
  // the visitor has opened the box; the dots keep circling.
  const [opened, setOpened] = useState(false)
  const [onScreen, setOnScreen] = useState(true)
  const playing = onScreen && !opened

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { rootMargin: '50px' })
    observer.observe(wrapRef.current)
    return () => observer.disconnect()
  }, [])

  const open = () => {
    dialogRef.current?.showModal()
    setOpened(true)
  }
  const close = () => dialogRef.current?.close()

  return (
    <div ref={wrapRef} className="inline-flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center lg:items-start xl:items-center gap-3 sm:gap-4 lg:gap-3 xl:gap-4 max-w-full p-1.5">
      <h1 className="inline-flex max-w-full">
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={open}
          className="relative inline-flex items-center gap-3 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white text-left text-sm sm:text-base leading-snug font-bold pl-2.5 pr-3.5 sm:pr-4 py-2.5 rounded-[28px] cursor-pointer shadow-[0_10px_30px_rgba(30,27,75,0.28)] transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[10px] focus-visible:outline-indigo-600"
        >
          {playing && (
            <span
              aria-hidden="true"
              className="hidden motion-safe:block absolute inset-0 rounded-[28px] bg-indigo-500/35 pointer-events-none animate-award-glow -z-10"
            />
          )}
          <DotRing moving={onScreen} />
          <span aria-hidden="true" className="w-10 h-10 shrink-0 rounded-full bg-amber-400 text-slate-900 flex items-center justify-center">
            <Trophy className="w-5 h-5" />
          </span>
          <span className="text-balance sm:max-w-[18.75rem]">{children}</span>
          <ChevronRight aria-hidden="true" className="w-4 h-4 shrink-0 text-amber-300" />
        </button>
      </h1>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={open}
        className="inline-flex items-center gap-1.5 py-1.5 text-xs font-semibold text-violet-700 hover:text-violet-900 whitespace-nowrap"
      >
        {/* Points left at the pill; turned to point up where the hint sits below it. */}
        <svg
          viewBox="0 0 36 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={`w-8 h-[18px] shrink-0 rotate-90 sm:rotate-0 lg:rotate-90 xl:rotate-0 ${playing ? 'motion-safe:animate-arrow-nudge' : ''}`}
        >
          <path d="M34 16 C26 3 14 2 4 10" />
          <path d="M5 2.5 L3.5 10.5 L11.5 11" />
        </svg>
        Tap here for a surprise
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="award-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) close()
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-sm max-h-[calc(100dvh-2rem)] rounded-2xl bg-white p-0 text-left text-slate-900 shadow-2xl motion-safe:open:animate-pop backdrop:bg-slate-900/60"
      >
        <div className="p-4">
          <div className="flex items-center justify-between gap-3 mb-3">
            <h2 id="award-title" className="font-display font-bold text-base">{award.name}</h2>
            <button
              type="button"
              aria-label="Close"
              onClick={close}
              className="w-10 h-10 shrink-0 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors"
            >
              <X aria-hidden="true" className="w-4 h-4" />
            </button>
          </div>
          <img
            src={award.image}
            alt={award.imageAlt}
            width="1424"
            height="1220"
            loading="lazy"
            decoding="async"
            className="w-full h-auto max-h-[60dvh] object-contain rounded-xl"
          />
          <p className="mt-3 text-sm font-semibold text-slate-900">{award.recipient}</p>
          <p className="mt-0.5 text-sm text-slate-600">{award.details}</p>
        </div>
      </dialog>
    </div>
  )
}
