import PageTransition from '../components/PageTransition'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight, Check, ChevronRight, MessageCircle, Phone } from 'lucide-react'
import { getServiceBySlug, services } from '../data/services'
import { WHATSAPP_URL, TEL_URL, PHONE_DISPLAY } from '../seo/site'
import LazyVideo from '../components/LazyVideo'
import NotFound from './NotFound'

const steps = [
  { title: 'Discovery call', desc: 'We understand your business, goals and budget — free, no obligation.' },
  { title: 'Fixed quote & plan', desc: 'You get a clear scope, timeline and fixed price before any work starts.' },
  { title: 'Design & build', desc: 'We build in short sprints and share live previews so you can give feedback.' },
  { title: 'Launch', desc: 'We test speed, mobile and SEO basics, then go live.' },
  { title: 'Support & growth', desc: '30 days of free support, then optional ongoing care and improvements.' },
]

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = getServiceBySlug(slug)
  if (!service) return <NotFound />

  const related = services.filter((s) => s.slug !== service.slug)

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative pt-28 sm:pt-36 pb-12 sm:pb-16 overflow-hidden">
        <div className="absolute inset-0 -z-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-[420px] h-[420px] rounded-full bg-teal-50/70 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[360px] h-[360px] rounded-full bg-indigo-50/70 blur-3xl" />
        </div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-slate-500">
              <li><Link to="/" className="hover:text-teal-700">Home</Link></li>
              <li aria-hidden="true"><ChevronRight className="w-3.5 h-3.5" /></li>
              <li><Link to="/services" className="hover:text-teal-700">Services</Link></li>
              <li aria-hidden="true"><ChevronRight className="w-3.5 h-3.5" /></li>
              <li aria-current="page" className="text-slate-800 font-medium">{service.navLabel}</li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-700 text-xs font-semibold mb-4">
                {service.headline}
              </span>
              <h1 className="font-display font-extrabold text-slate-900 leading-tight mb-5" style={{ fontSize: 'clamp(30px, 4.4vw, 52px)' }}>
                {service.h1}
              </h1>
              <p className="text-slate-600 text-base md:text-lg leading-relaxed mb-8">{service.intro}</p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm shadow-md transition-colors"
                >
                  <MessageCircle className="w-4 h-4" /> Get a Free Quote on WhatsApp
                </a>
                <a
                  href={TEL_URL}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white border-2 border-slate-200 hover:border-slate-800 text-slate-900 font-semibold text-sm transition-colors"
                >
                  <Phone className="w-4 h-4" /> Call {PHONE_DISPLAY}
                </a>
              </div>
            </div>
            <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-xl bg-slate-900 aspect-[16/10]">
              <LazyVideo
                name={service.video}
                label={`${service.navLabel} by Autofy Agency`}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What you get */}
      <section className="py-14 sm:py-20 bg-white/80 border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
          <div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 mb-5">What&apos;s included</h2>
            <ul className="space-y-3">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3 text-slate-700 text-sm sm:text-base">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-teal-50 border border-teal-200 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-teal-600" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2 mt-6">
              {service.tags.map((tag) => (
                <span key={tag} className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-medium">{tag}</span>
              ))}
            </div>
          </div>
          <div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 mb-5">Who it&apos;s for</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {service.idealFor.map((item) => (
                <li key={item} className="px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200/80 text-slate-700 text-sm font-medium">
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-slate-500 text-sm mt-5">
              We work with businesses across Hyderabad — HITEC City, Madhapur, Gachibowli, Kondapur, Jubilee Hills,
              Banjara Hills, Kukatpally and Secunderabad — and with clients across India and abroad.
            </p>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-14 sm:py-20 border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 mb-8 text-center">How we work</h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {steps.map((step, i) => (
              <li key={step.title} className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
                <span className="font-display font-black text-2xl text-teal-500">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="font-display font-bold text-base text-slate-900 mt-2 mb-1.5">{step.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-14 sm:py-20 bg-white/80 border-t border-slate-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 mb-8 text-center">
            {service.navLabel} — frequently asked questions
          </h2>
          <div className="space-y-3">
            {service.faqs.map((faq, i) => (
              <details key={faq.q} open={i === 0} className="group bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
                <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-semibold text-slate-900 text-sm sm:text-base">
                  <h3>{faq.q}</h3>
                  <span aria-hidden="true" className="text-teal-600 text-lg group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed mt-3">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Related services */}
      <section className="py-14 sm:py-16 border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900 mb-6">Other services</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {related.map((s) => (
              <Link
                key={s.slug}
                to={`/services/${s.slug}`}
                className="group flex items-center justify-between gap-2 px-4 py-3.5 rounded-2xl bg-white border border-slate-200/80 hover:border-teal-400 text-slate-800 text-sm font-semibold transition-colors"
              >
                {s.navLabel}
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-teal-600 group-hover:translate-x-0.5 transition-all" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 bg-slate-900 text-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">Ready to talk about your project?</h2>
          <p className="text-slate-400 text-base mb-8">Book a free 30-minute call. You&apos;ll get honest advice and a fixed quote.</p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-slate-900 font-semibold hover:bg-slate-100 transition-colors"
          >
            Contact Autofy Agency <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </PageTransition>
  )
}
