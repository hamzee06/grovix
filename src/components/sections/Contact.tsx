import { useEffect, useRef, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, LoaderCircle, TriangleAlert } from 'lucide-react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Reveal } from '@/components/common/Reveal'
import { ContactRow, getContactItems } from '@/components/common/ContactLinks'
import { budgetOptions, serviceOptions } from '@/data/content'
import { site } from '@/data/site'
import { trackLead } from '@/lib/analytics'
import { InquiryError, submitInquiry } from '@/services/inquiries'
import { validateInquiry, type FieldErrors } from '@/utils/validation'
import type { InquiryInput } from '@/types'

const empty: InquiryInput = { fullName: '', email: '', companyName: '', websiteUrl: '', selectedServices: '', estimatedBudget: '', projectDescription: '' }
type Status = 'idle' | 'loading' | 'success' | 'error'

const messages: Record<InquiryError['code'], string> = {
  validation: 'Please check the highlighted fields and try again.',
  rate: 'You have sent several inquiries recently. Please wait a little before sending another.',
  spam: 'We could not verify this submission. Please wait a few seconds and try again.',
  config: 'The inquiry form is not connected yet. Please contact us by email instead.',
  network: 'Something went wrong while sending your inquiry. Please try again in a moment.',
}

const field = 'w-full border bg-surface px-4 py-3.5 text-sm text-white placeholder:text-muted/60 transition-colors focus:border-accent focus:outline-none'

export function Contact({ defaultService = '' }: { defaultService?: string }) {
  const [form, setForm] = useState<InquiryInput>({ ...empty, selectedServices: defaultService })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [errMsg, setErrMsg] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const startedAt = useRef(Date.now())

  useEffect(() => {
    const on = (e: Event) => setForm((f) => ({ ...f, selectedServices: (e as CustomEvent<string>).detail }))
    window.addEventListener('vixrog:select-service', on)
    return () => window.removeEventListener('vixrog:select-service', on)
  }, [])

  const set = (k: keyof InquiryInput) => (e: { target: { value: string } }) => {
    setForm((f) => ({ ...f, [k]: e.target.value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (status === 'loading') return
    const v = validateInquiry(form)
    setErrors(v)
    if (Object.keys(v).length) {
      setStatus('error'); setErrMsg(messages.validation)
      document.getElementById(`f-${Object.keys(v)[0]}`)?.focus()
      return
    }
    setStatus('loading')
    try {
      await submitInquiry(form, { honeypot, startedAt: startedAt.current })
      trackLead(form.selectedServices)
      setStatus('success'); setForm(empty)
    } catch (err) {
      setStatus('error')
      setErrMsg(messages[err instanceof InquiryError ? err.code : 'network'])
    }
  }

  const Err = ({ k }: { k: keyof InquiryInput }) =>
    errors[k] ? <p id={`e-${k}`} role="alert" className="mt-1.5 text-xs text-red-400">{errors[k]}</p> : null
  const props = (k: keyof InquiryInput) => ({
    id: `f-${k}`, value: form[k], onChange: set(k), 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `e-${k}` : undefined,
    className: `${field} ${errors[k] ? 'border-red-500/70' : 'border-line'}`,
  })
  const label = (k: string, text: string, optional = false) => (
    <label htmlFor={`f-${k}`} className="mb-2 block text-xs font-medium uppercase tracking-wider text-muted">
      {text} {optional && <span className="normal-case tracking-normal text-muted/60">(optional)</span>}
    </label>
  )

  return (
    <section id="contact" aria-labelledby="contact-title" className="section-y relative overflow-hidden border-t border-line">
      <div className="pointer-events-none absolute -bottom-40 right-0 h-[420px] w-[600px] rounded-full bg-accent/[0.06] blur-[120px]" aria-hidden="true" />
      <div className="container-x relative grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading id="contact-title" eyebrow="Contact" title={<>Let&apos;s build something that <span className="text-accent">grows your business.</span></>} text="Have an idea, a business challenge, or a project in mind? Let's discuss how VIXROG can help." />
          <Reveal delay={0.1}>
            <ul className="mt-10 space-y-4 border-t border-line pt-8">
              {getContactItems().map((i) => <li key={i.label}><ContactRow item={i} /></li>)}
            </ul>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-7" delay={0.1}>
          <div className="card relative p-6 md:p-10">
            <AnimatePresence mode="wait" initial={false}>
              {status === 'success' ? (
                <motion.div key="ok" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="py-12 text-center" role="status">
                  <span className="mx-auto grid h-14 w-14 place-items-center bg-accent text-bg"><Check size={28} /></span>
                  <h3 className="mt-6 font-display text-3xl font-bold">Inquiry received.</h3>
                  <p className="mx-auto mt-3 max-w-sm text-sm text-muted">Thank you for reaching out. The VIXROG team will review your project and get back to you soon.</p>
                  <button type="button" onClick={() => { setStatus('idle'); startedAt.current = Date.now() }} className="mt-8 text-sm text-accent underline-offset-4 hover:underline">Send another inquiry</button>
                </motion.div>
              ) : (
                <motion.form key="form" noValidate onSubmit={onSubmit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid gap-5 sm:grid-cols-2" aria-busy={status === 'loading'}>
                  <div>{label('fullName', 'Full Name')}<input {...props('fullName')} type="text" autoComplete="name" maxLength={100} placeholder="Your name" /><Err k="fullName" /></div>
                  <div>{label('email', 'Business Email')}<input {...props('email')} type="email" autoComplete="email" maxLength={254} placeholder="you@company.com" /><Err k="email" /></div>
                  <div>{label('companyName', 'Company Name')}<input {...props('companyName')} type="text" autoComplete="organization" maxLength={120} placeholder="Company" /><Err k="companyName" /></div>
                  <div>{label('websiteUrl', 'Website URL', true)}<input {...props('websiteUrl')} type="text" inputMode="url" autoComplete="url" maxLength={300} placeholder="www.company.com" /><Err k="websiteUrl" /></div>
                  <div>
                    {label('selectedServices', 'Service Required')}
                    <select {...props('selectedServices')}><option value="">Select a service</option>{serviceOptions.map((o) => <option key={o} value={o}>{o}</option>)}</select>
                    <Err k="selectedServices" />
                  </div>
                  <div>
                    {label('estimatedBudget', 'Estimated Budget')}
                    <select {...props('estimatedBudget')}><option value="">Select a range</option>{budgetOptions.map((o) => <option key={o} value={o}>{o}</option>)}</select>
                    <Err k="estimatedBudget" />
                  </div>
                  <div className="sm:col-span-2">
                    {label('projectDescription', 'Project Description')}
                    <textarea {...props('projectDescription')} rows={5} maxLength={3000} placeholder="Tell us about your business, goals and what you need." />
                    <Err k="projectDescription" />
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
                      {status === 'loading' ? (<><LoaderCircle size={16} className="animate-spin" aria-hidden="true" /> Sending…</>) : 'Submit Inquiry'}
                    </button>
                    <p className="mt-4 text-xs text-muted/70">Budget ranges are indicative and in your preferred currency. We&apos;ll never share your details.</p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
