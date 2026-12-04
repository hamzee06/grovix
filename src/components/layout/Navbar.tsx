import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Menu, X } from 'lucide-react'
import { Logo } from '@/components/common/Logo'
import { nav } from '@/data/site'
import { serviceGroups } from '@/data/services'
import { useScrolled } from '@/hooks/useScrolled'
import { useActiveSection } from '@/hooks/useActiveSection'
import { goToSection } from '@/utils/scroll'
import { Link, usePathname } from '@/lib/router'

const ids = nav.map((n) => n.href.slice(1))

export function Navbar() {
  const scrolled = useScrolled()
  const sectionActive = useActiveSection(ids)
  const pathname = usePathname()
  const active = pathname.startsWith('/services') ? 'services' : sectionActive
  const [open, setOpen] = useState(false)
  const [svc, setSvc] = useState(false) // desktop Services dropdown
  const [svcM, setSvcM] = useState(false) // mobile Services accordion

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && (setOpen(false), setSvc(false))
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open])

  const go = (e: React.MouseEvent, href: string) => {
    e.preventDefault()
    setOpen(false)
    // wait a tick so the body scroll-lock is released before scrolling
    setTimeout(() => goToSection(href.slice(1)), 30)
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
            const linkCls = `group relative py-2 text-sm transition-colors ${isActive ? 'text-white' : 'text-muted hover:text-white'}`
            const underline = (
              <span className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-accent transition-transform duration-300 ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
            )
            if (n.href !== '#services') {
              return (
                <li key={n.href}>
                  <a href={n.href} onClick={(e) => go(e, n.href)} aria-current={isActive ? 'true' : undefined} className={linkCls}>
                    {n.label}
                    {underline}
                  </a>
                </li>
              )
            }
            return (
              <li
                key={n.href}
                className="relative flex items-center"
                onMouseEnter={() => setSvc(true)}
                onMouseLeave={() => setSvc(false)}
                onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setSvc(false) }}
              >
                <a href={n.href} onClick={(e) => { setSvc(false); go(e, n.href) }} aria-current={isActive ? 'true' : undefined} className={linkCls}>
                  {n.label}
                  {underline}
                </a>
                <button type="button" aria-label="Services menu" aria-expanded={svc} aria-controls="services-menu" onClick={() => setSvc((v) => !v)} className="ml-1 grid h-8 w-6 place-items-center text-muted hover:text-white">
                  <ChevronDown size={14} className={`transition-transform duration-300 ${svc ? 'rotate-180 text-accent' : ''}`} />
                </button>
                <AnimatePresence>
                  {svc && (
                    <motion.div
                      id="services-menu"
                      initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.2 }}
                      className="absolute left-1/2 top-full z-50 -ml-[260px] w-[520px] pt-4 lg:-ml-[430px] lg:w-[860px]"
                    >
                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 border border-line bg-bg/95 p-6 shadow-2xl shadow-black/60 backdrop-blur-xl">
                        {serviceGroups.map((g) => (
                          <div key={g.title}>
                            <p className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.18em] text-accent">{g.title}</p>
                            <ul className="space-y-1">
                              {g.items.map((it) => (
                                <li key={it.label}>
                                  <Link to={`/services/${it.slug}`} onClick={() => setSvc(false)} className="block w-full py-1.5 text-left text-sm text-muted transition-colors hover:text-white">{it.label}</Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                        <a href="#services" onClick={(e) => { setSvc(false); go(e, '#services') }} className="col-span-2 border-t lg:col-span-4 border-line pt-4 text-sm text-white transition-colors hover:text-accent">
                          View all services &rarr;
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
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
            className="overflow-x-hidden overflow-y-auto overscroll-contain bg-bg md:hidden"
          >
            <ul className="container-x flex flex-col pt-6">
              {nav.map((n, i) => (
                <motion.li key={n.href} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 + i * 0.05 }} className="border-b border-line">
                  <div className="flex items-center justify-between">
                    <a href={n.href} onClick={(e) => go(e, n.href)} className="flex-1 py-5 font-display text-3xl font-semibold">{n.label}</a>
                    {n.href === '#services' ? (
                      <button type="button" aria-label="Toggle services list" aria-expanded={svcM} onClick={() => setSvcM((v) => !v)} className="grid h-11 w-11 place-items-center text-accent">
                        <ChevronDown size={22} className={`transition-transform duration-300 ${svcM ? 'rotate-180' : ''}`} />
                      </button>
                    ) : (
                      <span className="text-sm text-accent">0{i + 1}</span>
                    )}
                  </div>
                  {n.href === '#services' && (
                    <AnimatePresence initial={false}>
                      {svcM && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                          <div className="space-y-5 pb-5">
                            {serviceGroups.map((g) => (
                              <div key={g.title}>
                                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent">{g.title}</p>
                                <ul>
                                  {g.items.map((it) => (
                                    <li key={it.label}>
                                      <Link to={`/services/${it.slug}`} onClick={() => setOpen(false)} className="block w-full py-2 text-left text-base text-muted hover:text-white">{it.label}</Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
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
