import { m } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import LazyVideo from '../../components/LazyVideo'
import { featuredProjects } from '../../data/projects'
import { reveal } from '../../utils/reveal'
import { useDriftingRow } from './useDriftingRow'

function FeaturedProjectCard({ project, onCardClick }) {
  return (
    <div
      onClick={onCardClick}
      className="group relative w-[275px] sm:w-[370px] lg:w-[420px] shrink-0 rounded-3xl bg-white/95 backdrop-blur-xl border border-slate-200/80 hover:border-teal-300 shadow-[0_6px_28px_rgba(15,23,42,0.05)] hover:shadow-[0_20px_48px_rgba(13,148,136,0.14)] hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col cursor-pointer"
    >
      {/* Top Accent Gradient Line on Hover */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-400 via-indigo-500 to-teal-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20" />

      {/* Top Header: Website Name at Top + Category Pill */}
      <div className="px-6 pt-4 pb-3 bg-white border-b border-slate-100 flex items-center justify-between gap-3">
        <span className="font-display font-bold text-base text-slate-900 truncate">
          {project.title}
        </span>
        <span className="px-3 py-1 rounded-full bg-teal-50 border border-teal-200/80 text-teal-700 text-[11px] font-semibold shrink-0">
          {project.category}
        </span>
      </div>

      {/* Center Auto-Playing Video Window */}
      <div className={`relative w-full aspect-[16/10] overflow-hidden bg-gradient-to-br ${project.fallbackBg}`}>
        <LazyVideo
          name={project.video}
          label={`${project.title} — ${project.subtitle} website preview`}
          rootMargin="150px 260px"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      {/* Bottom Autofy Card Bar with Title & Direct Vercel Link */}
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
        className="px-6 py-4 bg-white border-t border-slate-100 flex items-center justify-between gap-3 group/link"
      >
        <div>
          <h3 className="font-display font-bold text-lg text-slate-900 group-hover/link:text-teal-600 transition-colors leading-snug">
            {project.title}
          </h3>
          <p className="text-xs text-slate-500 font-light">
            {project.subtitle}
          </p>
        </div>

        <span className="w-10 h-10 rounded-full bg-teal-50 border border-teal-200 text-teal-700 group-hover/link:bg-teal-600 group-hover/link:text-white group-hover/link:border-teal-600 flex items-center justify-center shrink-0 transition-all duration-300 group-hover/link:scale-105">
          <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
        </span>
      </a>
    </div>
  )
}

function ScrollButton({ label, icon: Icon, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="w-8 h-8 rounded-full bg-slate-50 hover:bg-teal-600 text-slate-700 hover:text-white border border-slate-200/70 hover:border-teal-600 flex items-center justify-center transition-all duration-200 cursor-pointer"
    >
      <Icon className="w-4 h-4" />
    </button>
  )
}

// Three copies, so the row can loop in both directions.
const marqueeSlides = [...featuredProjects, ...featuredProjects, ...featuredProjects]

export default function CompanyHighlights() {
  const { live, isDragging, scrollerProps, nudgeScroll } = useDriftingRow()

  return (
    <section className="cv-auto py-16 sm:py-24 bg-transparent border-t border-slate-100 relative overflow-hidden">
      {/* Subtle Autofy Ambient Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-teal-50/70 blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-indigo-50/60 blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heading */}
        <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-14">
          <span className="text-teal-700 font-bold text-xs tracking-wider uppercase mb-3 block">
            Featured Client Work
          </span>
          <m.h2
            {...reveal({ y: 16 }, { duration: 0.45 })}
            className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-slate-950 leading-tight"
          >
            Built by Us. <span className="gradient-text">Loved by Clients.</span>
          </m.h2>
          <m.p
            {...reveal({ y: 10 }, { duration: 0.4, delay: 0.08 })}
            className="text-slate-700 mt-4 text-sm sm:text-base max-w-xl mx-auto leading-relaxed font-normal"
          >
            A few of the brands we <span className="text-mark">design, build, and automate</span> for.
          </m.p>
        </div>
      </div>

      {/* Interactive Left-to-Right Auto-Scrolling + Two-Way Momentum Swipe/Drag Track */}
      <div
        className="relative w-full z-10"
        onMouseEnter={() => {
          live.hovered = true
        }}
        onMouseLeave={() => {
          live.hovered = live.paused = false
        }}
      >
        {/* Subtle Edge Fade Masks */}
        <div className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-white/90 to-transparent z-20" />
        <div className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-white/90 to-transparent z-20" />

        <div
          {...scrollerProps}
          className={`flex items-stretch overflow-x-auto scrollbar-none py-4 px-4 sm:px-6 select-none ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          {marqueeSlides.map((project, idx) => (
            <div key={idx} className="pr-4 sm:pr-7 shrink-0">
              <FeaturedProjectCard
                project={project}
                onCardClick={() => {
                  if (!live.didDrag) live.paused = !live.paused
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Scroll buttons + link to the portfolio */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 sm:mt-8 flex flex-col items-center gap-6 relative z-10">
        <div className="inline-flex items-center gap-2.5 px-2.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-slate-200/80">
          <ScrollButton label="Scroll Projects Left" icon={ChevronLeft} onClick={() => nudgeScroll(-1)} />
          <span className="text-[11px] sm:text-xs font-medium text-slate-500 px-1.5 whitespace-nowrap">
            Swipe or drag left ↔ right
          </span>
          <ScrollButton label="Scroll Projects Right" icon={ChevronRight} onClick={() => nudgeScroll(1)} />
        </div>

        <Link
          to="/websites"
          className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm shadow-[0_8px_25px_rgba(15,23,42,0.16)] hover:shadow-[0_12px_30px_rgba(15,23,42,0.24)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
        >
          <span>See All Our Projects</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  )
}
