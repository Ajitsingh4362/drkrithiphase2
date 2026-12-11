import { useEffect } from 'react'
import { ROUTES, SITE_URL, DEFAULT_IMAGE } from './seo-routes'

function setMeta(attr, key, value) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el) }
  el.setAttribute('content', value)
}

// Page title, description, canonical and social preview tags update karta hai
export function applySeo({ title, description, path, image = DEFAULT_IMAGE, type = 'website' }) {
  const url = SITE_URL + (path === '/' ? '/' : path)
  document.title = title
  setMeta('name', 'description', description)
  setMeta('property', 'og:title', title)
  setMeta('property', 'og:description', description)
  setMeta('property', 'og:url', url)
  setMeta('property', 'og:image', image)
  setMeta('property', 'og:type', type)
  setMeta('name', 'twitter:title', title)
  setMeta('name', 'twitter:description', description)
  setMeta('name', 'twitter:image', image)
  let link = document.head.querySelector('link[rel="canonical"]')
  if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link) }
  link.href = url
}

export function useRouteSeo(pathname) {
  useEffect(() => {
    const meta = ROUTES[pathname]
    if (meta) applySeo({ ...meta, path: pathname })
    // /blog/:slug apna SEO BlogPost.jsx mein set karta hai
  }, [pathname])
}
