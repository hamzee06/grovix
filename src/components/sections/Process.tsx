import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Reveal } from '@/components/common/Reveal'
import { processSteps } from '@/data/content'

export function Process() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 })

  return (
    <section id="process" aria-labelledby="process-title" className="section-y">
      <div className="container-x">
        <SectionHeading id="process-title" eyebrow="Our Process" title={<>From idea to <span className="text-accent">impact.</span></>} />

        <ol ref={ref} className="relative mt-16 grid gap-10 lg:grid-cols-4 lg:gap-6">
          {/* progress line: horizontal on desktop, vertical on mobile */}
          <div className="absolute bottom-0 left-[19px] top-0 w-px bg-line lg:inset-x-0 lg:bottom-auto lg:left-0 lg:top-[19px] lg:h-px lg:w-auto" aria-hidden="true">
            <motion.div style={{ scaleY: progress }} className="h-full w-full origin-top bg-accent lg:hidden" />
            <motion.div style={{ scaleX: progress }} className="hidden h-full w-full origin-left bg-accent lg:block" />
          </div>
          {processSteps.map((s, i) => (
            <Reveal key={s.n} as="li" delay={i * 0.1} className="relative pl-14 lg:pl-0 lg:pt-14">
              <span className="absolute left-0 top-0 grid h-10 w-10 place-items-center border border-line bg-bg font-display text-sm font-semibold text-accent">{s.n}</span>
              <h3 className="font-display text-2xl font-bold tracking-tight">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
