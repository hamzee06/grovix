import { useEffect, useRef, type ElementType, type ReactNode } from 'react'

interface Props {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
  as?: 'div' | 'li' | 'article'
}

/**
 * Scroll-triggered fade/slide-in, applied progressively.
 * The prerendered HTML is fully visible (no opacity:0 in the markup), so crawlers and no-JS visitors see all content.
 * After hydration, elements that are still below the fold are hidden and revealed as they scroll into view.
 * Styles live in index.css ([data-reveal]); reduced motion keeps everything visible.
 */
export function Reveal({ children, delay = 0, y = 24, className, as = 'div' }: Props) {
  const Tag = as as ElementType
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // Already on screen (or scrolled past): leave visible, avoids a flash and layout shift
    if (el.getBoundingClientRect().top <= window.innerHeight) return

    el.style.setProperty('--reveal-delay', `${delay}s`)
    el.style.setProperty('--reveal-y', `${y}px`)
    el.dataset.reveal = 'hidden'
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        el.dataset.reveal = 'shown'
        io.disconnect()
      },
      { rootMargin: '0px 0px -80px 0px' },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      delete el.dataset.reveal
      el.style.removeProperty('--reveal-delay')
      el.style.removeProperty('--reveal-y')
    }
  }, [delay, y])

  return <Tag ref={ref} className={className}>{children}</Tag>
}
