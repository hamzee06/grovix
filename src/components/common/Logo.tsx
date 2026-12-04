import { navigate } from '@/lib/router'

/** VIXROG wordmark — the X is a custom glyph: a crossing stroke that resolves into a growth arrow. */
export function Logo({ className = '', onDark = true }: { className?: string; onDark?: boolean }) {
  const ink = onDark ? '#FFFFFF' : '#08090D'
  const accent = onDark ? '#A3E635' : '#4D7C0F'
  return (
    <a
      href="/"
      aria-label="VIXROG — home"
      onClick={(e) => {
        e.preventDefault()
        if (window.location.pathname === '/') window.scrollTo({ top: 0, behavior: 'smooth' })
        else navigate('/')
      }}
      className={`inline-flex items-baseline font-display text-[1.6rem] font-bold leading-none tracking-[-0.06em] ${className}`}
      style={{ color: ink }}
    >
      <span aria-hidden="true">VI</span>
      <svg aria-hidden="true" viewBox="0 0 10 10" className="ml-[0.04em] h-[0.74em] w-[0.74em]" fill="none" strokeWidth="1.9" strokeLinecap="square">
        <path d="M1.2 1.2 8.8 8.8" stroke={ink} />
        <path d="M1.2 8.8 8.8 1.2M4.2 1.2h4.6v4.6" stroke={accent} />
      </svg>
      <span aria-hidden="true" className="ml-[0.04em]">ROG</span>
    </a>
  )
}
