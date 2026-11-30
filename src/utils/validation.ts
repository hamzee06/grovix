import type { InquiryInput } from '@/types'

export type FieldErrors = Partial<Record<keyof InquiryInput, string>>

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/

/** Strip control characters, collapse spaces, trim and cap length. */
export function clean(value: string, max: number): string {
  return value
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[ \t]+/g, ' ')
    .trim()
    .slice(0, max)
}

export function normalizeUrl(value: string): string {
  const v = clean(value, 300)
  if (!v) return ''
  return /^https?:\/\//i.test(v) ? v : `https://${v}`
}

export function isValidUrl(value: string): boolean {
  try {
    const u = new URL(value)
    return (u.protocol === 'http:' || u.protocol === 'https:') && u.hostname.includes('.')
  } catch {
    return false
  }
}

export function sanitizeInquiry(i: InquiryInput): InquiryInput {
  return {
    fullName: clean(i.fullName, 100),
    email: clean(i.email, 254).toLowerCase(),
    companyName: clean(i.companyName, 120),
    websiteUrl: normalizeUrl(i.websiteUrl),
    selectedServices: clean(i.selectedServices, 60),
    estimatedBudget: clean(i.estimatedBudget, 60),
    projectDescription: clean(i.projectDescription, 3000),
  }
}

export function validateInquiry(raw: InquiryInput): FieldErrors {
  const i = sanitizeInquiry(raw)
  const e: FieldErrors = {}
  if (i.fullName.length < 2) e.fullName = 'Please enter your full name.'
  if (!EMAIL_RE.test(i.email)) e.email = 'Please enter a valid email address.'
  if (!i.companyName) e.companyName = 'Please enter your company name.'
  if (i.websiteUrl && !isValidUrl(i.websiteUrl)) e.websiteUrl = 'Please enter a valid website address.'
  if (!i.selectedServices) e.selectedServices = 'Please choose a service.'
  if (!i.estimatedBudget) e.estimatedBudget = 'Please choose a budget range.'
  if (i.projectDescription.length < 20) e.projectDescription = 'Please describe your project (at least 20 characters).'
  return e
}
