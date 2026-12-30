import { inject as injectVisitorCount } from '@vercel/analytics'
import { injectSpeedInsights } from '@vercel/speed-insights'

// Google Analytics 4 — switched on only when VITE_GA_ID is set
// (Vercel → Project → Settings → Environment Variables → VITE_GA_ID = G-XXXXXXX).

const GA_ID = import.meta.env.VITE_GA_ID

let initialised = false

// Vercel Analytics counts visitors and page views (page changes included);
// Speed Insights records their loading times, grouped by page type. No cookies.
let speedInsights = null
const routeOf = (path) => path.replace(/^\/services\/[^/]+$/, '/services/[slug]')

export function initVercelInsights() {
  // The scripts exist only on Vercel, not on this computer.
  if (!import.meta.env.PROD || /^(localhost|127\.0\.0\.1)$/.test(window.location.hostname)) return
  injectVisitorCount({ framework: 'react' })
  speedInsights = injectSpeedInsights({ framework: 'react', route: routeOf(window.location.pathname) })
}

export function initAnalytics() {
  if (!GA_ID || initialised || typeof window === 'undefined') return
  initialised = true
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`
  document.head.appendChild(s)
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    window.dataLayer.push(arguments)
  }
  window.gtag('js', new Date())
  // Page views are sent manually on every route change (see PageSEO).
  window.gtag('config', GA_ID, { send_page_view: false })

  // Count clicks on WhatsApp, phone and email links as leads.
  document.addEventListener('click', (e) => {
    const link = e.target.closest?.('a[href]')
    if (!link) return
    const href = link.getAttribute('href') || ''
    let method = null
    if (href.includes('wa.me')) method = 'whatsapp'
    else if (href.startsWith('tel:')) method = 'phone'
    else if (href.startsWith('mailto:')) method = 'email'
    if (method) trackEvent('generate_lead', { method, page_path: window.location.pathname })
  })
}

export function trackEvent(name, params = {}) {
  if (typeof window !== 'undefined' && window.gtag) window.gtag('event', name, params)
}

export function trackPageView(path, title) {
  speedInsights?.setRoute(routeOf(path))
  trackEvent('page_view', { page_path: path, page_title: title, page_location: window.location.href })
}
