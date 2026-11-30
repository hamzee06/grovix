import { SectionHeading } from '@/components/common/SectionHeading'
import { Reveal } from '@/components/common/Reveal'
import { whyPoints } from '@/data/content'

export function WhyGrovix() {
  return (
    <section id="why" aria-labelledby="why-title" className="section-y border-y border-line bg-surface/40">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading id="why-title" eyebrow="Why GROVIX" title={<>Why businesses choose <span className="text-accent">GROVIX.</span></>} />
          </div>
        </div>
        <ol className="lg:col-span-7">
          {whyPoints.map((p, i) => (
            <Reveal key={p.title} as="li" delay={0.04 * i} className="group grid grid-cols-[3.5rem_1fr] items-baseline gap-4 border-t border-line py-7 last:border-b md:grid-cols-[5rem_1fr]">
              <span className="font-display text-4xl font-bold text-transparent transition-colors duration-300 [-webkit-text-stroke:1px_#3f3f46] group-hover:text-accent group-hover:[-webkit-text-stroke:1px_#A3E635] md:text-5xl">0{i + 1}</span>
              <div className="transition-transform duration-300 group-hover:translate-x-2">
                <h3 className="font-display text-xl font-semibold md:text-2xl">{p.title}</h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-muted md:text-base">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
