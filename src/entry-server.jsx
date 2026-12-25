import React from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import App from './App.jsx'
import { preloadAllPages } from './routes.jsx'

// Used only at build time by scripts/prerender.mjs.
export async function render(url) {
  // Pages are split into separate files; they must be loaded before rendering.
  await preloadAllPages()
  return renderToString(
    <React.StrictMode>
      <StaticRouter location={url} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <App />
      </StaticRouter>
    </React.StrictMode>
  )
}

export { findRoute } from './routes.jsx'
export * from './seo/site.js'
