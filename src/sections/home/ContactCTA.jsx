import { useEffect, useRef, useState } from 'react'
import { m } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Sparkles } from 'lucide-react'
import { reveal } from '../../utils/reveal'

const tickerItems = [
  'Cloud & DevOps', 'UI/UX', 'Logo Designing', 'Code Architecture', 'Rapid Prototyping and MVPs',
  'Digital Marketing & SEO', 'Brand Strategy', 'Visual Identity', 'AI Automations', 'Full-Stack Web Dev',
]

// Curved line on either side of the centre badge.
function Bracket({ d, className }) {
  return (
    <svg className={`w-3 sm:w-4 h-10 sm:h-14 text-white opacity-95 fill-none shrink-0 ${className}`} viewBox="0 0 20 60">
      <path d={d} stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

export default function ContactCTA() {
  const sectionRef = useRef(null)
  const [onScreen, setOnScreen] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setOnScreen(entry.isIntersecting),
      { rootMargin: '100px 0px' }
    )
    observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const animState = { animationPlayState: onScreen ? 'running' : 'paused' }

  return (
    <section ref={sectionRef} className="cv-auto py-10 sm:py-20 px-3 sm:px-6 md:px-8 lg:px-10 bg-[#f4f4f6] relative overflow-hidden">
      <div className="max-w-[1360px] mx-auto">
        {/* Floating Dark Card Container with Expanded Width */}
        <div className="bg-[#111113] rounded-[28px] sm:rounded-[40px] md:rounded-[48px] pt-10 sm:pt-20 pb-8 sm:pb-14 px-4 sm:px-10 md:px-14 text-center shadow-2xl relative overflow-hidden border border-slate-200/20">
          <m.h2
            {...reveal({ y: 20 }, { duration: 0.5 })}
            className="font-display font-medium text-xl sm:text-4xl md:text-5xl lg:text-6xl text-white tracking-tight leading-tight mb-6 sm:mb-8"
          >
            You've reached the end — now let's start something new!
          </m.h2>

          {/* Animated Let's Connect Button */}
          <m.div
            {...reveal({ y: 15 }, { duration: 0.5, delay: 0.1 })}
            className="mb-8 sm:mb-12 flex justify-center"
          >
            <div
              style={animState}
              className="animate-breathe inline-block rounded-full p-[2px] bg-gradient-to-r from-teal-400 via-indigo-500 via-purple-500 to-teal-400 shadow-[0_0_20px_rgba(45,212,191,0.35)]"
            >
              <Link
                to="/contact"
                className="inline-flex items-center gap-2.5 px-6 py-3 sm:px-9 sm:py-4 rounded-full bg-white text-slate-950 font-extrabold text-sm sm:text-base hover:bg-slate-50 transition-all duration-300 shadow-xl hover:scale-105 active:scale-95"
              >
                <Sparkles className="w-4 h-4 text-teal-600 fill-teal-600" />
                <span>Let's Connect</span>
              </Link>
            </div>
          </m.div>

          {/* Inner Ticker Box with Full Width Span */}
          <m.div
            {...reveal({ y: 24 }, { duration: 0.6, delay: 0.2 })}
            className="w-full bg-[#1a1a1e] border border-neutral-800/90 rounded-2xl sm:rounded-3xl pt-6 pb-8 sm:pt-8 sm:pb-10 px-2 sm:px-8 relative overflow-hidden shadow-xl"
          >
            <p className="text-neutral-300 font-medium text-xs sm:text-base mb-4 sm:mb-6 text-center tracking-wide">
              Trust us we are good at this :)
            </p>

            {/* Marquee Ticker Wrapper */}
            <div className="relative w-full overflow-hidden flex items-center py-2">
              {/* Left and Right Fade Gradients */}
              <div className="absolute top-0 bottom-0 left-0 w-12 sm:w-36 bg-gradient-to-r from-[#1a1a1e] to-transparent z-10 pointer-events-none" />
              <div className="absolute top-0 bottom-0 right-0 w-12 sm:w-36 bg-gradient-to-l from-[#1a1a1e] to-transparent z-10 pointer-events-none" />

              {/* Compact Center Spotlight Badge: Autofy... */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none flex items-center justify-center">
                <Bracket d="M 4 4 C 16 18, 16 42, 4 56" className="-mr-1" />

                {/* Center Dark Badge */}
                <div className="px-3.5 sm:px-7 py-1.5 sm:py-3 rounded-lg bg-[#242429]/95 border border-neutral-700/90 text-white font-semibold text-xs sm:text-base shadow-[0_0_30px_rgba(0,0,0,0.85)] backdrop-blur-md whitespace-nowrap mx-0.5 sm:mx-1 flex items-center gap-1.5 sm:gap-2.5">
                  <span className="w-1.5 sm:w-2 h-1.5 sm:h-2 bg-teal-400 rotate-45 shrink-0 shadow-[0_0_8px_#2dd4bf]" />
                  <span className="tracking-wide">Autofy Agency...</span>
                </div>

                <Bracket d="M 16 4 C 4 18, 4 42, 16 56" className="-ml-1" />
              </div>

              {/* Dense Left-to-Right Scrolling Ticker with compact spacing */}
              <div
                style={animState}
                className="animate-ticker flex items-center gap-2.5 sm:gap-4 w-max"
              >
                {[...tickerItems, ...tickerItems, ...tickerItems].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full border border-neutral-800/90 bg-neutral-900/80 text-neutral-300 text-[11px] sm:text-sm font-medium whitespace-nowrap shrink-0 hover:border-neutral-700 hover:text-white transition-all shadow-sm"
                  >
                    <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full border border-neutral-600 flex items-center justify-center shrink-0">
                      <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-neutral-400" />
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  )
}
