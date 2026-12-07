import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ExternalLink, Play, Quote } from 'lucide-react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Reveal } from '@/components/common/Reveal'
import { Button } from '@/components/ui/Button'
import { Stars } from '@/components/sections/ReviewForm'
import { testimonials } from '@/data/content'
import { Link } from '@/lib/router'
import { fetchApprovedReviews, type PublicReview } from '@/services/reviews'
import { youtubeId } from '@/utils/reviewValidation'
import { scrollToId } from '@/utils/scroll'

/** Click-to-play: nothing from YouTube loads until the visitor presses play. */
function VideoReview({ url, name }: { url: string; name: string }) {
  const [play, setPlay] = useState(false)
  const id = youtubeId(url)
  if (!id) {
    return (
      <a href={url} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline">
        Watch video review <ExternalLink size={14} aria-hidden="true" />
      </a>
    )
  }
  return (
    <div className="mt-5 aspect-video w-full overflow-hidden border border-line bg-bg">
      {play ? (
        <iframe
          className="h-full w-full" src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={`Video review from ${name}`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <button type="button" onClick={() => setPlay(true)} aria-label={`Play video review from ${name}`} className="group grid h-full w-full place-items-center">
          <span className="grid h-14 w-14 place-items-center bg-accent text-bg transition-transform group-hover:scale-110"><Play size={22} aria-hidden="true" /></span>
          <span className="sr-only">Play video</span>
        </button>
      )}
    </div>
  )
}

export function Testimonials() {
  const [live, setLive] = useState<PublicReview[]>([])
  const ref = useRef<HTMLElement>(null)

  // Approved reviews are fetched only when the section is about to scroll into view
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ctrl = new AbortController()
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      fetchApprovedReviews(ctrl.signal).then(setLive)
    }, { rootMargin: '400px' })
    io.observe(el)
    return () => { io.disconnect(); ctrl.abort() }
  }, [])

  const items = [
    ...testimonials.map((t) => ({ key: `s-${t.name}`, name: t.name, subtitle: `${t.designation}, ${t.company}`, rating: 0, text: t.quote, videoUrl: '', logo: t.logo })),
    ...live.map((r) => ({ key: r.id, name: r.name, subtitle: [r.role, r.company].filter(Boolean).join(', '), rating: r.rating, text: r.text, videoUrl: r.videoUrl, logo: undefined as string | undefined })),
  ]

  return (
    <section ref={ref} id="testimonials" aria-labelledby="testimonials-title" className="section-y border-y border-line bg-surface/40">
      <div className="container-x">
        <SectionHeading id="testimonials-title" eyebrow="Testimonials" title="What our clients say." />

        {items.length === 0 ? (
          <Reveal className="mt-12">
            <div className="relative overflow-hidden border border-dashed border-line p-8 md:p-14">
              <Quote size={90} strokeWidth={1} className="absolute -right-4 -top-4 text-line" aria-hidden="true" />
              <p className="relative max-w-xl font-display text-2xl font-semibold leading-snug md:text-3xl">
                Client stories are on the way. We only share genuine feedback from real clients.
              </p>
              <p className="relative mt-4 max-w-md text-sm text-muted">Already worked with us? Share your experience in writing or on video. Thinking about a project? Tell us about it.</p>
              <div className="relative mt-8 flex flex-col gap-3 sm:flex-row">
                <Link to="/review" className="group inline-flex items-center justify-center gap-2 bg-accent px-6 py-3.5 font-display text-sm font-semibold uppercase tracking-wider text-bg transition-colors hover:bg-white">Leave a Review <ArrowUpRight size={16} aria-hidden="true" /></Link>
                <Button href="#contact" variant="ghost" arrow={false} onClick={() => scrollToId('contact')}>Start a Project</Button>
              </div>
            </div>
          </Reveal>
        ) : (
          <>
            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {items.map((t, i) => (
                <Reveal key={t.key} as="article" delay={(i % 3) * 0.08}>
                  <figure className="card flex h-full flex-col p-7">
                    {t.rating ? <Stars value={t.rating} /> : <Quote size={22} className="text-accent" aria-hidden="true" />}
                    {t.text && <blockquote className="mt-4 text-sm leading-relaxed text-muted">{t.text}</blockquote>}
                    {t.videoUrl && <VideoReview url={t.videoUrl} name={t.name} />}
                    <div className="min-h-6 flex-1" />
                    <figcaption className="border-t border-line pt-4">
                      {t.logo && <img src={t.logo} alt={`${t.name} company logo`} loading="lazy" className="mb-3 h-6 w-auto" />}
                      <p className="font-display font-semibold">{t.name}</p>
                      {t.subtitle && <p className="text-xs text-muted">{t.subtitle}</p>}
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
            <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-line pt-8 sm:flex-row sm:items-center">
              <p className="text-sm text-muted">Worked with us? We would love to hear from you.</p>
              <Link to="/review" className="group inline-flex items-center gap-2 border border-line px-6 py-3.5 font-display text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:border-accent hover:text-accent">Leave a Review <ArrowUpRight size={16} aria-hidden="true" /></Link>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
