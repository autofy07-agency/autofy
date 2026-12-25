import { useState, useEffect } from 'react'
import { m, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronRight, Plus } from 'lucide-react'
import HeroVisual from '../../components/HeroVisual'
import AwardPill from '../../components/AwardPill'
import { testimonials } from '../../data/testimonials'

const heroDialogues = [
  { lines: ['Your Business Deserves', 'A Website That'], highlight: 'Brings You Clients.' },
  { lines: ['Stop Doing Boring', 'Daily Tasks — Let'], highlight: 'AI Automate It.' },
  { lines: ["Don't Just Rely On", 'Social Media — Own'], highlight: 'Your Own Website.' },
  { lines: ['Reply to Every Lead', 'And Book Calls'], highlight: 'While You Sleep.' },
  { lines: ['Smart Websites &', 'AI Automation That'], highlight: 'Grow Your Business.' },
]

// Rotating headline. The first line renders immediately for fast LCP;
// subsequent rotations animate smoothly with Framer Motion.
function HeroHeadline() {
  const [turn, setTurn] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setInterval(() => {
      if (!document.hidden) setTurn((prev) => prev + 1)
    }, 3000)
    return () => clearInterval(timer)
  }, [])

  const isFirst = turn === 0
  const dialogueIndex = turn % heroDialogues.length
  const { lines, highlight } = heroDialogues[dialogueIndex]

  return (
    <AnimatePresence mode="wait" initial={false}>
      <m.p
        key={dialogueIndex}
        aria-live="off"
        initial={isFirst ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -14 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="font-display font-extrabold text-[#130f26] leading-[1.12] tracking-tight"
        style={{
          fontSize: 'clamp(28px, 4.2vw, 54px)',
        }}
      >
        {lines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
        <span className="relative inline-block text-[#732bf5] pb-2">
          {highlight}
          <m.svg
            viewBox="0 0 300 18"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
            initial={isFirst ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.5, delay: 0.12, ease: 'easeOut' }}
            className="absolute left-0 -bottom-0.5 w-full h-3 sm:h-3.5 pointer-events-none overflow-visible origin-left"
          >
            <path
              d="M 2 7 Q 150 0 298 6"
              stroke="#732bf5"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d="M 14 14 Q 150 8 282 13"
              stroke="#facc15"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </m.svg>
        </span>
      </m.p>
    </AnimatePresence>
  )
}

export default function Hero() {
  return (
    <section className="relative min-h-[auto] lg:min-h-screen flex items-center pt-24 sm:pt-28 pb-14 sm:pb-20 lg:pb-12 overflow-hidden bg-transparent">
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-[340px] sm:w-[600px] h-[340px] sm:h-[600px] rounded-full bg-gradient-to-br from-teal-50 to-indigo-50 blur-[120px] opacity-80" />
        <div className="absolute bottom-0 left-0 w-[260px] sm:w-[400px] h-[260px] sm:h-[400px] rounded-full bg-gradient-to-tr from-indigo-50 to-teal-50 blur-[100px] opacity-60" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[52%_48%] gap-10 sm:gap-12 lg:gap-14 items-center">
          <div className="text-center lg:text-left">
            <div className="mb-8 sm:mb-10 lg:mb-14 inline-flex">
              <AwardPill>The Best Digital Marketing &amp; Web Development Agency <span className="whitespace-nowrap">Creator Award</span></AwardPill>
            </div>
            <div
              className="mb-5 sm:mb-6 min-h-[125px] sm:min-h-[175px] lg:min-h-[210px] flex items-center justify-center lg:justify-start"
            >
              <HeroHeadline />
            </div>
            <p className="text-slate-700 text-sm sm:text-base md:text-lg leading-relaxed mb-7 sm:mb-8 max-w-xl mx-auto lg:mx-0 font-normal">
              Autofy Agency builds fast, SEO-ready websites, runs local SEO &amp; digital marketing, and creates AI automations that help businesses in Hyderabad and across India <span className="text-mark">get more customers</span>.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 mt-2">
              <Link
                to="/contact"
                className="w-full sm:w-auto group relative inline-flex items-center justify-center gap-3 px-7 sm:px-8 py-3.5 rounded-full font-semibold text-sm sm:text-base text-white tracking-wide transition-all duration-300 bg-slate-900 hover:bg-slate-800 shadow-[0_8px_25px_rgba(15,23,42,0.18)] hover:shadow-[0_12px_32px_rgba(15,23,42,0.28)] hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-slate-300 group-hover:text-white transition-transform duration-300 group-hover:translate-x-1.5" />
              </Link>
              <Link
                to="/websites"
                className="w-full sm:w-auto group inline-flex items-center justify-center gap-2.5 px-7 sm:px-8 py-3.5 rounded-full font-semibold text-sm sm:text-base text-slate-900 tracking-wide bg-white border-2 border-slate-200 hover:border-slate-800 hover:bg-slate-50 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>See Our Work</span>
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-slate-400 group-hover:text-slate-900 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
            <div
              className="mt-7 sm:mt-8 pt-2 lg:pl-14 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 sm:gap-4"
            >
              <div className="flex items-center shrink-0 -space-x-2.5 xl:-space-x-3 p-1.5">
                {testimonials.map(({ id, name }) => (
                  <div
                    key={id}
                    className="relative z-0 hover:z-30 rounded-full transition-all duration-300 cursor-pointer"
                  >
                    <img
                      className="block h-11 w-11 sm:h-12 sm:w-12 rounded-full ring-2 ring-white hover:ring-[#732bf5] hover:ring-offset-2 hover:shadow-[0_0_20px_rgba(115,43,245,0.45)] object-cover transition-all duration-300"
                      src={`/images/clients/${id}-avatar.webp`}
                      alt={name}
                      width="48"
                      height="48"
                      decoding="async"
                    />
                  </div>
                ))}
                <div
                  title="30+ Happy Businesses"
                  className="relative z-10 hover:z-30 rounded-full transition-all duration-300 cursor-pointer"
                >
                  <div className="h-11 w-11 sm:h-12 sm:w-12 rounded-full ring-2 ring-white hover:ring-[#732bf5] hover:ring-offset-2 bg-gradient-to-br from-[#732bf5] to-indigo-600 text-white font-display font-bold text-xs sm:text-sm flex items-center justify-center shadow-md hover:shadow-[0_0_20px_rgba(115,43,245,0.5)] transition-all duration-300 select-none">
                    <span>30</span>
                    <Plus className="w-3.5 h-3.5 stroke-[3] -ml-0.5" />
                  </div>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 font-medium text-center sm:text-left text-balance">
                <strong className="font-semibold text-slate-900">Trusted by 30+ Businesses</strong> for web dev & AI.
              </p>
            </div>
          </div>
          <div className="w-full relative z-10">
            <div className="relative rounded-[22px] sm:rounded-[28px] border border-slate-200/60 bg-white p-2 sm:p-3 shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
              <HeroVisual />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
