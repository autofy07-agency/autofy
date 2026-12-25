import { useState, useRef, useEffect } from 'react'
import { m, useInView, useScroll, useSpring, useTransform } from 'framer-motion'
import { ClipboardList, Lightbulb, Rocket, TrendingUp, Code, Clock, Infinity as InfinityIcon } from 'lucide-react'
import { reveal } from '../../utils/reveal'

const processSteps = [
  {
    title: 'Discovery & Scoping',
    subtitle: '1–2 days',
    desc: 'We begin with a focused intake session — mapping your goals, existing stack, user flows, and success metrics to define a clear project scope.',
    icon: ClipboardList,
    note: 'Scroll to explore',
    lineColor: '#2dd4bf',
  },
  {
    title: 'Strategy & Architecture',
    subtitle: '2–4 days',
    desc: 'Our engineers design the technical blueprint — choosing the right stack, API integrations, and scalability patterns before a line of code is written.',
    icon: Lightbulb,
    note: 'Ideas take shape',
    lineColor: '#6366f1',
  },
  {
    title: 'Development & Iteration',
    subtitle: '1–3 weeks',
    desc: 'We bring the design to life with clean, scalable code — keeping you in the loop with regular updates and demos.',
    icon: Code,
    note: 'Built with precision',
    lineColor: '#2dd4bf',
  },
  {
    title: 'Testing & Launch',
    subtitle: '3–5 days',
    desc: 'We rigorously test for performance, security, and edge cases before launching — ensuring a smooth and reliable release.',
    icon: Rocket,
    note: 'Ready for impact',
    lineColor: '#8b5cf6',
  },
  {
    title: 'Support & Growth',
    subtitle: 'Ongoing',
    desc: "Our partnership doesn't end at launch. We provide ongoing support, monitor performance, and help you scale further.",
    icon: TrendingUp,
    note: 'Grow together',
    lineColor: '#14b8a6',
  },
]

// Scroll progress at which each step lights up.
const STEP_THRESHOLDS = [0, 0.18, 0.38, 0.58, 0.78]
const SIGHT_LINE_SPRING = { stiffness: 350, damping: 35 }

// Card fade/scale/slide plus its connector line, tied to a slice of the scroll.
function useStepAnimation(progress, start, end) {
  const range = [start, end]
  const line = useTransform(progress, range, [0, 1])
  return {
    opacity: useTransform(progress, range, [0.35, 1]),
    scale: useTransform(progress, range, [0.92, 1]),
    y: useTransform(progress, range, [25, 0]),
    sightLine: useSpring(line, SIGHT_LINE_SPRING),
  }
}

// The vertical line behind the steps, drawn several times to build the glow.
const beam = { x1: 70, y1: 30, x2: 70, y2: 970 }

// Steps alternate: teal cards on the left, indigo cards on the right.
const tones = {
  teal: {
    activeCard: 'border-teal-400/90 shadow-[0_10px_30px_rgba(20,184,166,0.2)] ring-2 ring-teal-400/30',
    idleCard: 'border-teal-100/90 hover:border-teal-300',
    activeNumber: 'text-teal-500 drop-shadow-[0_0_10px_rgba(45,212,191,0.6)]',
    idleNumber: 'text-teal-300/80 group-hover:text-teal-400',
    icon: 'bg-teal-50 text-teal-600',
    activeIcon: 'ring-teal-400/40',
    activeTitle: 'text-teal-700',
    hoverTitle: 'group-hover:text-teal-600',
    tag: 'bg-teal-50 text-teal-800 border-teal-200/60',
    pulse: 'bg-teal-400',
    activeNode: 'border-teal-400 text-teal-600 shadow-[0_0_20px_rgba(20,184,166,0.85)] ring-teal-400/40',
    idleNode: 'border-teal-200',
    activeNodeIcon: 'text-teal-600 scale-110 drop-shadow-[0_0_8px_rgba(20,184,166,0.9)]',
  },
  indigo: {
    activeCard: 'border-indigo-400/90 shadow-[0_10px_30px_rgba(99,102,241,0.2)] ring-2 ring-indigo-400/30',
    idleCard: 'border-indigo-100/90 hover:border-indigo-300',
    activeNumber: 'text-indigo-500 drop-shadow-[0_0_10px_rgba(99,102,241,0.6)]',
    idleNumber: 'text-indigo-300/80 group-hover:text-indigo-400',
    icon: 'bg-indigo-50 text-indigo-600',
    activeIcon: 'ring-indigo-400/40',
    activeTitle: 'text-indigo-700',
    hoverTitle: 'group-hover:text-indigo-600',
    tag: 'bg-indigo-50 text-indigo-800 border-indigo-200/60',
    pulse: 'bg-indigo-400',
    activeNode: 'border-indigo-400 text-indigo-600 shadow-[0_0_20px_rgba(99,102,241,0.85)] ring-indigo-400/40',
    idleNode: 'border-indigo-200',
    activeNodeIcon: 'text-indigo-600 scale-110 drop-shadow-[0_0_8px_rgba(99,102,241,0.9)]',
  },
}

function StepCard({ step, number, isLeft, isActive, tone, style }) {
  const TagIcon = step.subtitle === 'Ongoing' ? InfinityIcon : Clock
  return (
    <m.div
      style={style}
      className={`bg-white/95 backdrop-blur-xl rounded-[16px] sm:rounded-[24px] p-3 sm:p-5 md:p-6 transition-all duration-500 relative group overflow-hidden ${
        isActive ? `${tone.activeCard} scale-[1.01]` : `border ${tone.idleCard}`
      }`}
    >
      {/* Number on the outside, icon next to the timeline (mirrored on the right). */}
      <div className={`flex items-center justify-between mb-1.5 sm:mb-3 ${isLeft ? '' : 'flex-row-reverse'}`}>
        <span className={`font-display font-black text-xl sm:text-3xl md:text-4xl transition-all duration-500 select-none tracking-tighter ${
          isActive ? `${tone.activeNumber} scale-105 opacity-100` : tone.idleNumber
        }`}>
          {number}
        </span>
        <div className={`w-7 h-7 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl ${tone.icon} flex items-center justify-center font-bold border transition-all duration-500 ${
          isActive ? `ring-2 ${tone.activeIcon} shadow-sm rotate-3 scale-105` : ''
        }`}>
          <step.icon className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
        </div>
      </div>

      <h3 className={`font-display font-bold text-xs sm:text-base md:text-xl mb-1 sm:mb-2 leading-snug transition-colors ${
        isActive ? tone.activeTitle : `text-slate-900 ${tone.hoverTitle}`
      }`}>
        {step.title}
      </h3>

      <p className="text-slate-500 text-[10px] sm:text-xs md:text-sm leading-tight sm:leading-relaxed mb-2 sm:mb-4 font-normal line-clamp-2 md:line-clamp-none">
        {step.desc}
      </p>

      <div className="flex items-center justify-start gap-1">
        <span className={`inline-flex items-center gap-1 px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-[9px] sm:text-[11px] font-semibold ${tone.tag} border`}>
          <TagIcon className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
          {step.subtitle}
        </span>
      </div>
    </m.div>
  )
}

// Handwritten note with an arrow, opposite each card.
function StepNote({ children, isLeft }) {
  return (
    <div className={`hidden lg:flex flex-col ${isLeft ? 'items-end pr-6' : 'items-start pl-6'}`}>
      <span className="font-serif italic text-slate-400/90 text-sm tracking-wide select-none">{children}</span>
      <svg className="w-10 h-10 text-slate-300 stroke-current fill-none mt-1" viewBox="0 0 50 50" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d={isLeft ? 'M 35 10 C 25 15, 20 25, 25 38' : 'M 15 10 C 25 15, 30 25, 25 38'} />
        <path d={isLeft ? 'M 18 30 L 25 38 L 32 32' : 'M 18 32 L 25 38 L 30 30'} />
      </svg>
    </div>
  )
}

// Pinned timeline: steps light up one by one while scrolling.
export default function ProcessTimeline() {
  const processRef = useRef(null)
  const { scrollYProgress: processProgress } = useScroll({
    target: processRef,
    offset: ['start 60%', 'end 85%']
  })
  const pathLength = useSpring(processProgress, { stiffness: 350, damping: 35, restDelta: 0.0001 })
  const stepAnimations = [
    useStepAnimation(processProgress, 0, 0.15),
    useStepAnimation(processProgress, 0.15, 0.35),
    useStepAnimation(processProgress, 0.35, 0.55),
    useStepAnimation(processProgress, 0.55, 0.75),
    useStepAnimation(processProgress, 0.75, 0.95),
  ]
  const orbTop = useTransform(pathLength, [0, 1], ['10%', '90%'])

  // The glow around each lit step loops only while the section is on screen.
  const processInView = useInView(processRef, { margin: '100px' })

  // How many steps are lit up. Re-renders only when the number changes.
  const [activeCount, setActiveCount] = useState(1)

  useEffect(
    () =>
      processProgress.on('change', (v) => {
        setActiveCount(STEP_THRESHOLDS.filter((threshold) => v >= threshold).length)
      }),
    [processProgress]
  )

  return (
    <section ref={processRef} className="relative h-[300vh] bg-transparent border-t border-slate-100/80">
      
      {/* Pinned Sticky Viewport Container */}
      <div className="sticky top-12 md:top-16 min-h-[100dvh] sm:min-h-[90vh] flex flex-col justify-center overflow-hidden pt-4 pb-20 sm:py-6">
        
        {/* Ambient Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] sm:w-[850px] h-[360px] sm:h-[850px] bg-gradient-to-tr from-teal-100/30 via-violet-100/30 to-indigo-100/20 blur-3xl rounded-full pointer-events-none -z-10" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative w-full">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-5 sm:mb-8 md:mb-12 relative">
            <m.div
              {...reveal({ y: 15 })}
              className="inline-block px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 font-semibold text-xs tracking-widest uppercase mb-3"
            >
              OUR PROCESS
            </m.div>
            <m.h2
              {...reveal({ y: 20 }, { duration: 0.5, delay: 0.1 })}
              className="font-display font-bold text-3xl md:text-5xl text-slate-900 leading-tight mb-2"
            >
              From Idea <span className="gradient-text">to Life</span>
            </m.h2>
            <m.p
              {...reveal({ y: 20 }, { duration: 0.5, delay: 0.2 })}
              className="text-slate-600 text-sm md:text-base font-normal leading-relaxed"
            >
              A transparent five-stage process built for <span className="text-mark">speed, quality, and zero surprises</span>.
            </m.p>
          </div>

          {/* Timeline Wrapper */}
          <div className="relative max-w-5xl mx-auto">

            {/* Desktop & Mobile Center Straight Ribbon Overlay (Spans entire 5-step timeline height) */}
            <div className="block absolute top-0 bottom-0 left-[calc(50%-35px)] sm:left-[calc(50%-50px)] md:left-[calc(50%-70px)] w-[70px] sm:w-[100px] md:w-[140px] pointer-events-none z-0">
              <svg
                className="w-full h-full overflow-visible"
                viewBox="0 0 140 1000"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="services-straight-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#2dd4bf" />
                    <stop offset="25%" stopColor="#6366f1" />
                    <stop offset="50%" stopColor="#2dd4bf" />
                    <stop offset="75%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#14b8a6" />
                  </linearGradient>
                </defs>

                {/* 100% Clearly Visible Baseline Continuous Solid Track */}
                <line
                  {...beam}
                  stroke="#94a3b8"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <line
                  {...beam}
                  stroke="url(#services-straight-gradient)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  opacity="0.6"
                />

                {/* Intermittent Connection Dots - Clear & High Contrast */}
                {[200, 400, 600, 800].map((cy) => (
                  <circle key={cy} cx="70" cy={cy} r="4.5" fill="#64748b" />
                ))}

                {/* Horizontal Sight Lines Drawing Smoothly from Central Node to Card as Scroll Arrives */}
                {processSteps.map((step, idx) => (
                  <m.path
                    key={step.title}
                    d={`M 70 ${100 + idx * 200} L ${idx % 2 ? 140 : 0} ${100 + idx * 200}`}
                    fill="none"
                    stroke={step.lineColor}
                    strokeWidth="3.5"
                    strokeDasharray="5 5"
                    style={{ pathLength: stepAnimations[idx].sightLine, filter: `drop-shadow(0 0 12px ${step.lineColor})` }}
                  />
                ))}

                {/* Outer Glowing Tube (Active Scroll Beam Overlay) */}
                <m.line
                  {...beam}
                  stroke="url(#services-straight-gradient)"
                  strokeWidth="16"
                  strokeLinecap="round"
                  opacity="0.35"
                  style={{ pathLength }}
                  className="drop-shadow-[0_0_24px_rgba(20,184,166,0.95)]"
                />

                {/* Main Animated Central Solid Laser Beam */}
                <m.line
                  {...beam}
                  stroke="url(#services-straight-gradient)"
                  strokeWidth="6"
                  strokeLinecap="round"
                  style={{ pathLength }}
                  className="drop-shadow-[0_0_18px_rgba(20,184,166,0.9)]"
                />

                {/* Inner White Core Energy Line */}
                <m.line
                  {...beam}
                  stroke="#ffffff"
                  strokeWidth="3"
                  strokeDasharray="6 12"
                  style={{ pathLength }}
                />
              </svg>

              {/* Traveling Neon Energy Head Orb (Perfect distortion-free circle moving smoothly step-to-step) */}
              <m.div
                style={{
                  top: orbTop,
                }}
                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-teal-400/40 flex items-center justify-center pointer-events-none z-30 shadow-[0_0_22px_#2dd4bf]"
              >
                <div className="w-4 h-4 rounded-full bg-teal-300 shadow-[0_0_14px_#2dd4bf] flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-white shadow-[0_0_10px_#ffffff]" />
                </div>
              </m.div>
            </div>

            {/* 5-Step Process Rows */}
            <div className="space-y-2.5 sm:space-y-4 md:space-y-6">
              {processSteps.map((step, idx) => {
                const isLeft = idx % 2 === 0
                const isActive = idx < activeCount
                const tone = isLeft ? tones.teal : tones.indigo
                const { opacity, scale, y } = stepAnimations[idx]
                const card = (
                  <StepCard step={step} number={`0${idx + 1}`} isLeft={isLeft} isActive={isActive} tone={tone} style={{ opacity, scale, y }} />
                )
                const note = <StepNote isLeft={!isLeft}>{step.note}</StepNote>

                return (
                  // [left slot | center node (60px-140px) | right slot]
                  <div
                    key={step.title}
                    className="relative z-10 grid grid-cols-[1fr_60px_1fr] sm:grid-cols-[1fr_100px_1fr] md:grid-cols-[1fr_140px_1fr] gap-1.5 sm:gap-4 md:gap-0 items-center"
                  >
                    <div>{isLeft ? card : note}</div>

                    <div className="flex flex-col items-center justify-center relative min-h-[90px] sm:min-h-[120px]">
                      <m.div style={{ opacity, scale }} className="relative z-20">
                        <m.div
                          animate={isActive && processInView ? { scale: [1, 1.35, 1], opacity: [0.8, 0.2, 0.8] } : { scale: 1, opacity: 0.3 }}
                          transition={{ duration: 1.8, repeat: isActive && processInView ? Infinity : 0 }}
                          className={`absolute inset-0 rounded-full ${tone.pulse} -z-10`}
                        />
                        <div className={`w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-white transition-all duration-500 flex items-center justify-center font-bold ${
                          isActive
                            ? `scale-110 sm:scale-125 border-2 ring-2 sm:ring-4 ${tone.activeNode}`
                            : `border sm:border-2 text-slate-400 ${tone.idleNode}`
                        }`}>
                          <step.icon className={`w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 transition-all duration-500 ${isActive ? tone.activeNodeIcon : 'text-slate-400'}`} />
                        </div>
                      </m.div>
                    </div>

                    <div>{isLeft ? note : card}</div>
                  </div>
                )
              })}
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}
