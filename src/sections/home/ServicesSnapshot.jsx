import { useState, useRef, useEffect } from 'react'
import { m, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronRight } from 'lucide-react'
import { services } from '../../data/services'
import { reveal } from '../../utils/reveal'

function ServiceVideoCard({ service, idx, isClicked, onCardClick }) {
  const cardRef = useRef(null)
  const videoRef = useRef(null)
  const [isHovered, setIsHovered] = useState(false)
  const [isScrollActive, setIsScrollActive] = useState(false)
  const [nearViewport, setNearViewport] = useState(false)

  // Defer poster and video metadata until the card is near the viewport.
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNearViewport(true)
          observer.disconnect()
        }
      },
      { rootMargin: '350px 0px' }
    )
    observer.observe(cardRef.current)
    return () => observer.disconnect()
  }, [])

  // Below 1024px a card plays while it crosses the band between 22% and 46%
  // of the screen height.
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)')
    const observer = new IntersectionObserver(([entry]) => setIsScrollActive(entry.isIntersecting), {
      rootMargin: '-22% 0px -54% 0px',
    })
    const sync = () => {
      observer.disconnect()
      if (desktop.matches) setIsScrollActive(false)
      else observer.observe(cardRef.current)
    }
    sync()
    desktop.addEventListener('change', sync)
    return () => {
      observer.disconnect()
      desktop.removeEventListener('change', sync)
    }
  }, [])

  const isActive = isHovered || isClicked || isScrollActive

  const startPlayback = () => {
    const video = videoRef.current
    video.currentTime = 0
    video.play()?.catch(() => {})
  }

  const showPreviewFrame = () => {
    videoRef.current.currentTime = service.previewTime
  }

  useEffect(() => {
    if (isActive) {
      startPlayback()
      return
    }
    videoRef.current.pause()
    // A video that never loaded keeps showing its poster.
    if (videoRef.current.readyState > 0) showPreviewFrame()
  }, [isActive])

  return (
    <m.div
      ref={cardRef}
      {...reveal({ y: 24 }, { duration: 0.5, delay: idx * 0.07 })}
      whileHover={{ y: -6, transition: { type: 'spring', stiffness: 320, damping: 24 } }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false)
        if (isClicked) onCardClick(null)
      }}
      onClick={() => {
        if (isHovered) {
          startPlayback()
        } else {
          onCardClick(isClicked ? null : service.title)
        }
      }}
      className={`group cursor-pointer bg-white border border-slate-200/80 ${service.hoverBorder} rounded-[28px] p-5 shadow-[0_2px_20px_rgba(15,23,42,0.04)] hover:shadow-[0_20px_48px_rgba(15,23,42,0.08)] transition-all duration-300 relative overflow-hidden flex flex-col justify-between`}
    >
      <div>
        {/* Greyscale video that turns to colour while active */}
        <div className="relative rounded-2xl overflow-hidden bg-[#f3f4f6] border border-slate-200/60 aspect-[16/10] mb-5">
          <video
            ref={videoRef}
            src={nearViewport ? `/videos/${service.video}.mp4` : undefined}
            poster={nearViewport ? `/videos/posters/${service.video}.webp` : undefined}
            aria-label={`${service.title} demo`}
            muted
            loop
            playsInline
            preload="none"
            onLoadedMetadata={() => !isActive && showPreviewFrame()}
            className={`w-full h-full object-cover transition-all duration-500 ease-out ${
              isActive
                ? 'grayscale-0 scale-[1.03] opacity-100'
                : 'grayscale scale-100 opacity-90'
            }`}
          />
        </div>

        {/* Problem -> Solution Pill */}
        <div className="mb-3 min-h-[26px] flex items-center">
          <AnimatePresence mode="wait">
            <m.span
              key={isActive ? 'solution' : 'problem'}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className={`inline-block text-[11px] font-semibold px-3 py-1 rounded-full transition-colors duration-300 ${
                isActive
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'bg-rose-50 text-rose-600'
              }`}
            >
              {isActive ? 'Solution' : 'Problem'}
            </m.span>
          </AnimatePresence>
        </div>

        <h3 className="font-display font-bold text-xl text-slate-900 mb-2">
          {service.title}
        </h3>

        {/* Problem -> Solution Description */}
        <div className="min-h-[44px] mb-4">
          <AnimatePresence mode="wait">
            <m.p
              key={isActive ? 'solution-desc' : 'problem-desc'}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="text-slate-500 text-sm leading-relaxed font-normal"
            >
              {isActive ? service.solutionDesc : service.problemDesc}
            </m.p>
          </AnimatePresence>
        </div>
      </div>

      <div className="pt-3 border-t border-slate-100 flex items-center">
        <Link
          to={`/services/${service.slug}`}
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-600 hover:text-teal-700 transition-colors group/link"
        >
          <span>Learn more about {service.navLabel}</span>
          <ChevronRight className="w-3.5 h-3.5 group-hover/link:translate-x-1.5 transition-transform duration-300" />
        </Link>
      </div>
    </m.div>
  )
}

export default function ServicesSnapshot() {
  const [clickedTitle, setClickedTitle] = useState(null)

  return (
    <section className="cv-auto py-16 sm:py-24 lg:py-28 bg-transparent border-t border-slate-100 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-teal-50/50 blur-[100px] pointer-events-none -z-10" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl mx-auto text-center mb-12 sm:mb-16">
          <span className="text-teal-700 font-bold text-xs tracking-wider uppercase mb-3 block">What We Offer</span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-slate-950 leading-tight">
            Services Built to <span className="gradient-text">Scale Your Business</span>
          </h2>
          <p className="text-slate-700 mt-4 text-sm sm:text-base leading-relaxed font-normal">
            From design to deployment — tap or hover any service below to <span className="text-mark">watch it in action</span>.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, idx) => (
            <ServiceVideoCard
              key={s.title}
              service={s}
              idx={idx}
              isClicked={clickedTitle === s.title}
              onCardClick={setClickedTitle}
            />
          ))}
        </div>
        <div className="text-center mt-12">
          <Link to="/services" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border-2 border-slate-200 text-slate-700 font-semibold text-sm hover:border-teal-300 hover:text-teal-700 transition-all duration-300">
            View All Services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
