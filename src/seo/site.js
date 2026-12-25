// Shared SEO configuration.
// Used in the browser by <PageSEO /> (client-side navigation) and at build time
// by scripts/prerender.mjs, which writes a real HTML file per page.

import { services } from '../data/services.js'
import { homeFaqs } from '../data/faqs.js'
import { award } from '../data/award.js'

export const BASE_URL = 'https://autofyagency.in'
const BRAND = 'Autofy Agency'
const OG_IMAGE = `${BASE_URL}/og-image.jpg`
const LOGO = `${BASE_URL}/image.png`
const PHONE = '+91-93924-72134'
export const PHONE_DISPLAY = '+91 93924 72134'
export const TEL_URL = 'tel:+919392472134'
export const WHATSAPP_URL = 'https://wa.me/919392472134'
export const EMAIL = 'autofy07@gmail.com'

// The founder's profiles. When Autofy has its own pages (Google Business
// Profile, LinkedIn company page), list them as `sameAs` on organizationSchema.
export const SOCIAL = {
  linkedin: 'https://www.linkedin.com/in/rathod-rahul-63ab542b0/',
  instagram: 'https://www.instagram.com/rathodspeaks1/',
  github: 'https://github.com/RathodRahul05-R',
}

const areaServed = [
  'Hyderabad', 'HITEC City', 'Madhapur', 'Gachibowli', 'Kondapur', 'Jubilee Hills',
  'Banjara Hills', 'Kukatpally', 'Secunderabad', 'Telangana', 'India',
].map((name) => ({ '@type': 'Place', name }))

const ORG_ID = `${BASE_URL}/#organization`
const SITE_ID = `${BASE_URL}/#website`
const FOUNDER_ID = `${BASE_URL}/#founder`

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': ORG_ID,
  name: BRAND,
  alternateName: 'AutofyAgency',
  url: `${BASE_URL}/`,
  logo: LOGO,
  image: OG_IMAGE,
  description:
    'Website development, SEO & digital marketing, SaaS development and AI automation agency in Hyderabad, Telangana, India.',
  priceRange: '₹₹',
  telephone: PHONE,
  email: EMAIL,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Hyderabad',
    addressRegion: 'Telangana',
    addressCountry: 'IN',
  },
  areaServed,
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '09:00',
      closes: '21:00',
    },
  ],
  knowsAbout: [
    'Website Development', 'React and Next.js', 'Technical SEO', 'Local SEO',
    'Digital Marketing', 'AI Workflow Automation', 'WhatsApp Chatbots', 'SaaS Development',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Autofy Agency Services',
    itemListElement: services.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.h1, url: `${BASE_URL}/services/${s.slug}` },
    })),
  },
  founder: {
    '@type': 'Person',
    '@id': FOUNDER_ID,
    name: 'Rathod Rahul',
    jobTitle: 'Founder',
    image: `${BASE_URL}/images/rahul.webp`,
    award: award.name,
    worksFor: { '@id': ORG_ID },
    sameAs: Object.values(SOCIAL),
  },
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': SITE_ID,
  name: BRAND,
  alternateName: 'AutofyAgency',
  url: `${BASE_URL}/`,
  publisher: { '@id': ORG_ID },
  inLanguage: 'en-IN',
}

const faqSchema = (faqs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
})

const breadcrumbSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    item: `${BASE_URL}${item.path}`,
  })),
})

const webPageSchema = ({ type = 'WebPage', path, title, description }) => ({
  '@context': 'https://schema.org',
  '@type': type,
  '@id': `${BASE_URL}${path}#webpage`,
  url: `${BASE_URL}${path}`,
  name: title,
  description,
  isPartOf: { '@id': SITE_ID },
  about: { '@id': ORG_ID },
  inLanguage: 'en-IN',
})

// ── Page definitions ─────────────────────────────────────────────────────────
const staticPages = [
  {
    path: '/',
    title: 'Website Development & Digital Marketing Agency in Hyderabad | Autofy',
    description:
      'Autofy Agency builds fast, SEO-ready websites, runs local SEO & digital marketing, and creates AI automations for businesses in Hyderabad. Get a free quote.',
    extraSchema: [faqSchema(homeFaqs)],
  },
  {
    path: '/services',
    title: 'Web Development, SEO & AI Automation Services | Autofy Agency',
    description:
      'Website development, SEO & digital marketing, AI automation, SaaS development, dashboards and branding services in Hyderabad. Explore what we build.',
    type: 'CollectionPage',
    crumb: 'Services',
  },
  {
    path: '/websites',
    title: 'Portfolio — Websites & Software We Built | Autofy Agency',
    description:
      'See live websites, e-commerce stores, real estate, restaurant and hospital websites and AI automations built by Autofy Agency in Hyderabad.',
    type: 'CollectionPage',
    crumb: 'Portfolio',
  },
  {
    path: '/about',
    title: 'About Autofy Agency — Web & AI Team in Hyderabad',
    description:
      'Meet the founders, developers, designers and marketers behind Autofy Agency, a website development and AI automation agency based in Hyderabad.',
    type: 'AboutPage',
    crumb: 'About',
  },
  {
    path: '/contact',
    title: 'Contact Autofy Agency — Get a Free Website Quote',
    description:
      'Contact Autofy Agency in Hyderabad for website development, SEO, digital marketing or AI automation. Call or WhatsApp +91 93924 72134 for a free quote.',
    type: 'ContactPage',
    crumb: 'Contact',
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy | Autofy Agency',
    description: 'How Autofy Agency collects, uses and protects the information you share through this website.',
  },
  {
    path: '/terms',
    title: 'Terms of Service | Autofy Agency',
    description: 'The terms that apply when you use the Autofy Agency website and services.',
  },
]

const servicePages = services.map((s) => ({
  path: `/services/${s.slug}`,
  title: s.metaTitle,
  description: s.metaDescription,
  crumb: s.navLabel,
  parent: { name: 'Services', path: '/services' },
  extraSchema: [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: s.h1,
      serviceType: s.navLabel,
      description: s.metaDescription,
      url: `${BASE_URL}/services/${s.slug}`,
      provider: { '@id': ORG_ID },
      areaServed,
    },
    faqSchema(s.faqs),
  ],
}))

export const pages = [...staticPages, ...servicePages]

export const notFoundPage = {
  path: '/404',
  title: 'Page Not Found | Autofy Agency',
  description: 'The page you are looking for does not exist.',
  noindex: true,
}

export function getPageMeta(pathname) {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
  return pages.find((p) => p.path === clean) || notFoundPage
}

// Every <meta> tag of a page as [attribute, key, content], plus its canonical
// URL (none for the 404 page).
export function getHeadTags(page) {
  const url = `${BASE_URL}${page.path}`
  return {
    canonical: page.noindex ? null : url,
    metas: [
      ['name', 'description', page.description],
      ['name', 'robots', page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'],
      ['property', 'og:type', 'website'],
      ['property', 'og:site_name', BRAND],
      ['property', 'og:locale', 'en_IN'],
      ['property', 'og:title', page.title],
      ['property', 'og:description', page.description],
      ['property', 'og:url', url],
      ['property', 'og:image', OG_IMAGE],
      ['property', 'og:image:width', '1200'],
      ['property', 'og:image:height', '630'],
      ['property', 'og:image:alt', `${BRAND} — website development, SEO and AI automation in Hyderabad`],
      ['name', 'twitter:card', 'summary_large_image'],
      ['name', 'twitter:title', page.title],
      ['name', 'twitter:description', page.description],
      ['name', 'twitter:image', OG_IMAGE],
    ],
  }
}

// JSON-LD blocks for a page, keyed by the <script id> they are written to.
export function getPageSchemas(page) {
  if (page.noindex) return {}
  const blocks = {
    'schema-organization': organizationSchema,
    'schema-website': websiteSchema,
    'schema-webpage': webPageSchema(page),
  }
  if (page.crumb) {
    const trail = [{ name: 'Home', path: '/' }, page.parent, { name: page.crumb, path: page.path }]
    blocks['schema-breadcrumb'] = breadcrumbSchema(trail.filter(Boolean))
  }
  page.extraSchema?.forEach((schema, i) => {
    blocks[`schema-extra-${i}`] = schema
  })
  return blocks
}
