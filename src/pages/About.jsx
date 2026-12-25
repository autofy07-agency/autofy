import { useState, useRef, useEffect } from 'react'
import { m, animate, useInView } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles, Lightbulb, TrendingUp, Users, Globe, ShieldCheck, Star, Bot, IndianRupee, Scan, LayoutGrid } from 'lucide-react'
import { enter } from '../utils/enter'
import { reveal } from '../utils/reveal'
import TeamSection from '../sections/about/TeamSection'
import { eyebrowClass } from '../sections/about/eyebrow'

function AnimatedCounter({ value }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })
  const targetNumber = parseInt(value, 10)
  const suffix = value.replace(/[0-9]/g, '')
  // Starts at the real number, so the page's HTML (read by Google) never says 0.
  const [displayCount, setDisplayCount] = useState(targetNumber)

  useEffect(() => setDisplayCount(0), [])

  useEffect(() => {
    if (!isInView) return

    const controls = animate(0, targetNumber, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate(latest) {
        setDisplayCount(Math.floor(latest))
      },
    })

    return () => controls.stop()
  }, [isInView, targetNumber])

  return (
    <span ref={ref} className="inline-block tabular-nums">
      {displayCount}{suffix}
    </span>
  )
}

const advantages = [
  {
    icon: Lightbulb,
    title: 'Innovative Solutions',
    desc: 'Modern stacks, AI integrations, and creative engineering tailored to solve complex business challenges.',
    gradient: 'from-amber-400 via-orange-500 to-amber-600',
    iconBg: 'bg-gradient-to-br from-amber-400 to-orange-500 text-white',
    hoverBorder: 'hover:border-amber-300 hover:shadow-amber-500/15',
    tag: 'Cutting-Edge',
  },
  {
    icon: ShieldCheck,
    title: 'Long-term Partnership & Support',
    desc: '24/7 dedicated ongoing support, performance monitoring, continuous updates, and technical care post launch.',
    gradient: 'from-teal-400 via-emerald-500 to-indigo-500',
    iconBg: 'bg-gradient-to-br from-teal-400 to-emerald-500 text-white',
    hoverBorder: 'hover:border-teal-300 hover:shadow-teal-500/15',
    tag: '24/7 Dedicated',
  },
  {
    icon: TrendingUp,
    title: 'Results Driven',
    desc: 'Focused on high conversion rates, speed metrics, and measurable business growth for your bottom line.',
    gradient: 'from-pink-400 via-rose-500 to-purple-600',
    iconBg: 'bg-gradient-to-br from-pink-400 to-rose-500 text-white',
    hoverBorder: 'hover:border-pink-300 hover:shadow-pink-500/15',
    tag: 'Measurable ROI',
  },
  {
    icon: Users,
    title: 'Expert Team',
    desc: 'Passionate engineering leaders and UI designers dedicated to transforming ambitious ideas into flawless code.',
    gradient: 'from-blue-400 via-indigo-500 to-violet-600',
    iconBg: 'bg-gradient-to-br from-blue-400 to-indigo-500 text-white',
    hoverBorder: 'hover:border-indigo-300 hover:shadow-indigo-500/15',
    tag: 'Senior Talent',
  },
]

const heroProblemCards = [
  {
    icon: Globe,
    iconBg: 'bg-blue-50 text-blue-600 border border-blue-200/60',
    borderColor: 'border-slate-200/80 hover:border-blue-400/80',
    shadowGlow: 'hover:shadow-2xl hover:shadow-blue-500/15',
    gradient: 'from-blue-500 via-indigo-500 to-teal-400',
    gradientLight: 'from-blue-50/50 to-indigo-50/20',
    question: 'No online presence?',
    questionColor: 'text-blue-600',
    solution: 'We build stunning websites that convert visitors into paying customers.',
    cornerIcon: Scan,
  },
  {
    icon: Bot,
    iconBg: 'bg-teal-50 text-teal-600 border border-teal-200/60',
    borderColor: 'border-slate-200/80 hover:border-teal-400/80',
    shadowGlow: 'hover:shadow-2xl hover:shadow-teal-500/15',
    gradient: 'from-teal-400 via-emerald-400 to-indigo-500',
    gradientLight: 'from-teal-50/50 to-emerald-50/20',
    question: 'Wasting hours on repetitive tasks?',
    questionColor: 'text-teal-600',
    solution: 'Our AI automations handle leads, invoices, follow-ups, and content — so you don\'t have to.',
  },
  {
    icon: IndianRupee,
    iconBg: 'bg-emerald-50 text-emerald-600 border border-emerald-200/60',
    borderColor: 'border-slate-200/80 hover:border-emerald-400/80',
    shadowGlow: 'hover:shadow-2xl hover:shadow-emerald-500/15',
    gradient: 'from-emerald-400 via-teal-500 to-indigo-500',
    gradientLight: 'from-emerald-50/50 to-teal-50/20',
    question: 'Spending too much on tech?',
    questionColor: 'text-emerald-600',
    solution: 'Get enterprise-quality tools at a fraction of the cost — built specifically for growing businesses.',
  },
]

const heroStats = [
  { icon: Users, value: '30+', label: 'Happy Clients', color: 'text-indigo-600', bg: 'bg-indigo-50 border border-indigo-200/60', hoverBorder: 'hover:border-indigo-400/80 hover:ring-4 hover:ring-indigo-500/15 hover:shadow-indigo-500/10' },
  { icon: LayoutGrid, value: '20+', label: 'Websites Live', color: 'text-teal-600', bg: 'bg-teal-50 border border-teal-200/60', hoverBorder: 'hover:border-teal-400/80 hover:ring-4 hover:ring-teal-500/15 hover:shadow-teal-500/10' },
  { icon: Sparkles, value: '10+', label: 'Automations Running', color: 'text-violet-600', bg: 'bg-violet-50 border border-violet-200/60', hoverBorder: 'hover:border-violet-400/80 hover:ring-4 hover:ring-violet-500/15 hover:shadow-violet-500/10' },
  { icon: Star, value: '100%', label: 'Client Satisfaction', color: 'text-emerald-600', bg: 'bg-emerald-50 border border-emerald-200/60', hoverBorder: 'hover:border-emerald-400/80 hover:ring-4 hover:ring-emerald-500/15 hover:shadow-emerald-500/10' },
]

function AboutHero() {
  return (
    <section className="relative pt-32 sm:pt-36 pb-14 sm:pb-20 overflow-hidden bg-transparent">
      {/* Background Glow Effects */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-[320px] sm:w-[550px] h-[320px] sm:h-[550px] rounded-full bg-teal-50/70 blur-3xl animate-pulse" />
        <div className="absolute bottom-10 left-1/4 w-[280px] sm:w-[450px] h-[280px] sm:h-[450px] rounded-full bg-indigo-50/70 blur-3xl animate-pulse" style={{ animationDuration: '4s' }} />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Header Title & Subtitle */}
        <div style={enter({ from: 'translateY(25px)', duration: 0.6 })}>
          <span className={`${eyebrowClass} mb-5`}>
            ABOUT AUTOFY AGENCY
          </span>
          
          <h1 className="font-display font-extrabold text-slate-900 leading-tight mb-5" style={{ fontSize: 'clamp(30px, 5.5vw, 62px)' }}>
            A Hyderabad Web, SEO &amp; AI Agency That <span className="bg-gradient-to-r from-teal-500 via-indigo-500 to-purple-600 bg-clip-text text-transparent">Solves Business Problems.</span>
          </h1>

          <p className="text-slate-600 text-base md:text-lg leading-relaxed max-w-3xl mx-auto font-normal mb-14">
            Whether you're a small business in India or a growing global brand — we build custom websites, AI automations, and digital tools that actually <span className="text-mark">bring you more customers and save you time</span>.
          </p>
        </div>

        {/* 3 Problem-Solution Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 text-left mb-16">
          {heroProblemCards.map((card, idx) => {
            const Icon = card.icon
            const CornerIcon = card.cornerIcon
            return (
              <m.div
                key={card.question}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.15 + idx * 0.1 }}
                whileHover={{ y: -10, scale: 1.025, transition: { duration: 0.25, ease: 'easeOut' } }}
                className={`group bg-white/95 backdrop-blur-xl border ${card.borderColor} ${card.shadowGlow} rounded-[24px] shadow-sm transition-all duration-300 relative flex flex-col justify-between overflow-hidden cursor-pointer`}
              >
                {/* Top Accent Gradient Line on Hover */}
                <div className={`h-1.5 w-full bg-gradient-to-r ${card.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                {/* Subtle Background Glow on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${card.gradientLight} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none -z-10`} />

                <div className="p-7">
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-12 h-12 rounded-2xl ${card.iconBg} flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-md transition-all duration-300`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    {CornerIcon ? (
                      <div className="p-2 rounded-xl bg-slate-50 text-slate-400 border border-slate-200/50 group-hover:text-blue-600 group-hover:bg-blue-50 group-hover:rotate-90 group-hover:scale-110 transition-all duration-500">
                        <CornerIcon className="w-5 h-5" />
                      </div>
                    ) : (
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-200 group-hover:bg-teal-400 group-hover:scale-150 transition-all duration-300" />
                    )}
                  </div>

                  <span className={`${card.questionColor} font-semibold text-sm block mb-2 tracking-tight group-hover:translate-x-1 transition-transform duration-300`}>
                    {card.question}
                  </span>

                  <h2 className="font-display font-bold text-slate-900 text-lg leading-snug group-hover:text-slate-950 transition-colors">
                    {card.solution}
                  </h2>
                </div>
              </m.div>
            )
          })}
        </div>

        {/* 4 Stats Cards Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-5">
          {heroStats.map((s, idx) => {
            const Icon = s.icon
            return (
              <m.div
                key={s.label}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.35 + idx * 0.08 }}
                whileHover={{ y: -8, scale: 1.04, transition: { duration: 0.25, ease: 'easeOut' } }}
                className={`group bg-white/90 backdrop-blur-xl border border-slate-200/80 ${s.hoverBorder} rounded-[20px] sm:rounded-[22px] p-4 sm:p-6 text-center hover:shadow-xl transition-all duration-300 cursor-pointer`}
              >
                <div className={`w-12 h-12 rounded-2xl ${s.bg} flex items-center justify-center mx-auto mb-3 group-hover:-translate-y-1 transition-all duration-300`}>
                  <Icon className={s.color} />
                </div>
                <div className={`font-display font-extrabold text-3xl ${s.color} mb-1 tracking-tight transition-transform duration-300`}>
                  <AnimatedCounter value={s.value} />
                </div>
                <div className="text-slate-500 text-xs font-medium group-hover:text-slate-700 transition-colors">{s.label}</div>
              </m.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function WhyChooseUs() {
  return (
    <section className="py-24 bg-transparent relative overflow-hidden">
      {/* Background Glow Orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-teal-50/40 via-indigo-50/40 to-violet-50/30 blur-3xl rounded-full pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <m.span
            {...reveal({ y: 15 })}
            className={`${eyebrowClass} mb-3`}
          >
            OUR ADVANTAGES
          </m.span>
          <m.h2
            {...reveal({ y: 20 }, { duration: 0.5, delay: 0.1 })}
            className="font-display font-extrabold text-3xl md:text-5xl text-slate-900 leading-tight"
          >
            Why <span className="gradient-text">Choose Us</span>
          </m.h2>
          <m.p
            {...reveal({ y: 20 }, { duration: 0.5, delay: 0.2 })}
            className="text-slate-600 mt-3 text-base max-w-xl mx-auto font-normal"
          >
            Four core pillars that set us apart and make us your <span className="text-mark">dedicated long-term technology partner</span>.
          </m.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {advantages.map((item, idx) => {
            const Icon = item.icon
            return (
              <m.div
                key={item.title}
                {...reveal({ y: 24 }, { duration: 0.5, delay: idx * 0.1 })}
                whileHover={{ y: -10, scale: 1.025, transition: { duration: 0.25, ease: 'easeOut' } }}
                className={`group bg-white/95 backdrop-blur-xl border border-slate-200/80 ${item.hoverBorder} rounded-[24px] shadow-sm hover:shadow-2xl transition-all duration-300 relative flex flex-col justify-between overflow-hidden cursor-pointer`}
              >
                {/* Top Accent Gradient Line on Hover */}
                <div className={`h-1.5 w-full bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                <div className="p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className={`w-12 h-12 rounded-2xl ${item.iconBg} flex items-center justify-center shadow-md shadow-teal-500/10 group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-lg transition-all duration-300`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-200/60 group-hover:bg-teal-50 group-hover:text-teal-700 group-hover:border-teal-200 transition-all">
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-base text-slate-900 mb-2.5 group-hover:text-slate-950 transition-colors leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-slate-500 text-xs leading-relaxed font-light">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </m.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function AboutCTA() {
  return (
    <section className="py-24 bg-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)', backgroundSize: '32px 32px' }} />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] rounded-full bg-teal-600/20 blur-[80px] pointer-events-none" />
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <m.div {...reveal({ y: 24 }, { duration: 0.5 })}>
          <h2 className="font-display font-bold text-4xl text-white mb-4">Want to Work With Us?</h2>
          <p className="text-slate-400 text-base mb-8">We're selective about the projects we take on — because we're committed to doing them exceptionally well.</p>
          <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
            Start a Conversation <ArrowRight className="w-4 h-4" />
          </Link>
        </m.div>
      </div>
    </section>
  )
}

export default function About() {
  return (
    <PageTransition className="relative overflow-x-clip">
      <AboutHero />
      <WhyChooseUs />
      <TeamSection />
      <AboutCTA />
    </PageTransition>
  )
}
