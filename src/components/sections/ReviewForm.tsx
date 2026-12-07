import { useRef, useState, type FormEvent } from 'react'
import { Check, LoaderCircle, Star, TriangleAlert } from 'lucide-react'
import { site } from '@/data/site'
import { ReviewError, submitReview } from '@/services/reviews'
import { emptyReview, validateReview, type ReviewErrors, type ReviewInput } from '@/utils/reviewValidation'
import { trackEvent } from '@/lib/analytics'

type Status = 'idle' | 'loading' | 'success' | 'error'

const messages: Record<ReviewError['code'], string> = {
  validation: 'Please check the highlighted fields and try again.',
  rate: 'You have already sent reviews recently. Thank you! Please try again tomorrow.',
  spam: 'We could not verify this submission. Please wait a few seconds and try again.',
  config: 'The review form is not connected yet. Please contact us by email instead.',
  network: 'Something went wrong while sending your review. Please try again in a moment.',
}

const field = 'w-full border bg-surface px-4 py-3.5 text-sm text-white placeholder:text-muted/60 transition-colors focus:border-accent focus:outline-none'

export function Stars({ value, size = 16 }: { value: number; size?: number }) {
  return (
    <span className="inline-flex gap-0.5" role="img" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} size={size} aria-hidden="true" className={n <= value ? 'fill-accent text-accent' : 'text-line'} />
      ))}
    </span>
  )
}

/** Public form clients use to leave a written and/or video review. Reviews are moderated before they appear. */
export function ReviewForm() {
  const [form, setForm] = useState<ReviewInput>(emptyReview)
  const [errors, setErrors] = useState<ReviewErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [errMsg, setErrMsg] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const startedAt = useRef(Date.now())

  const set = <K extends keyof ReviewInput>(k: K, v: ReviewInput[K]) => {
    setForm((f) => ({ ...f, [k]: v }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }
  const text = (k: 'fullName' | 'email' | 'companyName' | 'role' | 'reviewText' | 'videoUrl') => ({
    id: `r-${k}`, value: form[k], onChange: (e: { target: { value: string } }) => set(k, e.target.value),
    'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `re-${k}` : undefined,
    className: `${field} ${errors[k] ? 'border-red-500/70' : 'border-line'}`,
  })
  const Err = ({ k }: { k: keyof ReviewInput }) =>
    errors[k] ? <p id={`re-${k}`} role="alert" className="mt-1.5 text-xs text-red-400">{errors[k]}</p> : null
  const label = (k: string, t: string, optional = false) => (
    <label htmlFor={`r-${k}`} className="mb-2 block text-xs font-medium uppercase tracking-wider text-muted">
      {t} {optional && <span className="normal-case tracking-normal text-muted/60">(optional)</span>}
    </label>
  )

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (status === 'loading') return
    const v = validateReview(form)
    setErrors(v)
    if (Object.keys(v).length) {
      setStatus('error'); setErrMsg(messages.validation)
      document.getElementById(`r-${Object.keys(v)[0]}`)?.focus()
      return
    }
    setStatus('loading')
    try {
      await submitReview(form, { honeypot, startedAt: startedAt.current })
      trackEvent('review_submitted', { has_video: !!form.videoUrl })
      setStatus('success'); setForm(emptyReview)
    } catch (err) {
      setStatus('error')
      setErrMsg(messages[err instanceof ReviewError ? err.code : 'network'])
    }
  }

  if (status === 'success') {
    return (
      <div className="py-12 text-center" role="status">
        <span className="mx-auto grid h-14 w-14 place-items-center bg-accent text-bg"><Check size={28} /></span>
        <h2 className="mt-6 font-display text-3xl font-bold">Thank you!</h2>
        <p className="mx-auto mt-3 max-w-sm text-sm text-muted">Your review has been received. We check every review before it goes live, so it may take a little while to appear.</p>
      </div>
    )
  }

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2" aria-busy={status === 'loading'}>
      <div>{label('fullName', 'Your Name')}<input {...text('fullName')} type="text" autoComplete="name" maxLength={100} placeholder="Your name" /><Err k="fullName" /></div>
      <div className="sm:col-span-2">{label('email', 'Your Email')}<input {...text('email')} type="email" autoComplete="email" maxLength={254} placeholder="you@company.com" /><p className="mt-1.5 text-xs text-muted/70">Only used to verify that you are a real client. It is never published.</p><Err k="email" /></div>
      <div>{label('companyName', 'Company', true)}<input {...text('companyName')} type="text" autoComplete="organization" maxLength={120} placeholder="Company or business" /><Err k="companyName" /></div>
      <div className="sm:col-span-2">{label('role', 'Your Role', true)}<input {...text('role')} type="text" maxLength={100} placeholder="e.g. Founder, Marketing Manager" /><Err k="role" /></div>

      <fieldset className="sm:col-span-2" aria-describedby={errors.rating ? 're-rating' : undefined}>
        <legend className="mb-2 block text-xs font-medium uppercase tracking-wider text-muted">Your Rating</legend>
        <div className="flex gap-1" role="radiogroup" aria-label="Rating">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n} type="button" role="radio" aria-checked={form.rating === n} aria-label={`${n} star${n > 1 ? 's' : ''}`}
              onClick={() => set('rating', n)}
              className="p-1 transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
            >
              <Star size={30} aria-hidden="true" className={n <= form.rating ? 'fill-accent text-accent' : 'text-line'} />
            </button>
          ))}
        </div>
        <Err k="rating" />
      </fieldset>

      <div className="sm:col-span-2">
        {label('reviewText', 'Your Review')}
        <textarea {...text('reviewText')} rows={5} maxLength={1500} placeholder="What did we do for you, and how was the experience?" />
        <Err k="reviewText" />
      </div>
      <div className="sm:col-span-2">
        {label('videoUrl', 'Video Review Link', true)}
        <input {...text('videoUrl')} type="text" inputMode="url" maxLength={300} placeholder="https://youtube.com/..." />
        <p className="mt-1.5 text-xs text-muted/70">Recorded a video? Upload it to YouTube (unlisted is fine), Google Drive or Loom and paste the link here. Make sure anyone with the link can watch it.</p>
        <Err k="videoUrl" />
      </div>

      <div className="sm:col-span-2">
        <label className="flex cursor-pointer items-start gap-3 text-sm text-muted">
          <input
            id="r-consent" type="checkbox" checked={form.consent} onChange={(e) => set('consent', e.target.checked)}
            aria-invalid={!!errors.consent} aria-describedby={errors.consent ? 're-consent' : undefined}
            className="mt-1 h-4 w-4 shrink-0 accent-[#A3E635]"
          />
          <span>I confirm this review is honest, and I allow VIXROG to publish it on this website with my name, company and role as entered above.</span>
        </label>
        <Err k="consent" />
      </div>

      {/* Honeypot: hidden from people and assistive tech; bots tend to fill it */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Leave this field empty<input type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} /></label>
      </div>

      <div className="sm:col-span-2">
        {status === 'error' && (
          <p role="alert" className="mb-4 flex items-start gap-2 border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-300">
            <TriangleAlert size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
            <span>{errMsg}{site.email && <> You can also email <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>.</>}</span>
          </p>
        )}
        <button type="submit" disabled={status === 'loading'} className="inline-flex w-full items-center justify-center gap-2 bg-accent px-6 py-4 font-display text-sm font-semibold uppercase tracking-wider text-bg transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto">
          {status === 'loading' ? (<><LoaderCircle size={16} className="animate-spin" aria-hidden="true" /> Sending…</>) : 'Submit Review'}
        </button>
        <p className="mt-4 text-xs text-muted/70">Reviews are checked before publishing. Your email is kept private and is never shown on the website.</p>
      </div>
    </form>
  )
}
