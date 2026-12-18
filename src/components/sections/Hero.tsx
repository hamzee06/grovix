import type { CSSProperties } from 'react'
import { Button } from '@/components/ui/Button'
import { scrollToId } from '@/utils/scroll'
import { HeroVisual } from './HeroVisual'

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[800px] -translate-x-1/2 rounded-full bg-accent/[0.07] blur-[120px]" aria-hidden="true" />

      <div className="container-x relative grid items-center gap-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p style={{ '--fade-y': '12px', '--fade-d': '0.6s' } as CSSProperties} className="fade-up eyebrow mb-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] sm:text-xs">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            Digital Strategy • Design • Development • Growth
          </p>

          <h1
            style={{ '--fade-y': '28px', '--fade-d': '0.8s', '--fade-delay': '0.08s' } as CSSProperties}
            id="hero-title"
            className="fade-up h-display text-[2.6rem] sm:text-6xl lg:text-[4.4rem] xl:text-[5rem]"
          >
            We don&apos;t just build brands.{' '}
            <span className="text-accent">We build growth.</span>
          </h1>

          <p style={{ '--fade-delay': '0.2s' } as CSSProperties} className="fade-up mt-7 max-w-xl text-base leading-relaxed text-muted md:text-lg">
            VIXROG is a digital growth agency. We build high-performing websites and run SEO, social media, Meta Ads and AI automation, so businesses can establish their digital presence, attract customers and scale with confidence.
          </p>

          <div style={{ '--fade-delay': '0.3s' } as CSSProperties} className="fade-up mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href="#contact" onClick={() => scrollToId('contact')}>Start a Project</Button>
            <Button href="#services" variant="ghost" arrow={false} onClick={() => scrollToId('services')}>Explore Our Services</Button>
          </div>
        </div>

        <div className="fade-scale lg:col-span-5">
          <HeroVisual />
        </div>
      </div>
    </section>
  )
}
