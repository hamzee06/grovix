import { useEffect } from 'react'
import { site } from '@/data/site'
import { getPageSeo, type PageSeo } from './pages'

const MARK = 'data-seo'

function ctx() {
  return { siteUrl: site.url, email: site.email || undefined, sameAs: [site.linkedin, site.instagram, site.facebook].filter(Boolean) }
}

/** Replace the managed <head> tags (the prerendered ones carry data-seo too) so client-side navigation keeps metadata correct. */
export function applySeo(seo: PageSeo) {
  document.title = seo.title
  document.head.querySelectorAll(`[${MARK}]`).forEach((n) => n.remove())
  const add = (el: HTMLElement) => { el.setAttribute(MARK, ''); document.head.appendChild(el) }
  for (const t of seo.tags) {
    const el = document.createElement(t.tag)
    for (const [k, v] of Object.entries(t.attrs)) el.setAttribute(k, v)
    add(el)
  }
  for (const data of seo.jsonLd) {
    const el = document.createElement('script')
    el.type = 'application/ld+json'
    el.textContent = JSON.stringify(data)
    add(el)
  }
}

/** Sets title, description, canonical, robots, Open Graph, Twitter and JSON-LD for the given path. */
export function useSeo(path: string) {
  useEffect(() => {
    applySeo(getPageSeo(path, ctx()))
  }, [path])
}
