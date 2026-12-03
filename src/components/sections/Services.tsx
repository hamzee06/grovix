import { motion } from 'framer-motion'
import { ArrowUpRight, Briefcase, Compass, Globe, Heart, Megaphone, MessageCircle, Search, Share2, Workflow, Wrench } from 'lucide-react'
import type { ReactNode } from 'react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Reveal } from '@/components/common/Reveal'
import { FacebookIcon, InstagramIcon, LinkedinIcon } from '@/components/ui/SocialIcons'
import { services } from '@/data/services'
import { ServiceGroups } from './ServiceGroups'
import { Link } from '@/lib/router'
import type { ServiceKey } from '@/types'

const icons: Record<ServiceKey, ReactNode> = {
  audit: <Wrench size={22} />,
  web: <Globe size={22} />, seo: <Search size={22} />, social: <Share2 size={22} />,
  ads: <Megaphone size={22} />, bizdev: <Briefcase size={22} />, automation: <Workflow size={22} />, strategy: <Compass size={22} />,
}

// Layout variation: bento spans on large screens
const spans: Record<ServiceKey, string> = {
  audit: 'lg:col-span-12',
  web: 'lg:col-span-7', seo: 'lg:col-span-5', social: 'lg:col-span-4',
  ads: 'lg:col-span-4', bizdev: 'lg:col-span-4', automation: 'lg:col-span-12', strategy: 'lg:col-span-12',
}

const wide = (k: ServiceKey) => k === 'strategy' || k === 'automation' || k === 'audit'

function Visual({ k }: { k: ServiceKey }) {
  const base = 'pointer-events-none select-none'
  switch (k) {
    case 'audit': {
      const sequence = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
      }
      const step = {
        hidden: { opacity: 0, y: 8, scale: 0.96 },
        visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.35, ease: 'easeOut' } },
        hover: { y: -3, borderColor: '#A3E635', color: '#fff', transition: { duration: 0.2 } },
      }
      const connector = {
        hidden: { opacity: 0, scaleX: 0 },
        visible: { opacity: 1, scaleX: 1, transition: { duration: 0.3, ease: 'easeOut' } },
        hover: { opacity: 1, scaleX: 1.15, transition: { duration: 0.2 } },
      }
      return (
        <motion.div
          variants={sequence}
          initial="hidden"
          whileInView="visible"
          whileHover="hover"
          viewport={{ margin: '-40px' }}
          className={`${base} mt-8 flex flex-wrap items-center gap-2 sm:gap-3`}
          aria-hidden="true"
        >
          {['Audit', 'Fix', 'Deploy', 'Handover'].map((t, i) => (
            <div key={t} className="flex items-center gap-2 sm:gap-3">
              <motion.span variants={step} className="border border-line px-3 py-1.5 text-xs text-muted transition-colors group-hover:border-accent/60 group-hover:text-white">{t}</motion.span>
              {i < 3 && <motion.span variants={connector} className="hidden h-px w-6 origin-left bg-accent sm:block" />}
            </div>
          ))}
        </motion.div>
      )
    }
    case 'web':
      return (
        <div className={`${base} mt-8 border border-line bg-bg p-3`} aria-hidden="true">
          <div className="mb-2 flex gap-1"><i className="h-1.5 w-1.5 rounded-full bg-line" /><i className="h-1.5 w-1.5 rounded-full bg-line" /><i className="h-1.5 w-1.5 rounded-full bg-line" /></div>
          <div className="grid grid-cols-5 gap-2"><div className="col-span-3 space-y-2"><div className="h-3 w-3/4 bg-white/80" /><div className="h-3 w-1/2 bg-white/80" /><div className="h-6 w-16 bg-accent transition-all duration-500 group-hover:w-28" /></div><div className="col-span-2 h-16 border border-line" /></div>
        </div>
      )
    case 'seo':
      return (
        <div className={`${base} mt-8 space-y-2`} aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <div key={i} className={`flex items-center gap-2 border border-line bg-bg px-3 py-2 transition-transform duration-500 ${i === 0 ? 'group-hover:-translate-y-0 border-accent/50' : ''}`}>
              <span className={`text-[10px] ${i === 0 ? 'text-accent' : 'text-muted'}`}>#{i + 1}</span>
              <span className="h-1.5 flex-1 bg-line" /><span className="h-1.5 w-8 bg-line" />
            </div>
          ))}
        </div>
      )
    case 'social': {
      const sequence = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.08 } },
        hover: { transition: { staggerChildren: 0.14 } },
      }
      const post = {
        hidden: { opacity: 0, y: 8, scale: 0.96 },
        visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.35, ease: 'easeOut' } },
        hover: { y: -3, borderColor: '#A3E635', transition: { duration: 0.2 } },
      }
      const channels = [
        { name: 'Instagram', type: 'REEL', Icon: InstagramIcon, engagement: '1.2k' },
        { name: 'LinkedIn', type: 'POST', Icon: LinkedinIcon, engagement: '860' },
        { name: 'Facebook', type: 'STORY', Icon: FacebookIcon, engagement: '2.4k' },
      ]
      return (
        <motion.div
          variants={sequence}
          initial="hidden"
          whileInView="visible"
          whileHover="hover"
          viewport={{ margin: '-40px' }}
          className="mt-8 grid select-none grid-cols-3 gap-2"
          aria-hidden="true"
        >
          {channels.map(({ name, type, Icon, engagement }, i) => (
            <motion.div key={name} variants={post} className="border border-line bg-bg p-2">
              <div className="flex items-center justify-between text-accent">
                <Icon width={13} height={13} />
                <span className="h-1 w-4 bg-line" />
              </div>
              <div className={`relative mt-2 aspect-square overflow-hidden ${i === 1 ? 'bg-accent/15' : 'bg-surface'}`}>
                <span className={`absolute left-2 top-2 h-4 w-4 rounded-full ${i === 1 ? 'bg-accent' : 'bg-line'}`} />
                <span className="absolute bottom-3 left-2 h-1 w-3/5 bg-white/70" />
                <span className="absolute bottom-1.5 left-2 h-1 w-2/5 bg-line" />
              </div>
              <div className="mt-2 flex items-center justify-between text-[8px] uppercase tracking-wider text-muted">
                <span>{type}</span>
                <span className="flex items-center gap-1 text-accent"><Heart size={9} />{engagement}</span>
              </div>
              <div className="mt-1 flex items-center gap-1 text-muted/70">
                <MessageCircle size={9} />
                <span className="h-1 w-5 bg-line" />
                <span className="h-1 w-3 bg-line" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      )
    }
    case 'ads':
      return (
        <div className={`${base} mt-8 flex items-center gap-1`} aria-hidden="true">
          {[100, 70, 45, 25].map((w, i) => <div key={i} className="h-8 bg-line transition-colors duration-500 group-hover:bg-accent" style={{ width: `${w / 2.2}%`, clipPath: 'polygon(0 0,100% 15%,100% 85%,0 100%)', transitionDelay: `${i * 80}ms` }} />)}
        </div>
      )
    case 'bizdev':
      return (
        <svg viewBox="0 0 200 60" className={`${base} mt-8 h-14 w-full`} aria-hidden="true">
          <path d="M0 50 L40 40 L80 44 L120 24 L160 18 L200 4" fill="none" stroke="#272A32" strokeWidth="2" />
          <path d="M0 50 L40 40 L80 44 L120 24 L160 18 L200 4" fill="none" stroke="#A3E635" strokeWidth="2" strokeDasharray="260" strokeDashoffset="260" className="transition-all duration-1000 group-hover:[stroke-dashoffset:0]" />
        </svg>
      )
    case 'automation':
      return (
        <div className={`${base} hidden items-center gap-3 md:flex`} aria-hidden="true">
          {['Trigger', 'Workflow', 'Action', 'Done'].map((t, i) => (
            <div key={t} className="flex items-center gap-3"><span className="border border-line px-3 py-1.5 text-xs text-muted transition-colors group-hover:border-accent/60 group-hover:text-white">{t}</span>{i < 3 && <span className="h-px w-6 bg-accent" />}</div>
          ))}
        </div>
      )
    case 'strategy':
      return (
        <div className={`${base} hidden items-center gap-3 md:flex`} aria-hidden="true">
          {['Goals', 'Roadmap', 'Execution', 'Review'].map((t, i) => (
            <div key={t} className="flex items-center gap-3"><span className="border border-line px-3 py-1.5 text-xs text-muted transition-colors group-hover:border-accent/60 group-hover:text-white">{t}</span>{i < 3 && <span className="h-px w-6 bg-accent" />}</div>
          ))}
        </div>
      )
  }
}

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="section-y">
      <div className="container-x">
        <SectionHeading id="services-title" eyebrow="Services" title="What we do." text="Everything your business needs to compete, connect, and grow in the digital world." />

        <div className="mt-16 grid gap-4 lg:grid-cols-12">
          {services.map((s, i) => (
            <Reveal key={s.key} delay={(i % 3) * 0.08} className={spans[s.key]} as="article">
              <motion.div id={s.key === 'audit' ? 'ai-site-audit' : undefined} variants={{ hover: { y: -4 } }} whileHover="hover" transition={{ duration: 0.3 }} className={`card group relative flex h-full flex-col overflow-hidden p-7 transition-colors duration-300 hover:border-accent/50 md:p-8 ${wide(s.key) ? 'lg:flex-row lg:items-center lg:gap-12' : ''}`}>
                <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent/0 blur-3xl transition-colors duration-500 group-hover:bg-accent/15" aria-hidden="true" />
                <div className={wide(s.key) ? 'lg:w-1/2' : ''}>
                  <div className="mb-6 flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center border border-line text-accent transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-bg">{icons[s.key]}</span>
                    <span className="font-display text-sm text-muted/60">0{i + 1}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold leading-tight md:text-2xl">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{s.description}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {s.capabilities.map((c) => <li key={c} className="border border-line px-2.5 py-1 text-xs text-muted transition-colors group-hover:text-white">{c}</li>)}
                  </ul>
                </div>
                <div className={`flex flex-1 flex-col justify-between ${wide(s.key) ? 'lg:items-start' : ''}`}>
                  <Visual k={s.key} />
                  <Link to={`/services/${s.slug}`} aria-label={`Learn more about ${s.title}`} className="mt-8 inline-flex items-center gap-1.5 self-start text-sm font-medium text-white transition-colors hover:text-accent">
                    Learn more <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
        <ServiceGroups />
      </div>
    </section>
  )
}
