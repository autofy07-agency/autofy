import { useState, useRef, useEffect } from 'react'
import { m, useInView } from 'framer-motion'
import { ChevronLeft, ChevronRight, Trophy } from 'lucide-react'
import { teamMembers } from '../../data/teamMembers'
import { reveal } from '../../utils/reveal'
import { eyebrowClass } from './eyebrow'

// Card sizes and positions for the space available.
function getLayout(containerWidth) {
  const isMobile = containerWidth < 640
  const isTablet = containerWidth >= 640 && containerWidth < 980

  const centerW = isMobile
    ? Math.max(260, Math.min(360, containerWidth - 12))
    : isTablet
      ? Math.min(480, Math.round(containerWidth * 0.56))
      : Math.min(580, Math.round(containerWidth * 0.5))
  const centerH = isMobile ? 410 : 345

  const innerW = isMobile ? 0 : isTablet ? 132 : 168
  const innerH = isMobile ? 0 : isTablet ? 215 : 265
  const outerW = containerWidth >= 980 ? 102 : 0
  const outerH = containerWidth >= 980 ? 185 : 0

  const gap1 = isTablet ? 14 : 18
  const gap2 = 14
  const xInner = centerW / 2 + gap1 + innerW / 2
  const xOuter = centerW / 2 + gap1 + innerW + gap2 + outerW / 2

  // Card shapes by distance from the centre: active, next to it, outer, hidden.
  const slots = [
    { x: 0, width: centerW, height: centerH, opacity: 1, zIndex: 30 },
    { x: xInner, width: innerW || 120, height: innerH || 200, opacity: isMobile ? 0 : 0.92, zIndex: 20 },
    { x: xOuter, width: outerW || 90, height: outerH || 160, opacity: outerW > 0 ? 0.78 : 0, zIndex: 10 },
    { x: xOuter + 80, width: 80, height: 140, opacity: 0, zIndex: 0 },
  ]

  return { isMobile, height: centerH + 24, slots }
}

function Portrait({ member }) {
  return (
    <img
      src={member.image}
      alt={`${member.name}, ${member.role} at Autofy Agency`}
      width={member.width}
      height={member.height}
      loading="lazy"
      decoding="async"
      className="w-full h-full object-cover"
      style={{
        objectPosition: member.focus,
        transform: `scale(${member.scale})`,
        transformOrigin: member.focus,
      }}
    />
  )
}

function ActiveCard({ member, isMobile }) {
  return (
    <div className={`w-full h-full flex ${isMobile ? 'flex-col-reverse' : 'flex-row'}`}>
      {/* Compact Left Info Column */}
      <div
        className={`${
          isMobile ? 'w-full p-5 flex-1' : 'w-[48%] p-6 md:p-7 h-full'
        } flex flex-col justify-between bg-white text-left`}
      >
        <div>
          <h3 className="font-display font-bold text-xl md:text-[26px] text-slate-900 leading-tight mb-1">
            {member.name}
          </h3>
          <p className="text-sm md:text-base font-bold leading-snug text-indigo-700">
            {member.role}
          </p>
          {member.award && (
            <p className="mt-2 flex items-start gap-1.5 text-xs md:text-[13px] font-bold leading-snug text-slate-900">
              <Trophy aria-hidden="true" className="w-4 h-4 shrink-0 text-amber-500" />
              {member.award}
            </p>
          )}
          <p className={`text-slate-600 text-xs md:text-[13px] leading-relaxed mt-2.5 ${member.award ? 'line-clamp-2 lg:line-clamp-4' : 'line-clamp-4'}`}>
            {member.bio}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 pt-3">
          <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-teal-50 text-teal-700 border border-teal-200/70 whitespace-nowrap">
            Autofy Agency
          </span>
          {member.followers && (
            <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200/70 whitespace-nowrap">
              {member.followers}
            </span>
          )}
        </div>
      </div>

      {/* Right Portrait Column */}
      <div
        className={`${
          isMobile ? 'w-full h-52' : 'w-[52%] h-full'
        } relative overflow-hidden bg-slate-100`}
      >
        <Portrait member={member} />
      </div>
    </div>
  )
}

function SideCard({ member }) {
  return (
    <div className="w-full h-full relative overflow-hidden bg-slate-100 rounded-2xl">
      <div className="w-full h-full transition-transform duration-500 group-hover:scale-105">
        <Portrait member={member} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/35 via-transparent to-transparent opacity-60 group-hover:opacity-25 transition-opacity duration-300 pointer-events-none" />
    </div>
  )
}

function DockButton({ label, icon: Icon, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="w-9 h-9 rounded-full bg-gradient-to-br from-teal-50 to-indigo-50 border border-indigo-200/80 text-indigo-700 hover:from-teal-500 hover:to-indigo-600 hover:text-white hover:border-transparent hover:shadow-md hover:shadow-indigo-500/25 hover:scale-105 active:scale-95 flex items-center justify-center transition-all cursor-pointer"
    >
      <Icon className="w-4 h-4" />
    </button>
  )
}

export default function TeamSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const carouselRef = useRef(null)
  const [containerWidth, setContainerWidth] = useState(1120)

  const count = teamMembers.length
  const step = (by) => setActiveIndex((prev) => (prev + by + count) % count)

  useEffect(() => {
    const el = carouselRef.current
    const updateWidth = () => setContainerWidth(el.clientWidth || 1120)
    updateWidth()
    const observer = new ResizeObserver(updateWidth)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Moves on 3 seconds after the last change, only while it is on screen.
  const onScreen = useInView(carouselRef)
  useEffect(() => {
    if (isPaused || !onScreen) return
    const timer = setTimeout(() => step(1), 3000)
    return () => clearTimeout(timer)
  }, [isPaused, onScreen, activeIndex])

  const { isMobile, height, slots } = getLayout(containerWidth)

  return (
    <section className="pt-14 pb-16 sm:py-20 bg-transparent relative overflow-hidden">
      {/* Huge Decorative Background Watermark Text Floating Upward Above Header */}
      <div className="absolute top-3 sm:-top-2 md:-top-4 left-1/2 -translate-x-1/2 pointer-events-none select-none z-0 w-full text-center overflow-hidden px-2">
        <span className="font-display font-black whitespace-nowrap sm:text-8xl md:text-[140px] bg-gradient-to-b from-purple-700/60 via-purple-600/25 to-transparent bg-clip-text text-transparent tracking-[0.12em] sm:tracking-[0.18em] uppercase block leading-none" style={{ fontSize: 'clamp(36px, 11vw, 140px)' }}>
          OUR TEAM
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <m.span
            {...reveal({ y: 15 })}
            className={`${eyebrowClass} mb-3`}
          >
            THE PEOPLE BEHIND AUTOFY AGENCY
          </m.span>
          <m.h2
            {...reveal({ y: 20 }, { duration: 0.5, delay: 0.1 })}
            className="font-display font-extrabold text-3xl md:text-5xl text-slate-900 leading-tight"
          >
            Meet the <span className="gradient-text">Founders & Leaders</span>
          </m.h2>
        </div>

        {/* Auto-Scrolling Stepped Team Showcase */}
        <div
          ref={carouselRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative w-full flex items-center justify-center overflow-visible"
          style={{ height: `${height}px` }}
        >
          {teamMembers.map((member, idx) => {
            let offset = idx - activeIndex
            if (offset < -Math.floor(count / 2)) offset += count
            if (offset > Math.floor(count / 2)) offset -= count

            const isActive = offset === 0

            const slot = slots[Math.min(Math.abs(offset), 3)]

            return (
              <m.div
                key={member.name}
                onClick={() => setActiveIndex(idx)}
                initial={false}
                animate={{ ...slot, x: Math.sign(offset) * slot.x }}
                transition={{ type: 'spring', stiffness: 240, damping: 26, mass: 0.9 }}
                className={`group absolute rounded-3xl overflow-hidden bg-white ${
                  isActive
                    ? 'border border-slate-200/90 shadow-[0_24px_60px_rgba(15,23,42,0.14)] ring-1 ring-indigo-100/70 cursor-default'
                    : 'border-4 border-white shadow-[0_12px_30px_rgba(15,23,42,0.10)] ring-1 ring-slate-200/70 hover:ring-indigo-300 hover:shadow-[0_18px_38px_rgba(79,70,229,0.18)] cursor-pointer transition-shadow duration-300'
                }`}
                style={{ pointerEvents: slot.opacity === 0 ? 'none' : 'auto' }}
              >
                {isActive ? <ActiveCard member={member} isMobile={isMobile} /> : <SideCard member={member} />}
              </m.div>
            )
          })}
        </div>

        {/* Previous / dots / next */}
        <div className="flex justify-center mt-5">
          <div className="inline-flex items-center gap-3 px-2.5 py-2 rounded-full bg-white/90 backdrop-blur-md border border-slate-200/90 shadow-[0_10px_30px_rgba(79,70,229,0.10)]">
            <DockButton label="Previous Team Member" icon={ChevronLeft} onClick={() => step(-1)} />

            <div className="flex items-center gap-1.5 px-1">
              {teamMembers.map((member, idx) => (
                <button
                  key={member.name}
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View ${member.name}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeIndex
                      ? 'w-8 bg-gradient-to-r from-teal-500 via-indigo-500 to-purple-500'
                      : 'w-2 bg-slate-200 hover:bg-indigo-300'
                  }`}
                />
              ))}
            </div>

            <DockButton label="Next Team Member" icon={ChevronRight} onClick={() => step(1)} />
          </div>
        </div>
      </div>
    </section>
  )
}
