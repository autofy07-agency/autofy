import { useRef } from 'react'
import { m, useScroll, useTransform } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { services } from '../data/services'
import { enter } from '../utils/enter'
import { reveal } from '../utils/reveal'
import ServiceStackCard from '../sections/services/ServiceStackCard'
import ProcessTimeline from '../sections/services/ProcessTimeline'

export default function Services() {
  const heroRef = useRef(null)
  const cardsStackRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  })
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -100])

  const { scrollYProgress: stackProgress } = useScroll({
    target: cardsStackRef,
    offset: ['start 120px', 'end end']
  })

  return (
    <PageTransition>

      {/* Hero */}
      <section ref={heroRef} className="relative pt-28 sm:pt-36 pb-12 sm:pb-20 overflow-hidden bg-transparent">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-teal-50/60 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-indigo-50/60 blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <m.div
            style={{ y: titleY, ...enter({ duration: 0.3, ease: 'cubic-bezier(0.25, 0.1, 0.35, 1)' }) }}
            className="text-center mb-6"
          >
            <span
              style={enter({ from: 'translateY(20px)', duration: 0.5, delay: 0.1, ease: 'ease-out' })}
              className="text-teal-600 font-semibold text-xs tracking-wider uppercase mb-4 block"
            >
              What We Offer
            </span>
            <h1
              className="font-display font-bold leading-tight mb-5 text-slate-900"
              style={{
                fontSize: 'clamp(36px, 5vw, 64px)',
                ...enter({ from: 'translateY(40px)', duration: 0.75, delay: 0.25, ease: 'cubic-bezier(0.215, 0.61, 0.355, 1)' }),
              }}
            >
              Web Development, SEO &amp; AI Automation <span className="gradient-text">Services in Hyderabad</span>
            </h1>
            <p
              style={enter({ from: 'translateY(30px)', duration: 0.6, delay: 0.4, ease: 'ease-out' })}
              className="text-slate-600 text-lg max-w-2xl mx-auto leading-relaxed font-normal"
            >
              Custom web development, local SEO, digital marketing, and AI automation in Hyderabad — built to <span className="text-mark">grow your business online</span>.
            </p>
            <nav
              aria-label="Our services"
              style={enter({ from: 'translateY(20px)', duration: 0.5, delay: 0.55 })}
              className="mt-7 flex flex-wrap justify-center gap-2.5"
            >
              {services.map((svc) => (
                <Link
                  key={svc.slug}
                  to={`/services/${svc.slug}`}
                  className="px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-700 text-xs sm:text-sm font-semibold hover:border-teal-400 hover:text-teal-700 transition-colors"
                >
                  {svc.navLabel}
                </Link>
              ))}
            </nav>
          </m.div>
        </div>
      </section>

      {/* Services Sticky Stacking Cards (Video Style) */}
      <section ref={cardsStackRef} className="pb-24 bg-transparent relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {services.map((service, idx) => (
            <ServiceStackCard
              key={service.title}
              service={service}
              idx={idx}
              total={services.length}
              progress={stackProgress}
            />
          ))}
        </div>
      </section>

      <ProcessTimeline />

      {/* CTA */}
      <section className="py-24 bg-transparent">
        <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
          <m.div {...reveal({ y: 20 }, { duration: 0.5 })}>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-slate-900 mb-4">Not sure which service is right for you?</h2>
            <p className="text-slate-600 mb-8 text-base font-normal">Book a <span className="text-mark">free 30-minute discovery call</span>. We'll assess your needs and recommend the best path forward.</p>
            <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
              Book a Free Consultation <ArrowRight className="w-4 h-4" />
            </Link>
          </m.div>
        </div>
      </section>
    </PageTransition>
  )
}
