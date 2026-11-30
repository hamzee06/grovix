import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { Logo } from '@/components/common/Logo'
import { nav } from '@/data/site'
import { useScrolled } from '@/hooks/useScrolled'
import { useActiveSection } from '@/hooks/useActiveSection'
import { scrollToId } from '@/utils/scroll'

const ids = nav.map((n) => n.href.slice(1))

export function Navbar() {
  const scrolled = useScrolled()
  const active = useActiveSection(ids)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open])

  const go = (e: React.MouseEvent, href: string) => {
    e.preventDefault()
    setOpen(false)
    // wait a tick so the body scroll-lock is released before scrolling
    setTimeout(() => scrollToId(href.slice(1)), 30)
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open ? 'border-b border-line bg-bg/80 backdrop-blur-xl' : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav aria-label="Primary" className="container-x flex h-[68px] items-center justify-between">
        <Logo />

        <ul className="hidden items-center gap-9 md:flex">
          {nav.map((n) => {
            const isActive = active === n.href.slice(1)
            return (
              <li key={n.href}>
                <a
                  href={n.href}
                  onClick={(e) => go(e, n.href)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`group relative py-2 text-sm transition-colors ${isActive ? 'text-white' : 'text-muted hover:text-white'}`}
                >
                  {n.label}
                  <span className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-accent transition-transform duration-300 ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            onClick={(e) => go(e, '#contact')}
            className="hidden bg-accent px-5 py-2.5 font-display text-xs font-semibold uppercase tracking-wider text-bg transition-colors hover:bg-white sm:inline-block"
          >
            Let&apos;s Talk
          </a>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center border border-line text-white md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'calc(100dvh - 68px)' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden bg-bg md:hidden"
          >
            <ul className="container-x flex flex-col pt-6">
              {nav.map((n, i) => (
                <motion.li key={n.href} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 + i * 0.05 }} className="border-b border-line">
                  <a href={n.href} onClick={(e) => go(e, n.href)} className="flex items-center justify-between py-5 font-display text-3xl font-semibold">
                    {n.label}
                    <span className="text-sm text-accent">0{i + 1}</span>
                  </a>
                </motion.li>
              ))}
              <li className="pt-8">
                <a href="#contact" onClick={(e) => go(e, '#contact')} className="block bg-accent py-4 text-center font-display text-sm font-semibold uppercase tracking-wider text-bg">
                  Let&apos;s Talk
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
