export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  history.replaceState(null, '', `#${id}`)
}

/** Preselect a service in the contact form, then scroll to it. */
export function inquireAbout(service: string) {
  window.dispatchEvent(new CustomEvent('grovix:select-service', { detail: service }))
  scrollToId('contact')
}
