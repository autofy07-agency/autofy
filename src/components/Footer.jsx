import { Link } from 'react-router-dom'
import { services } from '../data/services'
import { Linkedin, Instagram, Github, Mail, MapPin, Phone } from 'lucide-react'
import { EMAIL, PHONE_DISPLAY, SOCIAL, TEL_URL } from '../seo/site'

const socialLinks = [
  { label: 'Autofy Agency founder on LinkedIn', href: SOCIAL.linkedin, icon: Linkedin, hover: 'hover:border-cyan-500/50 hover:text-cyan-400' },
  { label: 'Autofy Agency on Instagram', href: SOCIAL.instagram, icon: Instagram, hover: 'hover:border-pink-500/50 hover:text-pink-400' },
  { label: 'Autofy Agency on GitHub', href: SOCIAL.github, icon: Github, hover: 'hover:border-slate-700 hover:text-white' },
]

const companyLinks = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/websites', label: 'Portfolio' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

const contactDetails = [
  { icon: Mail, text: EMAIL, href: `mailto:${EMAIL}` },
  { icon: Phone, text: PHONE_DISPLAY, href: TEL_URL },
  { icon: MapPin, text: 'Hyderabad, Telangana, India' },
]

function ColumnTitle({ children }) {
  return (
    <h2 className="font-bold text-white mb-6 text-xs tracking-widest uppercase border-b border-slate-800 pb-2.5 flex items-center gap-2">
      <span className="w-1.5 h-1.5 rounded-sm bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.7)] inline-block" />
      {children}
    </h2>
  )
}

function LinkColumn({ title, links }) {
  return (
    <div>
      <ColumnTitle>{title}</ColumnTitle>
      <ul className="space-y-3.5">
        {links.map(({ to, label }) => (
          <li key={to}>
            <Link
              to={to}
              className="text-slate-300 hover:text-white text-sm font-medium transition-all duration-200 hover:translate-x-1 inline-block"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="cv-auto relative bg-[#0b0f17] text-slate-200 border-t border-slate-800/90 overflow-hidden">
      {/* Top subtle silver-cyan gradient divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/40 via-slate-400/30 to-transparent pointer-events-none" />

      {/* Main Footer */}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-28 md:py-16 z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-3.5 mb-5 group inline-flex">
              <div className="p-2.5 rounded-2xl bg-white border border-slate-100 shadow-xl shadow-cyan-500/10 group-hover:shadow-cyan-500/25 group-hover:scale-105 transition-all duration-300 flex items-center justify-center shrink-0">
                <img
                  src="/logo.webp"
                  alt="Autofy Agency logo"
                  width="56"
                  height="56"
                  loading="lazy"
                  className="h-12 sm:h-14 w-auto object-contain"
                />
              </div>
              <div>
                <span className="font-display font-extrabold text-xl sm:text-2xl tracking-tight text-white block leading-none mb-1">
                  AUTOFY <span className="text-cyan-400">AGENCY</span>
                </span>
                <span className="text-xs text-cyan-400 font-semibold tracking-wider uppercase block">
                  Digital Growth Agency
                </span>
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 font-normal">
              Hyderabad&apos;s AI automation, digital marketing, and web development agency crafting SEO-ready digital experiences that drive real business growth.
            </p>
            <div className="flex gap-3">
              {socialLinks.map(({ label, href, icon: Icon, hover }) => (
                <a
                  key={label}
                  aria-label={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 flex items-center justify-center text-slate-300 transition-all duration-300 shadow-sm hover:scale-105 ${hover}`}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <LinkColumn title="Company" links={companyLinks} />
          <LinkColumn title="Services" links={services.map((s) => ({ to: `/services/${s.slug}`, label: s.navLabel }))} />

          {/* Contact */}
          <div>
            <ColumnTitle>Contact</ColumnTitle>
            <ul className="space-y-4">
              {contactDetails.map(({ icon: Icon, text, href }) => (
                <li key={text} className="flex items-center gap-3 group">
                  <div className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 text-cyan-400 flex items-center justify-center shrink-0 group-hover:bg-cyan-500 group-hover:text-slate-950 group-hover:border-cyan-400 transition-all duration-200 shadow-sm">
                    <Icon className="w-4 h-4" />
                  </div>
                  {href ? (
                    <a href={href} className="text-slate-200 group-hover:text-cyan-300 text-sm font-semibold transition-colors">{text}</a>
                  ) : (
                    <span className="text-slate-200 text-sm font-semibold">{text}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-slate-800/80 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-sm font-medium">
            © {new Date().getFullYear()} Autofy Agency, Hyderabad. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              to="/privacy-policy"
              className="text-slate-400 hover:text-white text-sm font-medium transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="text-slate-400 hover:text-white text-sm font-medium transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
