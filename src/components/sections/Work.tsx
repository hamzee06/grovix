import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Reveal } from '@/components/common/Reveal'
import { projects } from '@/data/content'
import { scrollToId } from '@/utils/scroll'
import type { Project } from '@/types'

function Mockup({ p }: { p: Project }) {
  if (p.image) return <img src={p.image} alt={`${p.name} website screenshot`} loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />
  const chrome = (
    <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
      <i className="h-1.5 w-1.5 rounded-full bg-line" /><i className="h-1.5 w-1.5 rounded-full bg-line" /><i className="h-1.5 w-1.5 rounded-full bg-line" />
      <span className="ml-2 h-3 w-1/3 rounded-sm bg-bg" />
    </div>
  )
  const body: Record<Project['mockup'], JSX.Element> = {
    saas: (<div className="space-y-2 p-4"><div className="mx-auto h-2 w-12 bg-accent" /><div className="mx-auto h-4 w-3/4 bg-white/85" /><div className="mx-auto h-4 w-1/2 bg-white/85" /><div className="mx-auto h-6 w-20 bg-accent" /><div className="grid grid-cols-3 gap-2 pt-3">{[0,1,2].map(i=><div key={i} className="h-12 border border-line bg-bg" />)}</div></div>),
    store: (<div className="grid grid-cols-3 gap-2 p-4">{[0,1,2,3,4,5].map(i=><div key={i} className="space-y-1"><div className={`aspect-square ${i===1?'bg-accent/80':'bg-bg border border-line'}`} /><div className="h-1.5 w-3/4 bg-line" /></div>)}</div>),
    local: (<div className="grid grid-cols-2 gap-3 p-4"><div className="space-y-2"><div className="h-4 w-full bg-white/85" /><div className="h-4 w-2/3 bg-white/85" /><div className="h-2 w-full bg-line" /><div className="h-6 w-16 bg-accent" /></div><div className="h-24 border border-line bg-bg" /></div>),
    agency: (<div className="space-y-3 p-4"><div className="h-6 w-4/5 bg-white/85" /><div className="h-px w-full bg-line" /><div className="grid grid-cols-2 gap-2"><div className="h-14 border border-line bg-bg" /><div className="h-14 border border-accent/60" /></div><div className="h-2 w-1/2 bg-line" /></div>),
  }
  return (
    <div role="img" aria-label={`${p.name} illustrative website mockup`} className="flex h-full w-full items-center justify-center bg-gradient-to-br from-surface to-bg p-6">
      <div className="w-full max-w-[85%] border border-line bg-surface shadow-xl shadow-black/50 transition-transform duration-700 group-hover:-translate-y-2 group-hover:scale-[1.03]">{chrome}{body[p.mockup]}</div>
    </div>
  )
}

export function Work() {
  const [sel, setSel] = useState<Project | null>(null)

  useEffect(() => {
    if (!sel) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSel(null)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey) }
  }, [sel])

  return (
    <section id="work" aria-labelledby="work-title" className="section-y">
      <div className="container-x">
        <SectionHeading id="work-title" eyebrow="Our Work" title="Selected work." text="Explore the digital experiences and creative solutions behind our work." />
        {projects.every((p) => p.kind === 'concept') && (
          <p className="mt-6 inline-block border border-dashed border-accent/40 px-3 py-1.5 text-xs text-accent/90">
            The projects below are concept demonstrations, not client work. Real projects will be added as they launch.
          </p>
        )}

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {projects.map((p, i) => (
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
                    <button type="button" onClick={() => setSel(p)} className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-accent">View Project <ArrowUpRight size={16} aria-hidden="true" /></button>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {sel && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] grid place-items-center bg-black/80 p-4 backdrop-blur-sm" onClick={() => setSel(null)}>
            <motion.div role="dialog" aria-modal="true" aria-label={sel.name} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} onClick={(e) => e.stopPropagation()} className="relative max-h-[90dvh] w-full max-w-2xl overflow-y-auto border border-line bg-surface">
              <button type="button" aria-label="Close" onClick={() => setSel(null)} className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center bg-bg/80 text-white hover:text-accent"><X size={18} /></button>
              <div className="aspect-[16/10] border-b border-line"><Mockup p={sel} /></div>
              <div className="p-6 md:p-8">
                {sel.kind === 'concept' && <p className="mb-3 text-xs font-medium uppercase tracking-widest text-accent">Concept project — not a real client</p>}
                <h3 className="font-display text-3xl font-semibold">{sel.name}</h3>
                <p className="mt-1 text-sm text-muted">{sel.industry}</p>
                <p className="mt-4 leading-relaxed text-muted">{sel.description}</p>
                <p className="mt-4 text-sm text-muted">Services: {sel.services.join(' · ')}</p>
                <button type="button" onClick={() => { setSel(null); setTimeout(() => scrollToId('contact'), 50) }} className="mt-6 bg-accent px-5 py-3 font-display text-sm font-semibold uppercase tracking-wider text-bg hover:bg-white">Start a similar project</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
