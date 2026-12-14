// Runs after `vite build`. Writes a copy of index.html for every page with
// that page's own title, description, canonical link and social tags, plus
// 404.html, sitemap.xml and robots.txt. Link previews (WhatsApp, Facebook,
// LinkedIn) read only this static HTML, so each page needs its own copy.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { pages, notFound, organisationJsonLd, SITE_URL } from '../src/data/seo.js'

const DIST = 'dist'
const template = readFileSync(join(DIST, 'index.html'), 'utf8')

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const jsonLd = `<script type="application/ld+json">${JSON.stringify(organisationJsonLd)}</script>`

function render({ title, description, url, robots = 'index, follow' }) {
  const swaps = [
    [/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`],
    [/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(description)}" />`],
    [/<meta name="robots" content="[^"]*" \/>/, `<meta name="robots" content="${robots}" />`],
    [/<link rel="canonical" href="[^"]*" \/>/, url ? `<link rel="canonical" href="${url}" />` : ''],
    [/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(title)}" />`],
    [/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(description)}" />`],
    [/<meta property="og:url" content="[^"]*" \/>/, url ? `<meta property="og:url" content="${url}" />` : ''],
    [/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${esc(title)}" />`],
    [/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${esc(description)}" />`],
    [/<!-- organisation-jsonld -->/, jsonLd],
  ]
  let html = template
  for (const [re, val] of swaps) {
    if (!re.test(html)) throw new Error(`build-meta: tag not found in index.html: ${re}`)
    html = html.replace(re, val)
  }
  return html
}

for (const p of pages) {
  const url = `${SITE_URL}${p.path === '/' ? '/' : p.path}`
  const file = p.path === '/' ? join(DIST, 'index.html') : join(DIST, p.path.slice(1), 'index.html')
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, render({ ...p, url }))
}

writeFileSync(join(DIST, '404.html'), render({ ...notFound, url: null, robots: 'noindex, follow' }))

const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(p => `  <url>
    <loc>${SITE_URL}${p.path}</loc>
    <lastmod>${today}</lastmod>
    <priority>${p.path === '/' ? '1.0' : p.path.split('/').length > 2 ? '0.7' : '0.8'}</priority>
  </url>`).join('\n')}
</urlset>
`
writeFileSync(join(DIST, 'sitemap.xml'), sitemap)
writeFileSync(join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)

console.log(`build-meta: wrote ${pages.length} pages, 404.html, sitemap.xml and robots.txt`)
