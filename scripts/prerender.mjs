// Build step: turns the single-page React app into one real HTML file per page,
// each with its own <title>, description, canonical, Open Graph tags, JSON-LD
// and the fully rendered page content. Also writes 404.html and sitemap.xml.
//
// Runs after `vite build` (client) and `vite build --ssr` (server bundle).

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')

const ssrEntry = fs.readdirSync(ssrDir).find((f) => /^entry-server\.(m?js)$/.test(f))
const mod = await import(pathToFileURL(path.join(ssrDir, ssrEntry)).href)
const { render, findRoute, pages, notFoundPage, getHeadTags, getPageSchemas, BASE_URL } = mod

// Put the stylesheet (about 17 KB compressed) inside each page, so the first
// paint does not wait for a second request.
const template = fs
  .readFileSync(path.join(dist, 'index.html'), 'utf8')
  .replace(/<link rel="stylesheet"[^>]*href="\/(assets\/[^"]+\.css)"[^>]*>/, (_, file) => {
    return `<style>${fs.readFileSync(path.join(dist, file), 'utf8')}</style>`
  })
  // The page is readable before its scripts run, so the text and font go first.
  .replace(/<(script type="module"|link rel="modulepreload") /g, '<$1 fetchpriority="low" ')
if (!template.includes('<style>')) throw new Error('Stylesheet link not found in dist/index.html')
if (!template.includes('<!--seo-head-->') || !template.includes('<!--app-html-->')) {
  throw new Error('index.html is missing the <!--seo-head--> or <!--app-html--> marker')
}

// Tell the browser about this page's own JavaScript file up front, so it
// downloads together with the main bundle instead of after it.
const manifestFile = path.join(dist, '.vite', 'manifest.json')
const manifest = JSON.parse(fs.readFileSync(manifestFile, 'utf8'))

function collectFiles(key, files = new Set()) {
  const chunk = manifest[key]
  if (!files.has(chunk.file)) {
    files.add(chunk.file)
    chunk.imports?.forEach((dep) => collectFiles(dep, files))
  }
  return files
}

const entryFiles = collectFiles('index.html')

const pagePreloads = (url) =>
  [...collectFiles(findRoute(url).file)]
    .filter((file) => !entryFiles.has(file))
    .map((file) => `<link rel="modulepreload" fetchpriority="low" crossorigin href="/${file}" />`)
    .join('\n    ')

// The text font is found late (inside the CSS), so preload it too.
const mainFont = fs.readdirSync(path.join(dist, 'assets')).find((f) => /^plus-jakarta-sans-latin-wght-normal.*\.woff2$/.test(f))
const fontPreload = `<link rel="preload" as="font" type="font/woff2" crossorigin href="/assets/${mainFont}" />`
if (!mainFont) throw new Error('Main font file not found in dist/assets')

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// JSON inside <script> must not contain a closing tag.
const jsonForScript = (data) => JSON.stringify(data).replace(/</g, '\\u003c')

function headFor(page) {
  const { canonical, metas } = getHeadTags(page)
  return [
    `<title>${esc(page.title)}</title>`,
    ...metas.map(([attr, key, content]) => `<meta ${attr}="${key}" content="${esc(content)}" />`),
    canonical && `<link rel="canonical" href="${canonical}" />`,
    ...Object.entries(getPageSchemas(page)).map(
      ([id, data]) => `<script type="application/ld+json" id="${id}">${jsonForScript(data)}</script>`
    ),
  ]
    .filter(Boolean)
    .join('\n    ')
}

async function writePage(url, page, outFile) {
  const appHtml = await render(url)
  const html = template
    .replace('<!--seo-head-->', () => [headFor(page), fontPreload, pagePreloads(url)].join('\n    '))
    .replace('<!--app-html-->', () => appHtml)
  fs.mkdirSync(path.dirname(outFile), { recursive: true })
  fs.writeFileSync(outFile, html)
  console.log(`  prerendered ${url.padEnd(48)} → ${path.relative(dist, outFile)}`)
}

console.log('Prerendering pages…')
for (const page of pages) {
  await writePage(page.path, page, path.join(dist, page.path, 'index.html'))
}
// Any unknown URL renders the NotFound route; Vercel serves 404.html with a 404 status.
await writePage('/__not-found__', notFoundPage, path.join(dist, '404.html'))

// sitemap.xml — generated from the same page list so it never goes stale.
// No <lastmod>: a build date on every page would be false, and Google ignores
// <priority> and <changefreq>.
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((page) => `  <url><loc>${BASE_URL}${page.path}</loc></url>`).join('\n')}
</urlset>
`
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap)
console.log(`  wrote sitemap.xml (${pages.length} URLs)`)

fs.rmSync(ssrDir, { recursive: true, force: true })
fs.rmSync(path.dirname(manifestFile), { recursive: true, force: true })
