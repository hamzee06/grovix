import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Reveal } from '@/components/common/Reveal'
import { projects } from '@/data/content'
import { Link } from '@/lib/router'
import { scrollToId } from '@/utils/scroll'
import { Mockup } from '@/components/ui/ProjectMockup'
import type { Project } from '@/types'

export function Work({ allProjects = false }: { allProjects?: boolean }) {
  const displayedProjects = allProjects ? projects : projects.slice(0, 6)
  const [sel, setSel] = useState<Project | null>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const returnFocusRef = useRef<HTMLElement | null>(null)
  const previousOverflowRef = useRef('')

  useEffect(() => {
    if (!sel) return
    previousOverflowRef.current = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSel(null)
        return
      }
      if (e.key !== 'Tab') return

      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
      if (!focusable?.length) {
        e.preventDefault()
        dialogRef.current?.focus()
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (e.shiftKey && (document.activeElement === first || !dialogRef.current?.contains(document.activeElement))) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && (document.activeElement === last || !dialogRef.current?.contains(document.activeElement))) {
        e.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previousOverflowRef.current
      window.removeEventListener('keydown', onKey)
    }
  }, [sel])

  const closeDialog = () => {
    setSel(null)
  }

  return (
    <section id="work" aria-labelledby="work-title" className="section-y">
      <div className="container-x">
        <SectionHeading as={allProjects ? 'h1' : 'h2'} id="work-title" eyebrow="Our Work" title={allProjects ? 'All projects.' : 'Selected work.'} text="Explore the digital experiences and creative solutions behind our work." />
        {displayedProjects.every((p) => p.kind === 'concept') && (
          <p className="mt-6 inline-block border border-dashed border-accent/40 px-3 py-1.5 text-xs text-accent/90">
            The projects below are concept demonstrations, not client work. Real projects will be added as they launch.
          </p>
        )}

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {displayedProjects.map((p, i) => (
            <Reveal key={p.id} as="article" delay={(i % 2) * 0.1} className={i === 0 || i === 3 ? 'md:col-span-1' : ''}>
              <div className="group card h-full overflow-hidden transition-colors duration-300 hover:border-accent/50">
                <div className="relative aspect-[16/10] overflow-hidden border-b border-line">
                  <Mockup p={p} />
                  {p.kind === 'concept' && <span className="absolute left-3 top-3 bg-bg/90 px-2 py-1 text-[10px] font-medium uppercase tracking-widest text-accent">Concept project</span>}
                </div>
                <div className="p-6">
                  <p className="text-xs uppercase tracking-widest text-muted">{p.industry}</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold">{p.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{p.description}</p>
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label="Services provided">
                    {p.services.map((s) => <li key={s} className="border border-line px-2 py-1 text-xs text-muted">{s}</li>)}
                  </ul>
                  {p.url ? (
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-accent">View Project <ArrowUpRight size={16} aria-hidden="true" /></a>
                  ) : (
                    <button type="button" onClick={(e) => { returnFocusRef.current = e.currentTarget; setSel(p) }} className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-accent">View Project <ArrowUpRight size={16} aria-hidden="true" /></button>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        {!allProjects && (
          <div className="mt-10 text-center">
            <Link to="/projects" className="inline-flex items-center gap-2 border border-line px-5 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent">
              View all projects <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>

      <AnimatePresence onExitComplete={() => returnFocusRef.current?.focus()}>
        {sel && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] grid place-items-center bg-black/80 p-4 backdrop-blur-sm" onClick={closeDialog}>
            <motion.div ref={dialogRef} role="dialog" aria-modal="true" aria-label={sel.name} tabIndex={-1} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} onClick={(e) => e.stopPropagation()} className="relative max-h-[90dvh] w-full max-w-2xl overflow-y-auto border border-line bg-surface">
              <button ref={closeRef} type="button" aria-label="Close" onClick={closeDialog} className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center bg-bg/80 text-white hover:text-accent"><X size={18} /></button>
              <div className="aspect-[16/10] border-b border-line"><Mockup p={sel} /></div>
              <div className="p-6 md:p-8">
                {sel.kind === 'concept' && <p className="mb-3 text-xs font-medium uppercase tracking-widest text-accent">Concept project — not a real client</p>}
                <h3 className="font-display text-3xl font-semibold">{sel.name}</h3>
                <p className="mt-1 text-sm text-muted">{sel.industry}</p>
                <p className="mt-4 leading-relaxed text-muted">{sel.description}</p>
                <p className="mt-4 text-sm text-muted">Services: {sel.services.join(' · ')}</p>
                <button type="button" onClick={() => { closeDialog(); setTimeout(() => scrollToId('contact'), 50) }} className="mt-6 bg-accent px-5 py-3 font-display text-sm font-semibold uppercase tracking-wider text-bg hover:bg-white">Start a similar project</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
