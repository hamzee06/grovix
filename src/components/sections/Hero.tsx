import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { scrollToId } from '@/utils/scroll'
import { HeroVisual } from './HeroVisual'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[800px] -translate-x-1/2 rounded-full bg-accent/[0.07] blur-[120px]" aria-hidden="true" />

      <div className="container-x relative grid items-center gap-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }} className="eyebrow mb-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] sm:text-xs">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            Digital Strategy • Design • Development • Growth
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.08, ease }}
            id="hero-title"
            className="h-display text-[2.6rem] sm:text-6xl lg:text-[4.4rem] xl:text-[5rem]"
          >
            We don&apos;t just build brands.{' '}
            <span className="text-accent">We build growth.</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2, ease }} className="mt-7 max-w-xl text-base leading-relaxed text-muted md:text-lg">
            GROVIX is a digital growth agency. We build high-performing websites and run SEO, social media, Meta Ads and AI automation, so businesses can establish their digital presence, attract customers and scale with confidence.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3, ease }} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href="#contact" onClick={() => scrollToId('contact')}>Start a Project</Button>
            <Button href="#services" variant="ghost" arrow={false} onClick={() => scrollToId('services')}>Explore Our Services</Button>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.25, ease }} className="lg:col-span-5">
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  )
}
