import { m, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'

const imageTiltClasses = [
  'sm:-rotate-1 group-hover:-rotate-2',
  'sm:translate-y-0 group-hover:-translate-y-1',
  'sm:rotate-1 group-hover:rotate-2',
]

export default function ServiceStackCard({ service, idx, total, progress }) {
  const targetScale = 1 - (total - 1 - idx) * 0.035
  const startRange = idx / total
  const scale = useTransform(progress, [startRange, 1], [1, targetScale])

  return (
    <div
      className="sticky pb-10 sm:pb-12"
      style={{ top: `calc(84px + ${idx * 10}px)` }}
    >
      <m.div
        style={{ scale, transformOrigin: 'top center' }}
        className={`group relative rounded-[24px] sm:rounded-[34px] ${service.cardBg} text-white p-4 sm:p-10 lg:p-12 shadow-[0_20px_50px_rgba(15,23,42,0.16)] sm:shadow-[0_24px_60px_rgba(15,23,42,0.18)] hover:shadow-[0_34px_80px_rgba(15,23,42,0.28)] border border-white/15 hover:border-white/35 transition-all duration-500 overflow-hidden`}
      >
        {/* Subtle Diagonal Light Sweep on Card Hover */}
        <div className="pointer-events-none absolute -inset-y-10 -left-1/2 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[-20deg] translate-x-[-120%] group-hover:translate-x-[480%] transition-transform duration-1000 ease-out" />

        {/* Subtle Glass Texture Highlight */}
        <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-white/10 group-hover:bg-white/15 blur-3xl transition-colors duration-500" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-black/15 blur-3xl" />

        <div className="relative z-10">
          {/* Top Row: Category Pill + Headline + Index (01..06) */}
          <div className="flex items-start justify-between gap-3 sm:gap-4 mb-2.5 sm:mb-4">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 px-3 py-0.5 sm:px-3.5 sm:py-1 rounded-full bg-white/15 group-hover:bg-white/25 border border-white/25 text-[10px] sm:text-[11px] font-semibold tracking-wide text-white/95 mb-2.5 sm:mb-4 backdrop-blur-sm transition-colors duration-300">
                {service.title}
              </span>
              <h2 className="font-display font-bold text-xl sm:text-4xl lg:text-[42px] leading-[1.15] sm:leading-[1.12] tracking-tight text-white transition-transform duration-300 group-hover:translate-x-0.5">
                {service.headline}
              </h2>
            </div>
            <span className="font-mono text-xs sm:text-base font-semibold text-white/75 group-hover:text-white shrink-0 pt-1 transition-colors duration-300">
              {service.num}
            </span>
          </div>

          {/* Description (Short 2-line summary on mobile, full on tablet/desktop) */}
          <p className="text-white/85 text-xs sm:text-sm lg:text-[15px] leading-relaxed max-w-xl font-normal mb-4 sm:mb-9 line-clamp-2 sm:line-clamp-none">
            {service.desc}
          </p>
          <Link
            to={`/services/${service.slug}`}
            className="inline-flex items-center gap-1.5 -mt-2 sm:-mt-5 mb-4 sm:mb-8 text-xs sm:text-sm font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
          >
            Explore {service.navLabel} <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          {/* Bottom Split: Tags + Deliverables on Left | 3 Hover-Animated Preview Images + Floating Pill on Right */}
          <div className="grid grid-cols-1 lg:grid-cols-[38%_62%] gap-4 sm:gap-7 lg:gap-8 items-end">
            {/* Left: Feature Tags + Key Deliverables (Checklist hidden on mobile so images fit cleanly below) */}
            <div className="space-y-4 sm:space-y-5">
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 sm:py-1 rounded-full bg-white/10 hover:bg-white/25 border border-white/15 text-[10px] sm:text-[11px] font-medium text-white/95 transition-all duration-300 hover:-translate-y-0.5"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <ul className="hidden sm:block space-y-2.5 pt-3 border-t border-white/15">
                {service.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-xs sm:text-sm text-white/90 font-medium">
                    <span className="w-5 h-5 rounded-full bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-white" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: 3 Preview Images with Attractive Hover Lift/Zoom + Overlapping White CTA Pill */}
            <div className="relative pb-1 sm:pb-3">
              <div className="grid grid-cols-3 gap-2 sm:gap-3.5">
                {service.images.map((imgSrc, imgIdx) => (
                  <div
                    key={`${service.title}-img-${imgIdx}`}
                    className={`group/img relative aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden bg-white/10 border border-white/25 shadow-lg transition-all duration-500 ease-out cursor-pointer ${
                      imageTiltClasses[imgIdx] || ''
                    } hover:!rotate-0 hover:-translate-y-2.5 hover:scale-[1.07] hover:z-20 hover:ring-2 hover:ring-white/90 hover:shadow-[0_20px_42px_rgba(0,0,0,0.45)]`}
                  >
                    <img
                      src={imgSrc}
                      srcSet={`${imgSrc.replace('.webp', '-480.webp')} 480w, ${imgSrc.replace('.webp', '-640.webp')} 640w, ${imgSrc} 960w`}
                      sizes="(max-width: 639px) 46vw, 340px"
                      alt={`${service.navLabel} project by Autofy Agency — preview ${imgIdx + 1}`}
                      loading="lazy"
                      decoding="async"
                      width="960"
                      height="460"
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover/img:scale-110"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-white/10 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300" />
                  </div>
                ))}
              </div>

              <div className="mt-4 sm:mt-0 sm:absolute sm:left-1/2 sm:-translate-x-1/2 sm:-bottom-2 z-30 flex justify-center">
                <Link
                  to={service.ctaTo}
                  className="group/cta inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-slate-50 text-slate-900 font-display font-extrabold text-[11px] uppercase tracking-wider shadow-[0_12px_30px_rgba(0,0,0,0.28)] border border-slate-200/80 hover:scale-105 active:scale-95 transition-all duration-300"
                >
                  <span>{service.ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/cta:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </m.div>
    </div>
  )
}
