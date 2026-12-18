import { useId, useState } from 'react'
import { Plus } from 'lucide-react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { faqs } from '@/data/content'

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  const uid = useId()
  return (
    <section id="faq" aria-labelledby="faq-title" className="section-y">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading id="faq-title" eyebrow="FAQ" title={<>Questions? We have <span className="text-accent">answers.</span></>} />
        </div>
        <div className="lg:col-span-8">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={f.q} className="border-t border-line last:border-b">
                <h3>
                  <button
                    type="button" aria-expanded={isOpen} aria-controls={`${uid}-p${i}`} id={`${uid}-b${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left font-display text-lg font-medium transition-colors hover:text-accent md:text-xl"
                  >
                    {f.q}
                    <Plus size={20} aria-hidden="true" className={`shrink-0 text-accent transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`} />
                  </button>
                </h3>
                {/* Always in the DOM (so the answer is in the prerendered HTML); collapsed visually with a grid-rows transition */}
                <div
                  id={`${uid}-p${i}`} role="region" aria-labelledby={`${uid}-b${i}`}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                  {...(isOpen ? {} : { inert: '' })}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-6 text-sm leading-relaxed text-muted md:text-base">{f.a}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
