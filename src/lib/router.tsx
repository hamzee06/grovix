import { createContext, useContext, useEffect, useState, type AnchorHTMLAttributes, type MouseEvent } from 'react'

/**
 * Tiny History-API router (no extra dependency). Every route is prerendered to its own
 * static HTML file at build time (see vite-plugins/seo.ts), so deep links work on refresh.
 */
const EVT = 'vixrog:navigate'

const clean = (p: string) => (p.length > 1 ? p.replace(/\/+$/, '') : p) || '/'

export function navigate(to: string) {
  if (to === window.location.pathname + window.location.hash) return
  window.history.pushState(null, '', to)
  window.dispatchEvent(new Event(EVT))
  if (!to.includes('#')) window.scrollTo(0, 0)
}

/** Supplies the current path while rendering on the server (build-time prerender), where there is no `window`. */
export const ServerPathContext = createContext<string | null>(null)

export function usePathname() {
  const serverPath = useContext(ServerPathContext)
  const [path, setPath] = useState(() => (serverPath !== null ? clean(serverPath) : clean(window.location.pathname)))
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
