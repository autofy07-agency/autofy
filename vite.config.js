import fs from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Make `npm run preview` serve the prerendered pages the way Vercel does:
// /contact → dist/contact/index.html, unknown URLs → dist/404.html (status 404).
const prerenderedPreviewPlugin = () => ({
  name: 'prerendered-preview',
  configurePreviewServer(server) {
    const dist = path.resolve(server.config.root, server.config.build.outDir)
    server.middlewares.use((req, res, next) => {
      let url
      try {
        url = decodeURIComponent((req.url || '/').split('?')[0])
      } catch {
        res.statusCode = 400
        return res.end('Bad Request')
      }
      if (url === '/' || path.extname(url)) return next()
      const page = path.resolve(dist, `.${url}`, 'index.html')
      if (!page.startsWith(dist + path.sep)) {
        res.statusCode = 403
        return res.end('Forbidden')
      }
      if (fs.existsSync(page)) {
        req.url = `${url.replace(/\/$/, '')}/index.html`
        return next()
      }
      const notFound = path.join(dist, '404.html')
      if (fs.existsSync(notFound)) {
        res.statusCode = 404
        res.setHeader('Content-Type', 'text/html; charset=utf-8')
        return res.end(fs.readFileSync(notFound))
      }
      next()
    })
  },
})

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), prerenderedPreviewPlugin()],
  build: {
    manifest: true, // read, then removed, by scripts/prerender.mjs
    rollupOptions: isSsrBuild
      ? {}
      : {
          output: {
            // Libraries change rarely: keep them in their own long-cached files.
            manualChunks(id) {
              if (/node_modules\/(react|react-dom|scheduler|react-router|react-router-dom)\//.test(id)) return 'react'
              if (/node_modules\/(framer-motion|motion-dom|motion-utils)\//.test(id)) return 'motion'
              // Small pieces used by several pages: one file instead of twenty.
              if (/node_modules\/lucide-react\/|src\/components\/(LazyVideo|PageTransition)|src\/utils\/(enter|reveal)/.test(id)) return 'shared'
            },
          },
        },
  },
}))
