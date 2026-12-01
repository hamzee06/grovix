import { lazy, Suspense } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { MobileCta } from '@/components/common/MobileCta'
import { Reveal } from '@/components/common/Reveal'
import { Button } from '@/components/ui/Button'
import { Mockup } from '@/components/ui/ProjectMockup'
import { projects } from '@/data/content'
import { serviceDetails, type ServiceDetail } from '@/data/serviceDetails'
import { Link } from '@/lib/router'
import { goToSection, scrollToId } from '@/utils/scroll'

const Contact = lazy(() => import('@/components/sections/Contact').then((m) => ({ default: m.Contact })))

export default function ServicePage({ detail }: { detail: ServiceDetail }) {
  const related = detail.relatedProjectIds.map((id) => projects.find((p) => p.id === id)).filter((p): p is NonNullable<typeof p> => !!p)
  const others = detail.related.map((slug) => serviceDetails.find((s) => s.slug === slug)).filter((x): x is ServiceDetail => !!x)

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section aria-labelledby="svc-title" className="relative overflow-hidden pb-16 pt-32 md:pb-24 md:pt-40">
          <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="container-x relative">
            <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-muted">
              <Link to="/" className="hover:text-accent">Home</Link><span aria-hidden="true">/</span>
              <a href="/#services" onClick={(e) => { e.preventDefault(); goToSection('services') }} className="hover:text-accent">Services</a><span aria-hidden="true">/</span>
              <span className="text-white">{detail.title}</span>
            </nav>
            <p className="eyebrow mb-5">{detail.category}</p>
            <h1 id="svc-title" className="h-display max-w-4xl text-[2.3rem] sm:text-5xl md:text-6xl">{detail.title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">{detail.tagline}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button href="#contact" onClick={() => scrollToId('contact')}>Let&apos;s Build</Button>
              <Button href="#related" variant="ghost" arrow={false} onClick={() => scrollToId('related')}>See Related Work</Button>
            </div>
          </div>
        </section>

        {/* Overview + fit */}
        <section aria-label="Overview" className="border-y border-line bg-surface/40 py-16 md:py-24">
          <div className="container-x grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <h2 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-accent">What it is</h2>
              <div className="mt-5 space-y-5 text-base leading-relaxed text-muted md:text-lg">
                {detail.overview.map((p) => <p key={p}>{p}</p>)}
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5">
              <h2 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-accent">Good fit for</h2>
              <ul className="mt-5 space-y-3">
                {detail.fit.map((f) => (
                  <li key={f} className="flex gap-3 text-sm leading-relaxed text-white md:text-base">
                    <Check size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />{f}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* Problems we solve */}
        <section aria-labelledby="prob-title" className="section-y">
          <div className="container-x">
            <Reveal><h2 id="prob-title" className="h-display text-3xl sm:text-4xl md:text-5xl">Problems we <span className="text-accent">solve.</span></h2></Reveal>
            <ul className="mt-10 grid gap-4 md:grid-cols-2">
              {detail.problems.map((pr, i) => (
                <Reveal key={pr} as="li" delay={(i % 2) * 0.06} className="flex gap-4 border border-line bg-surface/40 p-6">
                  <span className="font-display text-sm text-accent" aria-hidden="true">0{i + 1}</span>
                  <span className="text-sm leading-relaxed text-white md:text-base">{pr}</span>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* What you get */}
        <section aria-labelledby="inc-title" className="border-y border-line bg-surface/40 py-16 md:py-24">
          <div className="container-x">
            <Reveal><h2 id="inc-title" className="h-display text-3xl sm:text-4xl md:text-5xl">What&apos;s <span className="text-accent">included.</span></h2></Reveal>
            <div className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
              {detail.includes.map((it, i) => (
                <Reveal key={it.title} delay={(i % 3) * 0.06} className="bg-bg p-7">
                  <span className="font-display text-sm text-accent">0{i + 1}</span>
                  <h3 className="mt-3 font-display text-lg font-semibold">{it.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{it.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Approach */}
        <section aria-labelledby="app-title" className="section-y">
          <div className="container-x">
            <Reveal><h2 id="app-title" className="h-display text-3xl sm:text-4xl md:text-5xl">How we <span className="text-accent">work.</span></h2></Reveal>
            <ol className="mt-12 grid gap-6 md:grid-cols-4">
              {detail.approach.map((a, i) => (
                <Reveal key={a.title} as="li" delay={i * 0.08} className="border-t border-line pt-5">
                  <span className="font-display text-sm text-accent">0{i + 1}</span>
                  <h3 className="mt-2 font-display text-xl font-bold uppercase">{a.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{a.text}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* Benefits and use cases */}
        {(detail.benefits || detail.useCases) && (
          <section aria-labelledby="ben-title" className="border-y border-line bg-surface/40 py-16 md:py-24">
            <div className="container-x grid gap-14 lg:grid-cols-2">
              {detail.benefits && (
                <Reveal>
                  <h2 id="ben-title" className="h-display text-3xl sm:text-4xl">Benefits you can <span className="text-accent">expect.</span></h2>
                  <ul className="mt-8 space-y-4">
                    {detail.benefits.map((b) => (
                      <li key={b} className="flex gap-3 text-base leading-relaxed text-white"><Check size={18} className="mt-1 shrink-0 text-accent" aria-hidden="true" />{b}</li>
                    ))}
                  </ul>
                  <p className="mt-6 text-xs text-muted">We describe what good work looks like. We don&apos;t promise rankings, sales or specific figures, because those depend on factors beyond any agency&apos;s control.</p>
                </Reveal>
              )}
              {detail.useCases && (
                <Reveal delay={0.1}>
                  <h2 className="h-display text-3xl sm:text-4xl">Common <span className="text-accent">use cases.</span></h2>
                  <ul className="mt-8 space-y-5">
                    {detail.useCases.map((u) => (
                      <li key={u.title} className="border-l-2 border-accent/60 pl-5">
                        <h3 className="font-display text-lg font-semibold">{u.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted">{u.text}</p>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              )}
            </div>
          </section>
        )}

        {/* Related work */}
        <section id="related" aria-labelledby="rel-title" className="section-y">
          <div className="container-x">
            <Reveal><h2 id="rel-title" className="h-display text-3xl sm:text-4xl md:text-5xl">Related <span className="text-accent">work.</span></h2></Reveal>
            {related.length > 0 ? (
              <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {related.map((p, i) => (
                  <Reveal key={p.id} as="article" delay={i * 0.08}>
                    <div className="group card h-full overflow-hidden transition-colors hover:border-accent/50">
                      <div className="relative aspect-[16/10] overflow-hidden border-b border-line"><Mockup p={p} /></div>
                      <div className="p-6">
                        <p className="text-xs uppercase tracking-widest text-muted">{p.industry}</p>
                        <h3 className="mt-2 font-display text-xl font-semibold">{p.name}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted">{p.description}</p>
                        {p.url ? (
                          <a href={p.url} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium hover:text-accent">Visit site <ArrowUpRight size={16} aria-hidden="true" /></a>
                        ) : null}
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            ) : (
              <Reveal className="mt-10">
                <div className="border border-dashed border-line p-8 md:p-10">
                  <p className="max-w-xl font-display text-xl font-semibold leading-snug md:text-2xl">We don&apos;t have a published project for this service yet. Real work will appear here as it launches.</p>
                  <a href="/#work" onClick={(e) => { e.preventDefault(); goToSection('work') }} className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline">See all our work <ArrowUpRight size={16} aria-hidden="true" /></a>
                </div>
              </Reveal>
            )}
          </div>
        </section>

        {/* FAQ */}
        <section aria-labelledby="sfaq-title" className="border-y border-line bg-surface/40 py-16 md:py-24">
          <div className="container-x grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-4"><h2 id="sfaq-title" className="h-display text-3xl sm:text-4xl">Frequently asked <span className="text-accent">questions.</span></h2></Reveal>
            <div className="lg:col-span-8">
              {detail.faqs.map((f) => (
                <div key={f.q} className="border-t border-line py-6 last:border-b">
                  <h3 className="font-display text-lg font-medium md:text-xl">{f.q}</h3>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted md:text-base">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA band */}
        <section aria-label="Start a project" className="py-16 md:py-20">
          <div className="container-x flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div>
              <h2 className="h-display text-3xl sm:text-4xl md:text-5xl">Ready to <span className="text-accent">build?</span></h2>
              <p className="mt-4 max-w-lg text-muted">Tell us about your goals for {detail.title.toLowerCase()} and we&apos;ll come back with a clear next step. No pressure, no fixed pricing pitch.</p>
            </div>
            <Button href="#contact" onClick={() => scrollToId('contact')}>Let&apos;s Build</Button>
          </div>
        </section>

        {/* Related services (internal links) */}
        <section aria-labelledby="more-title" className="border-y border-line bg-surface/40 py-16 md:py-20">
          <div className="container-x">
            <h2 id="more-title" className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-accent">Related services</h2>
            <ul className="mt-6 grid gap-4 md:grid-cols-3">
              {others.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`} className="group block h-full border border-line p-6 transition-colors hover:border-accent">
                    <span className="flex items-center justify-between gap-3 font-display text-lg font-semibold">{s.title}<ArrowUpRight size={18} className="shrink-0 text-accent" aria-hidden="true" /></span>
                    <span className="mt-2 block text-sm leading-relaxed text-muted">{s.tagline}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-muted">Not sure which service fits? <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToId('contact') }} className="text-accent hover:underline">Tell us about your goals</a> or see <Link to="/" className="text-accent hover:underline">all GROVIX services</Link>.</p>
          </div>
        </section>

        <Suspense fallback={<section id="contact" className="min-h-[600px]" />}>
          <Contact defaultService={detail.inquiryValue} />
        </Suspense>
      </main>
      <Footer />
      <MobileCta />
    </>
  )
}
