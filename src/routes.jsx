import { lazy, useState } from 'react'
import { matchPath } from 'react-router-dom'

const RELOAD_KEY = 'chunk-reload'

// Each page is its own JavaScript file. A page that is already loaded renders
// straight away, which keeps prerendering, hydration and page transitions
// identical to a single-bundle app; otherwise React.lazy waits for it.
function splitPage(load) {
  let Loaded = null
  let pending = null

  const preload = () => {
    pending ??= load().then(
      (mod) => {
        Loaded = mod.default
      },
      (error) => {
        pending = null
        throw error
      }
    )
    return pending
  }

  const Lazy = lazy(() =>
    load().then(
      (mod) => {
        try { sessionStorage.removeItem(RELOAD_KEY) } catch { /* storage blocked */ }
        return mod
      },
      (error) => {
        // After a new deployment an open tab may ask for a file that no longer
        // exists: reload once to pick up the new version.
        try {
          if (!sessionStorage.getItem(RELOAD_KEY)) {
            sessionStorage.setItem(RELOAD_KEY, '1')
            window.location.reload()
            return new Promise(() => {})
          }
        } catch { /* storage blocked */ }
        throw error
      }
    )
  )

  function Page() {
    // Fixed for the lifetime of the mount, so a late preload never remounts it.
    const [Component] = useState(() => Loaded || Lazy)
    return <Component />
  }
  return { Page, preload }
}

const pageFiles = import.meta.glob('./pages/*.jsx')

// `file` is the key in Vite's build manifest (used by scripts/prerender.mjs).
const page = (path, name) => ({ path, file: `src/pages/${name}.jsx`, ...splitPage(pageFiles[`./pages/${name}.jsx`]) })

export const routes = [
  page('/', 'Home'),
  page('/about', 'About'),
  page('/services', 'Services'),
  page('/services/:slug', 'ServiceDetail'),
  page('/websites', 'Websites'),
  page('/contact', 'Contact'),
  page('/privacy-policy', 'PrivacyPolicy'),
  page('/terms', 'Terms'),
  page('*', 'NotFound'),
]

export const findRoute = (pathname) => routes.find((route) => matchPath(route.path, pathname))

export const preloadAllPages = () => Promise.all(routes.map((route) => route.preload()))
