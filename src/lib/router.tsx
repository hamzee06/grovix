import { useEffect, useState, type AnchorHTMLAttributes, type MouseEvent } from 'react'

/**
 * Tiny History-API router (no extra dependency). Vercel rewrites every path to index.html,
 * so deep links like /services/seo work on refresh.
 */
const EVT = 'vixrog:navigate'

const clean = (p: string) => (p.length > 1 ? p.replace(/\/+$/, '') : p) || '/'

export function navigate(to: string) {
  if (to === window.location.pathname + window.location.hash) return
  window.history.pushState(null, '', to)
  window.dispatchEvent(new Event(EVT))
  if (!to.includes('#')) window.scrollTo(0, 0)
}

export function usePathname() {
  const [path, setPath] = useState(() => clean(window.location.pathname))
  useEffect(() => {
    const on = () => setPath(clean(window.location.pathname))
    window.addEventListener('popstate', on)
    window.addEventListener(EVT, on)
    return () => {
      window.removeEventListener('popstate', on)
      window.removeEventListener(EVT, on)
    }
  }, [])
  return path
}

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & { to: string }

/** Client-side link; falls back to normal browser behaviour for modified clicks. */
export function Link({ to, onClick, children, ...rest }: LinkProps) {
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigate(to)
  }
  return (
    <a href={to} onClick={handle} {...rest}>
      {children}
    </a>
  )
}
