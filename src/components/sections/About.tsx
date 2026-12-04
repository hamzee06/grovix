import { User } from 'lucide-react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Reveal } from '@/components/common/Reveal'
import { GithubIcon, LinkedinIcon } from '@/components/ui/SocialIcons'
import { founders } from '@/data/content'
import { site } from '@/data/site'

const blocks = [
  { t: 'Our Story', d: 'VIXROG was founded on a simple belief: every business deserves the opportunity to grow in the digital world. By combining technology, creative thinking, and strategic marketing, we help businesses turn ideas into meaningful digital experiences.' },
  { t: 'Our Mission', d: 'To help businesses establish their digital presence, attract customers, and grow with confidence through technology, creativity, and strategy.' },
  { t: 'Our Vision', d: 'To be a trusted digital growth partner for ambitious businesses, locally and around the world.' },
]

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-y border-t border-line">
      <div className="container-x">
        <SectionHeading id="about-title" eyebrow="About VIXROG" title={<>Three minds. One vision. <span className="text-accent">Unlimited possibilities.</span></>} />

        <div className="mt-14 grid gap-px border border-line bg-line md:grid-cols-3">
          {blocks.map((b, i) => (
            <Reveal key={b.t} delay={i * 0.08} className="bg-bg p-7 md:p-8">
              <h3 className="font-display text-lg font-semibold text-accent">{b.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{b.d}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {founders.map((f, i) => (
            <Reveal key={i} as="article" delay={i * 0.1}>
              <div className="card group h-full overflow-hidden transition-colors hover:border-accent/50">
                <div className="relative aspect-[4/4.2] border-b border-line bg-gradient-to-br from-surface to-bg">
                  {f.image ? (
                    <img src={f.image} alt={`${f.name}, VIXROG founder`} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                  ) : (
                    <div className="grid h-full place-items-center text-line" role="img" aria-label="Founder photo placeholder"><User size={72} strokeWidth={1} /></div>
                  )}
                  {site.showPlaceholderHints && !f.image && <span className="placeholder-hint absolute left-3 top-3 ml-0 bg-bg">Photo placeholder</span>}
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-semibold">{f.name}</h3>
                  <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                    {([
                      { label: 'LinkedIn', href: f.linkedin, Icon: LinkedinIcon },
                      { label: 'GitHub', href: f.github, Icon: GithubIcon },
                    ] as const).map(({ label, href, Icon }) =>
                      href ? (
                        <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${f.name} on ${label}`} className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent"><Icon /> {label}</a>
                      ) : (
                        <span key={label} className="inline-flex items-center gap-2 text-sm text-muted/60"><Icon /> {label}{site.showPlaceholderHints && <span className="placeholder-hint">Link placeholder</span>}</span>
                      ),
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
