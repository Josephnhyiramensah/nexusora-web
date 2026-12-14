import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { findPage, notFound, SITE_URL } from '../data/seo.js'

function setMeta(selector, attr, value) {
  const el = document.head.querySelector(selector)
  if (el) el.setAttribute(attr, value)
}

// Keeps the document head in step with the current page during client-side
// navigation. The first load already carries the right tags from build-meta.
export default function PageMeta() {
  const { pathname } = useLocation()
  useEffect(() => {
    const page = findPage(pathname)
    const meta = page || notFound
    const url = page ? `${SITE_URL}${page.path}` : null
    document.title = meta.title
    setMeta('meta[name="description"]', 'content', meta.description)
    setMeta('meta[name="robots"]', 'content', page ? 'index, follow' : 'noindex, follow')
    setMeta('meta[property="og:title"]', 'content', meta.title)
    setMeta('meta[property="og:description"]', 'content', meta.description)
    setMeta('meta[name="twitter:title"]', 'content', meta.title)
    setMeta('meta[name="twitter:description"]', 'content', meta.description)
    if (url) {
      setMeta('link[rel="canonical"]', 'href', url)
      setMeta('meta[property="og:url"]', 'content', url)
    }
  }, [pathname])
  return null
}
