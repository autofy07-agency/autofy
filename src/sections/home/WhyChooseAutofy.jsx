import { m } from 'framer-motion'
import { Bot, Globe, TrendingUp } from 'lucide-react'
import { reveal } from '../../utils/reveal'

const outcomes = [
  {
    title: 'Built to convert',
    desc: 'Fast, SEO-ready websites that turn visitors into enquiries.',
    icon: Globe,
    iconClass: 'bg-sky-100 text-sky-700',
    image: 'maheshraj-jewellery',
    alt: 'Maheshraj Jewellery website built by Autofy Agency',
    focus: 'object-right',
  },
  {
    title: 'Powered by AI',
    desc: 'Smart automations that take repetitive work off your team.',
    icon: Bot,
    iconClass: 'bg-violet-100 text-violet-700',
    image: 'service-ai-automation',
    alt: 'AI automation connecting WhatsApp, email and other channels',
    focus: 'object-center',
  },
  {
    title: 'Partners for growth',
    desc: 'Clear pricing, weekly demos and support after launch.',
    icon: TrendingUp,
    iconClass: 'bg-orange-100 text-orange-700',
    image: 'service-growth',
    alt: 'Growth chart rising step by step',
    focus: 'object-center',
  },
]

const LOOP_ARROW_PATH =
  'M 20 4 C 18 32, 42 52, 66 44 C 84 38, 84 18, 68 20 C 54 22, 56 44, 82 54 C 108 64, 140 64, 168 62'

function DottedLoopArrow({ flipped, id }) {
  return (
    <div
      className={`my-2 sm:my-3 flex ${
        flipped ? 'justify-end pr-6 sm:pr-14 md:pr-[16%]' : 'justify-start pl-6 sm:pl-14 md:pl-[16%]'
      }`}
    >
      <svg
        viewBox="0 0 180 76"
        fill="none"
        className="w-28 sm:w-40 md:w-44 h-auto overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <mask id={`loop-arrow-mask-${id}`}>
            <m.path
              d={LOOP_ARROW_PATH}
              stroke="#ffffff"
              strokeWidth="8"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.85, ease: 'easeInOut' }}
            />
          </mask>
        </defs>

        <g transform={flipped ? 'translate(180, 0) scale(-1, 1)' : undefined}>
          <path
            d={LOOP_ARROW_PATH}
            stroke="#334155"
            strokeWidth="1.8"
            strokeDasharray="4.5 4.5"
            strokeLinecap="round"
            mask={`url(#loop-arrow-mask-${id})`}
          />
          <m.path
            d="M 160 56 L 170 62 L 160 68"
            stroke="#334155"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            {...reveal({ scale: 0.7 }, { duration: 0.25, delay: 0.72 }, '-30px')}
          />
        </g>
      </svg>
    </div>
  )
}

export default function WhyChooseAutofy() {
  return (
    <section className="cv-auto py-24 sm:py-28 bg-transparent relative border-t border-slate-100 overflow-hidden">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl mx-auto text-center mb-14 sm:mb-16">
          <span className="text-sky-600 font-semibold text-xs tracking-wider uppercase mb-3 block">
            Why Partner With Us
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-slate-900 leading-tight">
            Engineered for <span className="gradient-text">Real Growth</span>
          </h2>
          <p className="text-slate-600 mt-4 text-sm sm:text-base max-w-xl mx-auto leading-relaxed font-normal">
            We bypass cookie-cutter templates and deliver dependable digital systems <span className="text-mark">built to scale</span>.
          </p>
        </div>

        <div>
          {outcomes.map((item, idx) => {
            const isRight = idx % 2 === 1
            const Icon = item.icon
            return (
              <div key={item.title}>
                <m.div
                  {...reveal({ x: isRight ? 36 : -36, y: 12 }, { duration: 0.55, ease: 'easeOut' }, '-40px')}
                  whileHover={{ y: -6, scale: 1.015, transition: { type: 'spring', stiffness: 300, damping: 22 } }}
                  className={`group w-full md:w-[80%] lg:w-[74%] ${
                    isRight ? 'ml-auto' : 'mr-auto'
                  } bg-white rounded-[32px] sm:rounded-[44px] border border-slate-200/75 hover:border-sky-300/80 shadow-[0_14px_38px_rgba(15,23,42,0.08)] hover:shadow-[0_24px_54px_rgba(14,165,233,0.16)] transition-all duration-300 overflow-hidden`}
                >
                  <div className="flex flex-col-reverse sm:flex-row items-stretch">
                    {/* Left Text Content */}
                    <div className="flex-1 p-6 sm:p-8 sm:pr-6 flex flex-col justify-center">
                      <span className={`w-11 h-11 mb-4 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 ${item.iconClass}`}>
                        <Icon aria-hidden="true" className="w-5 h-5" />
                      </span>
                      <h3 className="font-display font-bold text-xl sm:text-2xl tracking-tight text-slate-900 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-normal">
                        {item.desc}
                      </p>
                    </div>

                    {/* Right Pill Image Panel */}
                    <div className="sm:w-[44%] p-2.5 sm:p-3 shrink-0">
                      <div className="relative h-44 sm:h-full min-h-[155px] rounded-[24px] sm:rounded-[34px] overflow-hidden bg-slate-100">
                        <img
                          loading="lazy"
                          decoding="async"
                          width="960"
                          height="460"
                          src={`/videos/posters/${item.image}.webp`}
                          alt={item.alt}
                          className={`w-full h-full object-cover ${item.focus} transition-transform duration-500 ease-out group-hover:scale-105`}
                        />
                        <div className="absolute inset-0 bg-gradient-to-tr from-sky-500/20 via-transparent to-transparent opacity-70 group-hover:opacity-30 transition-opacity duration-500 pointer-events-none" />
                      </div>
                    </div>
                  </div>
                </m.div>

                {idx < outcomes.length - 1 && <DottedLoopArrow flipped={isRight} id={idx} />}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
