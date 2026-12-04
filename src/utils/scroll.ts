import { navigate } from '@/lib/router'

export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return false
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  history.replaceState(null, '', `${window.location.pathname}#${id}`)
  return true
}

/** Waits for a (possibly lazy-loaded) section to exist, then scrolls to it. */
export function scrollWhenReady(id: string, tries = 40) {
  if (scrollToId(id)) return
  if (tries > 0) setTimeout(() => scrollWhenReady(id, tries - 1), 75)
}

/** Scrolls to a section on the home page, navigating there first when on another page. */
export function goToSection(id: string) {
  if (window.location.pathname === '/') {
    scrollToId(id)
  } else {
    navigate('/')
    setTimeout(() => scrollWhenReady(id), 50)
  }
}

/** Preselect a service in the contact form, then scroll to it (form exists on home and service pages). */
export function inquireAbout(service: string) {
  window.dispatchEvent(new CustomEvent('vixrog:select-service', { detail: service }))
  scrollWhenReady('contact')
}
