import { lazy, Suspense, useEffect } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Reveal } from '@/components/common/Reveal'
import { Button } from '@/components/ui/Button'
import { Mockup } from '@/components/ui/ProjectMockup'
import { projects } from '@/data/content'
import { serviceDetails, type ServiceDetail } from '@/data/serviceDetails'
import { Link } from '@/lib/router'
import { goToSection, scrollToId } from '@/utils/scroll'
import { site } from '@/data/site'

const Contact = lazy(() => import('@/components/sections/Contact').then((m) => ({ default: m.Contact })))

const DEFAULT_TITLE = 'GROVIX | Digital Growth, Web Development & Marketing Agency'

export default function ServicePage({ detail }: { detail: ServiceDetail }) {
  // Keep metadata aligned with the route during client-side navigation.
  useEffect(() => {
    const title = `${detail.title} | GROVIX`
    const url = new URL(window.location.pathname, site.url).href
    const image = new URL('/og-image.svg', site.url).href
    const tags: [string, string, string][] = [
      ['meta[name="description"]', 'content', detail.metaDescription],
      ['link[rel="canonical"]', 'href', url],
      ['meta[property="og:title"]', 'content', title],
      ['meta[property="og:description"]', 'content', detail.metaDescription],
      ['meta[property="og:url"]', 'content', url],
      ['meta[property="og:image"]', 'content', image],
      ['meta[name="twitter:title"]', 'content', title],
      ['meta[name="twitter:description"]', 'content', detail.metaDescription],
      ['meta[name="twitter:image"]', 'content', image],
    ]
    const elements = tags.map(([selector]) => document.querySelector(selector))
    const previous = elements.map((element, index) => element?.getAttribute(tags[index][1]) ?? null)
    const schema = document.querySelector('script[type="application/ld+json"]')
    const previousSchema = schema?.textContent ?? null

    document.title = title
    elements.forEach((element, index) => element?.setAttribute(tags[index][1], tags[index][2]))
    if (schema) {
      const structuredData = JSON.parse(schema.textContent || '{}')
      structuredData.url = url
      structuredData.serviceType = [detail.title]
      schema.textContent = JSON.stringify(structuredData)
    }

    return () => {
      document.title = DEFAULT_TITLE
      elements.forEach((element, index) => {
        const attribute = tags[index][1]
        const value = previous[index]
        if (value === null) element?.removeAttribute(attribute)
        else element?.setAttribute(attribute, value)
      })
      if (schema && previousSchema !== null) schema.textContent = previousSchema
    }
  }, [detail])

  const related = detail.relatedProjectIds.map((id) => projects.find((p) => p.id === id)).filter((p): p is NonNullable<typeof p> => !!p)
  const others = serviceDetails.filter((s) => s.slug !== detail.slug)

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

        {/* What you get */}
        <section aria-labelledby="inc-title" className="section-y">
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
        <section aria-labelledby="app-title" className="border-y border-line bg-surface/40 py-16 md:py-24">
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

        {/* CTA band */}
        <section aria-label="Start a project" className="border-y border-line bg-surface/40 py-16 md:py-20">
          <div className="container-x flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div>
              <h2 className="h-display text-3xl sm:text-4xl md:text-5xl">Ready to <span className="text-accent">build?</span></h2>
              <p className="mt-4 max-w-lg text-muted">Tell us about your goals for {detail.title.toLowerCase()} and we&apos;ll come back with a clear next step. No pressure, no fixed pricing pitch.</p>
            </div>
            <Button href="#contact" onClick={() => scrollToId('contact')}>Let&apos;s Build</Button>
          </div>
        </section>

        {/* Other services */}
        <section aria-labelledby="more-title" className="section-y">
          <div className="container-x">
            <h2 id="more-title" className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-accent">Explore other services</h2>
            <ul className="mt-6 flex flex-wrap gap-3">
              {others.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`} className="block border border-line px-4 py-2.5 text-sm text-muted transition-colors hover:border-accent hover:text-white">{s.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Suspense fallback={<section id="contact" className="min-h-[600px]" />}>
          <Contact defaultService={detail.inquiryValue} />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
