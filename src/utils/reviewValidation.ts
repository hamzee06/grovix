import { clean, isValidUrl } from './validation'

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/

export interface ReviewInput {
  fullName: string
  /** Private: used only to verify the reviewer. Stored separately and never shown on the site. */
  email: string
  companyName: string
  role: string
  rating: number
  reviewText: string
  videoUrl: string
  consent: boolean
}

export type ReviewErrors = Partial<Record<keyof ReviewInput, string>>

export const emptyReview: ReviewInput = { fullName: '', email: '', companyName: '', role: '', rating: 0, reviewText: '', videoUrl: '', consent: false }

/** Only https links are accepted for video reviews. */
export function normalizeVideoUrl(value: string): string {
  const v = clean(value, 300)
  if (!v) return ''
  if (/^http:\/\//i.test(v)) return v.replace(/^http:\/\//i, 'https://')
  return /^https:\/\//i.test(v) ? v : `https://${v}`
}

export function sanitizeReview(i: ReviewInput): ReviewInput {
  return {
    fullName: clean(i.fullName, 100),
    email: clean(i.email, 254).toLowerCase(),
    companyName: clean(i.companyName, 120),
    role: clean(i.role, 100),
    rating: Math.round(Number(i.rating)) || 0,
    reviewText: clean(i.reviewText, 1500),
    videoUrl: normalizeVideoUrl(i.videoUrl),
    consent: i.consent === true,
  }
}

export function validateReview(raw: ReviewInput): ReviewErrors {
  const i = sanitizeReview(raw)
  const e: ReviewErrors = {}
  if (i.fullName.length < 2) e.fullName = 'Please enter your name.'
  if (!EMAIL_RE.test(i.email)) e.email = 'Please enter a valid email address.'
  if (!(i.rating >= 1 && i.rating <= 5)) e.rating = 'Please choose a rating from 1 to 5.'
  if (!i.reviewText && !i.videoUrl) e.reviewText = 'Please write a review or add a video link.'
  else if (i.reviewText && i.reviewText.length < 10) e.reviewText = 'Please write at least 10 characters.'
  if (i.videoUrl && !isValidUrl(i.videoUrl)) e.videoUrl = 'Please enter a valid video link.'
  if (!i.consent) e.consent = 'Please confirm we may publish your review.'
  return e
}

/** Returns the YouTube video id for common YouTube URL shapes, otherwise null. */
export function youtubeId(url: string): string | null {
  try {
    const u = new URL(url)
    const host = u.hostname.replace(/^www\./, '').replace(/^m\./, '')
    let id: string | null = null
    if (host === 'youtu.be') id = u.pathname.slice(1).split('/')[0]
    else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      if (u.pathname === '/watch') id = u.searchParams.get('v')
      else {
        const m = u.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)
        id = m ? m[1] : null
      }
    }
    return id && /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null
  } catch {
    return null
  }
}
