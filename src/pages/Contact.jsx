import { useEffect, useRef, useState } from 'react'
import { m } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import { enter } from '../utils/enter'
import { CheckCircle, MapPin, MessageCircle, Mail, Clock, Zap } from 'lucide-react'
import { trackEvent } from '../utils/analytics'
import { EMAIL, PHONE_DISPLAY, TEL_URL, WHATSAPP_URL } from '../seo/site'

const EMPTY_FORM = { name: '', email: '', phone: '', service: '', budget: '', message: '' }

const primaryChannels = [
  {
    icon: MessageCircle,
    title: 'WhatsApp',
    subtitle: 'Instant chat',
    details: PHONE_DISPLAY,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200/80',
    link: WHATSAPP_URL,
  },
  {
    icon: Mail,
    title: 'Email',
    subtitle: 'Direct mail',
    details: EMAIL,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    border: 'border-blue-200/80',
    link: `mailto:${EMAIL}`,
  },
  {
    icon: MapPin,
    title: 'Location',
    subtitle: 'Headquarters',
    details: 'Hyderabad, Telangana',
    color: 'text-rose-500',
    bg: 'bg-rose-50',
    border: 'border-rose-200/80',
  },
  {
    icon: Clock,
    title: 'Response',
    subtitle: 'Fast reply',
    details: 'Under 30 mins',
    color: 'text-amber-600',
    bg: 'bg-amber-50',
    border: 'border-amber-200/80',
  },
]

const inputClass =
  'w-full px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all outline-none text-sm bg-slate-50/70 focus:bg-white'

const serviceOptions = [
  'Website Development', 'SEO & Digital Marketing', 'AI Automation & Chatbots',
  'SaaS Development', 'Analytics Dashboard', 'Branding & UI/UX Design',
]
const budgetOptions = ['₹15,000 – ₹25,000', '₹25,000 – ₹50,000', '₹50,000 – ₹1,00,000', 'More than ₹1,00,000', 'Not sure yet']

// Label plus input, textarea (`as="textarea"`) or drop-down (`options`).
function Field({ label, name, as: Tag = 'input', options, placeholder, className = '', ...props }) {
  const id = `contact-${name}`
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-semibold text-slate-700 mb-1.5">{label}</label>
      {options ? (
        <select id={id} name={name} className={inputClass} {...props}>
          <option value="">{placeholder}</option>
          {options.map((option) => <option key={option}>{option}</option>)}
        </select>
      ) : (
        <Tag id={id} name={name} placeholder={placeholder} className={`${inputClass} ${className}`} {...props} />
      )}
    </div>
  )
}

export default function Contact() {
  const [form, setForm] = useState(EMPTY_FORM)
  const [submitted, setSubmitted] = useState(false)
  const resetTimer = useRef(null)

  useEffect(() => () => clearTimeout(resetTimer.current), [])

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  const field = (name) => ({ name, value: form[name], onChange: handleChange })

  const handleSubmit = (e) => {
    e.preventDefault()

    const whatsappMessage = `*New Project Inquiry from Autofy Agency* 👋\n\n` +
      `👤 *Name:* ${form.name.trim()}\n` +
      `📞 *Phone:* ${form.phone.trim() || 'Not provided'}\n` +
      `✉️ *Email:* ${form.email.trim()}\n` +
      `🛠️ *Service Needed:* ${form.service || 'Not specified'}\n` +
      `💰 *Budget Range:* ${form.budget || 'Not specified'}\n\n` +
      `📝 *Project Details:*\n${form.message.trim()}`

    window.open(`${WHATSAPP_URL}?text=${encodeURIComponent(whatsappMessage)}`, '_blank', 'noopener,noreferrer')
    trackEvent('generate_lead', { method: 'contact_form', service: form.service || 'not_specified' })

    setSubmitted(true)
    resetTimer.current = setTimeout(() => {
      setSubmitted(false)
      setForm(EMPTY_FORM)
    }, 4000)
  }

  return (
    <PageTransition className="relative overflow-x-clip">

      {/* Hero */}
      <section className="relative pt-32 sm:pt-36 pb-8 sm:pb-14 overflow-hidden bg-white">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] rounded-full bg-teal-50/60 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[240px] sm:w-[300px] h-[240px] sm:h-[300px] rounded-full bg-indigo-50/60 blur-3xl" />
          <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #0f172a 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        </div>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <div style={enter({ from: 'translateY(24px)', duration: 0.5 })}>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold bg-emerald-50 border border-emerald-200 text-emerald-700 mb-3 sm:mb-4">
              <Zap className="w-3.5 h-3.5" /> 30-Min Reply
            </span>
            <h1 className="font-display font-bold text-slate-900 leading-tight mb-3 sm:mb-4" style={{ fontSize: 'clamp(30px, 5vw, 54px)' }}>
              Contact Autofy Agency — <span className="gradient-text">Let&apos;s Build Something Great</span>
            </h1>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-lg mx-auto font-normal">
              Get a free quote for your <span className="text-mark">website, SEO, SaaS, or AI automation project</span> in Hyderabad. Message us below, call <a href={TEL_URL} className="font-semibold text-slate-900 underline decoration-slate-300 underline-offset-2">{PHONE_DISPLAY}</a>, or chat directly on WhatsApp. Open Monday–Saturday, 9 AM – 9 PM.
            </p>
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="pb-16 sm:pb-24 bg-white overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-12 items-start">

            {/* Left: Compact Channels & Trust Highlights */}
            <div className="lg:col-span-5 min-w-0 w-full space-y-4 sm:space-y-6">
              <div>
                <h2 className="font-display font-bold text-lg sm:text-xl text-slate-900 mb-3 sm:mb-4">Quick Contact</h2>
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
                  {primaryChannels.map((ch, idx) => {
                    const Icon = ch.icon
                    const isLink = Boolean(ch.link)
                    const Wrapper = isLink ? m.a : m.div
                    return (
                      <Wrapper
                        key={ch.title}
                        {...(isLink && { href: ch.link })}
                        {...(ch.link?.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: idx * 0.05 }}
                        whileHover={{ y: -3, transition: { duration: 0.2 } }}
                        className={`${
                          isLink ? 'col-span-2 sm:col-span-1' : 'col-span-1'
                        } min-w-0 w-full flex items-center gap-3 bg-white border ${ch.border} rounded-2xl p-3 sm:p-4 shadow-sm hover:shadow-md transition-all ${
                          isLink ? 'cursor-pointer' : 'cursor-default'
                        } group`}
                      >
                        <div className={`${ch.bg} p-2 sm:p-2.5 rounded-xl shrink-0 group-hover:scale-105 transition-transform`}>
                          <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${ch.color}`} />
                        </div>
                        <div className="min-w-0">
                          <div className="font-semibold text-slate-900 text-xs sm:text-sm truncate">{ch.title}</div>
                          <div className="hidden sm:block text-slate-400 text-[11px] mb-0.5">{ch.subtitle}</div>
                          <div className="text-slate-600 text-[11px] sm:text-xs font-medium sm:font-semibold truncate">{ch.details}</div>
                        </div>
                      </Wrapper>
                    )
                  })}
                </div>
              </div>

              {/* Direct WhatsApp Action Card */}
              <m.a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="flex items-center justify-between gap-3 w-full bg-gradient-to-r from-emerald-600 to-teal-700 text-white rounded-2xl p-4 sm:p-5 shadow-lg shadow-emerald-500/20 hover:shadow-xl transition-all group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-left min-w-0">
                    <div className="font-bold text-sm leading-tight truncate">Chat on WhatsApp</div>
                    <div className="text-emerald-100 text-xs mt-0.5 font-medium truncate">Instant reply in 30 mins</div>
                  </div>
                </div>
                <span className="text-[11px] sm:text-xs font-bold bg-white/20 px-3 py-1.5 rounded-full uppercase tracking-wider group-hover:bg-white group-hover:text-emerald-800 transition-colors shrink-0 whitespace-nowrap">
                  Chat Now →
                </span>
              </m.a>

              {/* Why Work With Us Card */}
              <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 sm:p-6 shadow-sm">
                <h3 className="font-semibold text-slate-900 text-sm mb-3 sm:mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-teal-500"></span>
                  Why Autofy Agency?
                </h3>
                <ul className="grid grid-cols-2 sm:grid-cols-1 gap-2.5 sm:gap-3">
                  {[
                    '30-min fast reply',
                    'Free strategy call',
                    'Clear fixed pricing',
                    'Senior tech team',
                  ].map(p => (
                    <li key={p} className="flex items-center gap-2 text-xs sm:text-sm text-slate-600 font-medium">
                      <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-500 shrink-0" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: Clean Interactive Form */}
            <div
              style={enter({ from: 'translateY(20px)', duration: 0.55, delay: 0.12 })}
              className="lg:col-span-7 min-w-0 w-full"
            >
              <div className="bg-white rounded-3xl shadow-xl border border-slate-200/80 p-5 sm:p-9 lg:p-10">
                <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                  <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900">Send a Message</h2>
                  <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <Clock className="w-3.5 h-3.5 text-emerald-600" /> Replies in 30 min
                  </span>
                </div>
                <p className="text-slate-600 text-xs sm:text-sm mb-5 sm:mb-7 font-normal">Share a few details — opens <span className="text-mark">ready to send on WhatsApp</span>.</p>

                {submitted ? (
                  <m.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
                    <div className="w-16 h-16 bg-emerald-50 border border-emerald-200 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-8 h-8 text-emerald-600" />
                    </div>
                    <h3 className="font-display font-bold text-xl text-slate-900 mb-2">Opening WhatsApp!</h3>
                    <p className="text-slate-500 text-sm max-w-xs mx-auto">Tap send in WhatsApp to start your chat with our team.</p>
                  </m.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                      <Field label="Your Name *" type="text" placeholder="Your full name" autoComplete="name" required {...field('name')} />
                      <Field label="Phone Number" type="tel" placeholder="+91 98765 43210" autoComplete="tel" {...field('phone')} />
                    </div>
                    <Field label="Email Address *" type="email" placeholder="hello@example.com" autoComplete="email" required {...field('email')} />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                      <Field label="Service Needed" placeholder="Select a service..." options={serviceOptions} {...field('service')} />
                      <Field label="Budget Range" placeholder="Select budget..." options={budgetOptions} {...field('budget')} />
                    </div>
                    <Field label="Project Details *" as="textarea" rows={3} className="resize-none" placeholder="What would you like to build?" required {...field('message')} />
                    <m.button
                      type="submit"
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      className="w-full bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-600 text-white justify-center py-3.5 rounded-xl text-sm font-bold flex items-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer"
                    >
                      <span>Send via WhatsApp</span> <MessageCircle />
                    </m.button>
                    <p className="text-center text-xs text-slate-500 font-medium">⚡ Fast 30-min reply. Zero spam.</p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
