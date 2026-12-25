import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { services } from '../data/services'

export default function NotFound() {
  return (
    <section className="pt-36 pb-24 px-6 text-center">
      <p className="text-teal-600 font-semibold text-sm tracking-wider uppercase mb-3">Error 404</p>
      <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-slate-900 mb-4">Page not found</h1>
      <p className="text-slate-600 max-w-md mx-auto mb-8">
        The page you&apos;re looking for doesn&apos;t exist or has moved. Try one of these instead:
      </p>
      <div className="flex flex-wrap justify-center gap-2.5 max-w-3xl mx-auto mb-10">
        {services.map((s) => (
          <Link
            key={s.slug}
            to={`/services/${s.slug}`}
            className="px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-700 text-sm font-semibold hover:border-teal-400 hover:text-teal-700 transition-colors"
          >
            {s.navLabel}
          </Link>
        ))}
      </div>
      <Link to="/" className="btn-primary inline-flex items-center gap-2">
        Back to Home <ArrowRight className="w-4 h-4" />
      </Link>
    </section>
  )
}
