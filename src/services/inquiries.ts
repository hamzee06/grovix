import type { InquiryInput } from '@/types'
import { sanitizeInquiry, validateInquiry } from '@/utils/validation'

const COOLDOWN_KEY = 'grovix:inq'
const MAX_PER_HOUR = 3
const MIN_FILL_MS = 3000

export class InquiryError extends Error {
  code: 'validation' | 'rate' | 'spam' | 'config' | 'network'
  constructor(code: 'validation' | 'rate' | 'spam' | 'config' | 'network') {
    super(code)
    this.code = code
  }
}

function readTimes(): number[] {
  try {
    const arr = JSON.parse(localStorage.getItem(COOLDOWN_KEY) || '[]') as number[]
    return arr.filter((t) => Date.now() - t < 3600_000)
  } catch {
    return []
  }
}

/**
 * Client-side friction against casual spam: honeypot, minimum fill time, per-browser rate limit.
 * Real enforcement lives in firestore.rules (strict schema, create-only) and optional App Check.
 */
export async function submitInquiry(input: InquiryInput, meta: { honeypot: string; startedAt: number }) {
  if (meta.honeypot) throw new InquiryError('spam') // bots fill hidden fields
  if (Date.now() - meta.startedAt < MIN_FILL_MS) throw new InquiryError('spam')
  const times = readTimes()
  if (times.length >= MAX_PER_HOUR || (times.length && Date.now() - times[times.length - 1] < 30_000)) {
    throw new InquiryError('rate')
  }
  if (Object.keys(validateInquiry(input)).length) throw new InquiryError('validation')

  const data = sanitizeInquiry(input)
  try {
    const [{ addDoc, collection, serverTimestamp }, { getDb }] = await Promise.all([
      import('firebase/firestore'),
      import('@/lib/firebase'),
    ])
    const payload: Record<string, unknown> = {
      fullName: data.fullName,
      email: data.email,
      companyName: data.companyName,
      selectedServices: data.selectedServices,
      estimatedBudget: data.estimatedBudget,
      projectDescription: data.projectDescription,
      status: 'new',
      createdAt: serverTimestamp(),
    }
    if (data.websiteUrl) payload.websiteUrl = data.websiteUrl
    await addDoc(collection(getDb(), 'contact_inquiries'), payload)
    try {
      localStorage.setItem(COOLDOWN_KEY, JSON.stringify([...times, Date.now()]))
    } catch {
      /* storage unavailable — ignore */
    }
  } catch (err) {
    if (err instanceof Error && err.message === 'FIREBASE_NOT_CONFIGURED') throw new InquiryError('config')
    throw new InquiryError('network')
  }
}
