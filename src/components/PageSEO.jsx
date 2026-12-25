import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getHeadTags, getPageMeta, getPageSchemas } from '../seo/site.js'
import { trackPageView } from '../utils/analytics.js'

// Keeps <head> in sync during client-side navigation.
// The first page load already has the correct tags: scripts/prerender.mjs
// writes them into each page's HTML at build time, using the same config.

function upsert(selector, tag, attributes) {
  const el = document.head.querySelector(selector) || document.head.appendChild(document.createElement(tag))
  Object.entries(attributes).forEach(([name, value]) => el.setAttribute(name, value))
  return el
}

export default function PageSEO() {
  const { pathname } = useLocation()

  useEffect(() => {
    const page = getPageMeta(pathname)
    const { canonical, metas } = getHeadTags(page)

    document.title = page.title
    metas.forEach(([attr, key, content]) => upsert(`meta[${attr}="${key}"]`, 'meta', { [attr]: key, content }))
    if (canonical) upsert('link[rel="canonical"]', 'link', { rel: 'canonical', href: canonical })
    else document.head.querySelector('link[rel="canonical"]')?.remove()

    const schemas = getPageSchemas(page)
    document.head.querySelectorAll('script[type="application/ld+json"][id^="schema-"]').forEach((el) => {
      if (!schemas[el.id]) el.remove()
    })
    Object.entries(schemas).forEach(([id, data]) => {
      upsert(`#${id}`, 'script', { id, type: 'application/ld+json' }).textContent = JSON.stringify(data)
    })

    trackPageView(pathname, page.title)
  }, [pathname])

  return null
}
