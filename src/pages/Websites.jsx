import { useState } from 'react'
import { m } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import { enter } from '../utils/enter'
import { reveal } from '../utils/reveal'
import { Link } from 'react-router-dom'
import LazyVideo from '../components/LazyVideo'
import { projects } from '../data/projects'
import { ExternalLink, ArrowRight, Sparkles, Star, Plus, Rocket, MessageSquare, Layers, Building2, Newspaper } from 'lucide-react'

const categories = ['All', 'Websites', 'SaaS Platforms', 'E-Commerce']

const automations = [
  {
    icon: MessageSquare,
    title: 'WhatsApp Chatbot',
    tag: '24/7 Support',
    desc: 'Auto-replies to leads, shares brochures, and books client calls directly inside WhatsApp.',
    accentBg: 'bg-emerald-50 border-emerald-200/80 text-emerald-600',
    pill: 'bg-emerald-50 text-emerald-700 border-emerald-200/70',
    hoverBorder: 'hover:border-emerald-300',
  },
  {
    icon: Layers,
    title: 'Instagram Carousel Auto Poster',
    tag: 'Auto Social',
    desc: 'Designs branded multi-slide carousels and publishes them automatically on schedule.',
    accentBg: 'bg-pink-50 border-pink-200/80 text-pink-600',
    pill: 'bg-pink-50 text-pink-700 border-pink-200/70',
    hoverBorder: 'hover:border-pink-300',
  },
  {
    icon: Building2,
    title: 'Real Estate Price Estimation Bot',
    tag: 'Smart Valuation',
    desc: 'Calculates instant property estimates from area, sq.ft, amenities, and live market data.',
    accentBg: 'bg-indigo-50 border-indigo-200/80 text-indigo-600',
    pill: 'bg-indigo-50 text-indigo-700 border-indigo-200/70',
    hoverBorder: 'hover:border-indigo-300',
  },
  {
    icon: Newspaper,
    title: 'Daily AI Update News',
    tag: 'Daily Digest',
    desc: 'Curates top AI breakthroughs every morning and sends crisp summaries to your team.',
    accentBg: 'bg-teal-50 border-teal-200/80 text-teal-600',
    pill: 'bg-teal-50 text-teal-700 border-teal-200/70',
    hoverBorder: 'hover:border-teal-300',
  },
]

// Motion shared by every card in the grid; `layout` slides cards to their new
// place when the filter changes.
const cardMotion = (delay) => ({
  initial: { opacity: 0, y: 20, scale: 0.96 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { duration: 0.35, delay },
  whileHover: { y: -8, transition: { type: 'spring', stiffness: 320, damping: 24 } },
})

const actionClass =
  'inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-50 border border-teal-200 text-teal-700 text-xs font-bold hover:bg-teal-600 hover:text-white hover:border-teal-600 transition-all duration-300 group/btn'

function ProjectVideoCard({ project, idx }) {
  return (
    <m.div
      {...cardMotion(Math.min(idx * 0.04, 0.25))}
      className="group relative bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-[0_22px_50px_rgba(13,148,136,0.16)] hover:border-teal-300 transition-all duration-300 flex flex-col"
    >
      {/* Top Accent Gradient Line on Hover */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-400 via-indigo-500 to-teal-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20" />

      {/* Auto-Playing Video Preview Banner */}
      <div className="relative h-56 overflow-hidden bg-slate-900">
        <LazyVideo
          name={project.video}
          label={`${project.title} website preview`}
          className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />

        <span className="absolute top-4 left-4 z-10 bg-white/95 backdrop-blur-md border border-slate-200 text-slate-800 text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm">
          {project.category}
        </span>

        <span className="absolute top-4 right-4 z-10 bg-slate-900/90 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-sm flex items-center gap-1">
          <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
          {project.metrics}
        </span>
      </div>

      {/* Card Content */}
      <div className="p-7 flex-1 flex flex-col justify-between">
        <div>
          <h2 className="font-display font-bold text-xl text-slate-900 mb-2.5 group-hover:text-teal-600 transition-colors">
            {project.title}
          </h2>
          <p className="text-slate-500 text-sm leading-relaxed mb-6 font-light">
            {project.description}
          </p>
        </div>

        <div>
          <div className="flex items-center justify-between gap-3 pt-2">
            {project.url ? (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className={actionClass}
              >
                <span>View Website</span>
                <ExternalLink className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
              </a>
            ) : (
              <Link
                to="/contact"
                className={actionClass}
              >
                <span>Request Demo</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
              </Link>
            )}

            <Link
              to="/contact"
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors group/link"
            >
              <span>Build Similar</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </m.div>
  )
}

function YourBrandCard() {
  return (
    <m.div
      {...cardMotion(0)}
      className="group relative rounded-3xl overflow-hidden border-2 border-dashed border-teal-300/80 bg-gradient-to-br from-teal-50/70 via-white to-indigo-50/70 shadow-sm hover:shadow-[0_22px_50px_rgba(13,148,136,0.16)] hover:border-teal-500 transition-all duration-300 flex flex-col justify-between p-6"
    >
      {/* Top Empty Brand Placeholder Box */}
      <div className="relative h-48 rounded-2xl border border-dashed border-slate-300/90 bg-white/85 backdrop-blur-sm flex flex-col items-center justify-center text-center p-5 mb-5 overflow-hidden">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-semibold mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Open Slot
        </span>
        <div className="w-12 h-12 rounded-2xl bg-teal-50 border border-teal-200 text-teal-600 flex items-center justify-center mb-3 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
          <Plus className="w-6 h-6" />
        </div>
        <span className="font-display font-bold text-lg text-slate-900">
          Your Brand Here
        </span>
      </div>

      {/* Card Copy & Direct Contact Action */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h2 className="font-display font-bold text-xl text-slate-900 mb-2 group-hover:text-teal-700 transition-colors">
            Claim This Spot Next
          </h2>
          <p className="text-slate-500 text-sm leading-relaxed mb-6 font-light">
            Our build slots fill fast — move quickly and let us launch your custom website, SaaS, or AI platform.
          </p>
        </div>

        <div className="pt-2">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 hover:bg-teal-600 text-white text-xs font-bold shadow-sm hover:shadow-md transition-all duration-300 group/cta"
          >
            <Rocket className="w-3.5 h-3.5 transition-transform duration-300 group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5" />
            <span>Start a Project</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/cta:translate-x-1" />
          </Link>
        </div>
      </div>
    </m.div>
  )
}

export default function Websites() {
  const [activeTab, setActiveTab] = useState('All')
  const [showAll, setShowAll] = useState(false)

  const filteredProjects =
    activeTab === 'All' ? projects : projects.filter((p) => p.category === activeTab)

  const displayedProjects = showAll ? filteredProjects : filteredProjects.slice(0, 6)
  const hasMore = filteredProjects.length > 6

  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="relative pt-28 sm:pt-36 pb-14 sm:pb-20 overflow-hidden bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div style={enter({ from: 'translateY(30px)', duration: 0.6 })}>
            <span className="inline-flex items-center gap-2 bg-teal-50 border border-teal-200 text-teal-700 text-xs font-semibold px-4 py-1.5 rounded-full mb-6">
              <Sparkles className="w-3.5 h-3.5 text-teal-500 animate-pulse" />
              Our Portfolio & Case Studies
            </span>
            <h1 className="font-display font-bold text-slate-900 leading-tight mb-6" style={{ fontSize: 'clamp(30px, 5vw, 64px)' }}>
              Website Development <span className="gradient-text">Portfolio</span>
            </h1>
            <p className="text-slate-600 text-base md:text-lg leading-relaxed max-w-2xl mx-auto font-normal mb-10">
              Websites, e-commerce stores and software we&apos;ve built for businesses in Hyderabad and beyond — engineered for <span className="text-mark">speed, conversion, and scale</span>.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2.5 max-w-3xl mx-auto mb-14">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={activeTab === cat}
                onClick={() => {
                  setActiveTab(cat)
                  setShowAll(false)
                }}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  activeTab === cat
                    ? 'bg-slate-900 text-white shadow-md scale-105'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-400 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* 3-Column Projects Grid (6 initially + Your Brand Here) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 text-left">
            {displayedProjects.map((project, idx) => (
              <ProjectVideoCard key={`${activeTab}-${project.title}`} project={project} idx={idx} />
            ))}
            <YourBrandCard key="your-brand-here" />
          </div>

          {/* More Websites Toggle Button */}
          {hasMore && (
            <div className="mt-12 text-center">
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-slate-900 hover:bg-teal-600 text-white font-semibold text-sm shadow-md hover:shadow-xl hover:scale-[1.03] active:scale-[0.98] transition-all duration-300"
              >
                <span>{showAll ? 'Show Less' : 'More Websites'}</span>
                <ArrowRight className={`w-4 h-4 transition-transform duration-300 ${showAll ? '-rotate-90' : ''}`} />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Small AI Automations & Bots Showcase */}
      <section className="py-16 sm:py-20 bg-white/70 border-t border-slate-100 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <span className="inline-flex items-center gap-1.5 text-teal-600 font-semibold text-xs tracking-wider uppercase mb-2.5">
              <Sparkles className="w-3.5 h-3.5" />
              Mini Automations & Bots
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 leading-tight">
              Smart Automations <span className="gradient-text">We Build</span>
            </h2>
            <p className="text-slate-600 mt-3 text-sm sm:text-base font-normal">
              Lightweight bots and daily workflows running quietly in the background to <span className="text-mark">save hours every week</span>.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {automations.map((bot, idx) => {
              const Icon = bot.icon
              return (
                <m.div
                  key={bot.title}
                  {...reveal({ y: 18 }, { duration: 0.4, delay: idx * 0.06 })}
                  whileHover={{ y: -6, transition: { type: 'spring', stiffness: 320, damping: 24 } }}
                  className={`group bg-white rounded-2xl border border-slate-200/80 ${bot.hoverBorder} p-5 hover:shadow-[0_16px_36px_rgba(13,148,136,0.12)] transition-all duration-300 flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 ${bot.accentBg}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className={`inline-flex items-center gap-1.5 text-[10px] font-semibold px-2.5 py-1 rounded-full border ${bot.pill}`}>
                        <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                        {bot.tag}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-base text-slate-900 mb-1.5 group-hover:text-teal-700 transition-colors leading-snug">
                      {bot.title}
                    </h3>
                    <p className="text-slate-500 text-xs leading-relaxed font-light mb-4">
                      {bot.desc}
                    </p>
                  </div>

                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-teal-600 hover:text-teal-700 transition-colors group/link pt-2 border-t border-slate-100"
                  >
                    <span>Get This Automation</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1" />
                  </Link>
                </m.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)', backgroundSize: '32px 32px' }} />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <span className="text-teal-400 font-semibold text-xs tracking-wider uppercase mb-3 block">Custom Built For You</span>
          <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">
            Need a Premium Website or Custom SaaS Platform?
          </h2>
          <p className="text-slate-400 text-base mb-8 max-w-2xl mx-auto font-light">
            We build modern digital platforms tailored to your business goals. Book a free consultation call to discuss your scope.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-slate-900 font-semibold text-base hover:bg-slate-100 shadow-lg hover:scale-105 transition-all"
          >
            <span>Start Your Project</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </PageTransition>
  )
}
