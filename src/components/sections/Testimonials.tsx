import { Quote } from 'lucide-react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Reveal } from '@/components/common/Reveal'
import { Button } from '@/components/ui/Button'
import { testimonials } from '@/data/content'
import { scrollToId } from '@/utils/scroll'

export function Testimonials() {
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="section-y border-y border-line bg-surface/40">
      <div className="container-x">
        <SectionHeading id="testimonials-title" eyebrow="Testimonials" title="What our clients say." />

        {testimonials.length === 0 ? (
          <Reveal className="mt-12">
            <div className="relative overflow-hidden border border-dashed border-line p-8 md:p-14">
              <Quote size={90} strokeWidth={1} className="absolute -right-4 -top-4 text-line" aria-hidden="true" />
              <p className="relative max-w-xl font-display text-2xl font-semibold leading-snug md:text-3xl">
                Client stories are on the way. We only share genuine feedback from real clients.
              </p>
              <p className="relative mt-4 max-w-md text-sm text-muted">Want to be one of the first? Tell us about your project and let&apos;s build something worth talking about.</p>
              <div className="relative mt-8"><Button href="#contact" onClick={() => scrollToId('contact')}>Start a Project</Button></div>
            </div>
          </Reveal>
        ) : (
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={i} as="article" delay={i * 0.08}>
                <figure className="card h-full p-7">
                  <Quote size={22} className="text-accent" aria-hidden="true" />
                  <blockquote className="mt-4 text-sm leading-relaxed text-muted">{t.quote}</blockquote>
                  <figcaption className="mt-6 border-t border-line pt-4">
                    {t.logo && <img src={t.logo} alt={`${t.company} logo`} loading="lazy" className="mb-3 h-6 w-auto" />}
                    <p className="font-display font-semibold">{t.name}</p>
                    <p className="text-xs text-muted">{t.designation}, {t.company}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
