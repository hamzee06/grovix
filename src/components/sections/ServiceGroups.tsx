import { useId, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { Reveal } from '@/components/common/Reveal'
import { serviceGroups } from '@/data/services'
import { inquireAbout } from '@/utils/scroll'

export function ServiceGroups() {
  const [open, setOpen] = useState<number | null>(null)
  const uid = useId()
  return (
    <div className="mt-4 grid items-start gap-4 md:grid-cols-3">
      {serviceGroups.map((g, i) => {
        const isOpen = open === i
        return (
          <Reveal key={g.title} delay={i * 0.08}>
            <div className={`card transition-colors duration-300 ${isOpen ? 'border-accent/50' : 'hover:border-accent/30'}`}>
              <h3>
                <button
                  type="button" aria-expanded={isOpen} aria-controls={`${uid}-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 p-6 text-left"
                >
                  <span>
                    <span className="block font-display text-xl font-semibold">{g.title}</span>
                    <span className="mt-1 block text-sm font-normal text-muted">{g.blurb}</span>
                  </span>
                  <ChevronDown size={20} aria-hidden="true" className={`shrink-0 text-accent transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.ul id={`${uid}-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: 'easeOut' }} className="overflow-hidden border-t border-line">
                    {g.items.map((it) => (
                      <li key={it.label} className="border-b border-line last:border-b-0">
                        <button type="button" onClick={() => inquireAbout(it.inquiryValue)} className="group flex w-full items-center justify-between gap-3 px-6 py-4 text-left text-sm text-muted transition-colors hover:bg-bg hover:text-white">
                          {it.label}
                          <ArrowUpRight size={16} aria-hidden="true" className="shrink-0 text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </button>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        )
      })}
    </div>
  )
}
