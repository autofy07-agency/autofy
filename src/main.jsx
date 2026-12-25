import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { findRoute, preloadAllPages } from './routes.jsx'
import { initAnalytics, initVercelInsights } from './utils/analytics.js'
import './index.css'

const tree = (
  <React.StrictMode>
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)

const route = findRoute(window.location.pathname)

function start() {
  const container = document.getElementById('root')
  // Production pages arrive prerendered (scripts/prerender.mjs), so React
  // attaches to the existing HTML. In `npm run dev` the root is empty. The 404
  // page is prerendered for the "*" route only, so it cannot be reused for a
  // wrong /services/... address.
  const wrongService = document.querySelector('meta[name="robots"][content^="noindex"]') && route.path !== '*'
  if (container.firstElementChild && !wrongService) {
    ReactDOM.hydrateRoot(container, tree)
  } else {
    ReactDOM.createRoot(container).render(tree)
  }
  initAnalytics()
  initVercelInsights()
}

// Once this page is up and the browser is idle, fetch the other pages so that
// navigation stays instant. Skipped when the visitor has data saver on.
function preloadOtherPages() {
  if (navigator.connection?.saveData) return
  setTimeout(() => {
    const idle = window.requestIdleCallback || ((fn) => fn())
    idle(() => preloadAllPages().catch(() => {}))
  }, 3500)
}

// The current page's code must be ready before hydration.
route.preload().catch(() => {}).then(start)

if (document.readyState === 'complete') preloadOtherPages()
else window.addEventListener('load', preloadOtherPages, { once: true })
