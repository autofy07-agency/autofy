import { useRef } from 'react'
import { m, useScroll } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { reveal } from '../../utils/reveal'
import CurvedRoad from './CurvedRoad'
import ProcessRoad from './ProcessRoad'

export default function HowItWorks() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 85%', 'end 85%'],
  })

  return (
    <section
      ref={sectionRef}
      className="py-16 sm:py-24 bg-white/90 border-t border-slate-100 relative overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[33%_67%] gap-10 lg:gap-6 items-start">
          {/* Left Column: Sticky Editorial Header + CTA Pill */}
          <div className="lg:sticky lg:top-28 flex flex-col justify-between lg:min-h-[540px] pt-2">
            <div>
              <m.span
                {...reveal({ y: 10 }, { duration: 0.35 })}
                className="inline-block text-slate-400 font-medium text-xs sm:text-sm tracking-wide mb-4 sm:mb-6"
              >
                #ourprocess
              </m.span>

              <m.h2
                {...reveal({ y: 16 }, { duration: 0.45, ease: 'easeOut' })}
                className="font-display font-extrabold text-[#111633] leading-[1.06] tracking-tight mb-5"
                style={{ fontSize: 'clamp(34px, 4.1vw, 54px)' }}
              >
                <m.span
                  {...reveal({ x: -12 }, { duration: 0.4, delay: 0.08 })}
                  className="block text-[#2b3ff2]"
                >
                  5 Steps
                </m.span>
                <m.span
                  {...reveal({ y: 10 }, { duration: 0.4, delay: 0.16 })}
                  className="block"
                >
                  to Bring Your
                </m.span>
                <m.span
                  {...reveal({ y: 10 }, { duration: 0.4, delay: 0.24 })}
                  className="block"
                >
                  Vision to Life
                </m.span>
              </m.h2>

              <m.p
                {...reveal({ y: 12 }, { duration: 0.45, delay: 0.28 })}
                className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-sm font-normal"
              >
                A simple roadmap to help you <span className="text-mark">plan, build, and launch faster</span> every day with{' '}
                <span className="text-[#2b3ff2] font-semibold">Autofy Agency</span>.
              </m.p>
            </div>

            <m.div
              {...reveal({ y: 14 }, { duration: 0.4, delay: 0.32 })}
              className="mt-8 lg:mt-14"
            >
              <Link
                to="/contact"
                className="group inline-flex items-center gap-3.5 bg-[#f1f3ff] hover:bg-[#e6eaff] border border-[#dce1ff] rounded-2xl px-4 py-3 pr-6 transition-all duration-300 hover:shadow-md"
              >
                <span className="w-9 h-9 rounded-full bg-[#2b3ff2] text-white flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:translate-x-0.5">
                  <ArrowRight className="w-4 h-4" />
                </span>
                <span className="text-left">
                  <span className="block text-xs sm:text-sm font-semibold text-[#111633] leading-snug">
                    One clear system.
                  </span>
                  <span className="block text-xs sm:text-sm font-medium text-slate-600 leading-snug">
                    Start your journey today.
                  </span>
                </span>
              </Link>
            </m.div>
          </div>

          {/* Large screens get the winding road, smaller ones the straight road */}
          <CurvedRoad scrollProgress={scrollYProgress} />
          <ProcessRoad />
        </div>
      </div>
    </section>
  )
}
