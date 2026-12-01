import { useEffect } from 'react'

/**
 * Google Analytics 4 — completely inactive unless VITE_GA_MEASUREMENT_ID is set (format G-XXXXXXXXXX).
 * No ID is hard-coded. The gtag script loads after the page is idle so it never competes with first paint.
 */
const ID = (import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined)?.trim()
const enabled = !!ID && /^G-[A-Z0-9]+$/i.test(ID)

type Gtag = (...args: unknown[]) => void
declare global {
  interface Window { dataLayer?: unknown[]; gtag?: Gtag }
}

let ready = false
function init() {
  if (!enabled || ready) return
  ready = true
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() { window.dataLayer!.push(arguments) } as Gtag
  window.gtag('js', new Date())
  // page views are sent manually on every route change (this is a single-page app)
  window.gtag('config', ID, { send_page_view: false })
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ID!)}`
  document.head.appendChild(s)
}

const idle = (fn: () => void) =>
  'requestIdleCallback' in window ? (window as unknown as { requestIdleCallback: (f: () => void) => void }).requestIdleCallback(fn) : setTimeout(fn, 1500)

export function useAnalyticsPageViews(path: string) {
  useEffect(() => {
    if (!enabled) return
    idle(() => {
      init()
      window.gtag?.('event', 'page_view', { page_path: path, page_location: window.location.href, page_title: document.title })
    })
  }, [path])
}

export function trackEvent(name: string, params?: Record<string, unknown>) {
  if (!enabled) return
  init()
  window.gtag?.('event', name, params)
}

/** Fired when the contact form is submitted successfully. Mark `generate_lead` as a key event in GA4. */
export const trackLead = (service: string) => trackEvent('generate_lead', { service: service || 'unspecified', form: 'contact' })
