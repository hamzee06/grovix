import { sanitizeReview, validateReview, type ReviewInput } from '@/utils/reviewValidation'

const COOLDOWN_KEY = 'vixrog:rev'
const MAX_PER_DAY = 2
const MIN_FILL_MS = 5000

export class ReviewError extends Error {
  code: 'validation' | 'rate' | 'spam' | 'config' | 'network'
  constructor(code: 'validation' | 'rate' | 'spam' | 'config' | 'network') {
    super(code)
    this.code = code
  }
}

export interface PublicReview {
  id: string
  name: string
  company: string
  role: string
  rating: number
  text: string
  videoUrl: string
  createdAt: number
}

function readTimes(): number[] {
  try {
    const arr = JSON.parse(localStorage.getItem(COOLDOWN_KEY) || '[]') as number[]
    return arr.filter((t) => Date.now() - t < 86_400_000)
  } catch {
    return []
  }
}

/** New reviews are saved as status "pending". They appear on the site only after you approve them in Firebase. */
export async function submitReview(input: ReviewInput, meta: { honeypot: string; startedAt: number }) {
  if (meta.honeypot) throw new ReviewError('spam')
  if (Date.now() - meta.startedAt < MIN_FILL_MS) throw new ReviewError('spam')
  const times = readTimes()
  if (times.length >= MAX_PER_DAY) throw new ReviewError('rate')
  if (Object.keys(validateReview(input)).length) throw new ReviewError('validation')

  const d = sanitizeReview(input)
  try {
    const [{ collection, doc, serverTimestamp, writeBatch }, { getDb }] = await Promise.all([
      import('firebase/firestore'),
      import('@/lib/firebase'),
    ])
    const db = getDb()
    const reviewRef = doc(collection(db, 'reviews'))
    // The email goes in a separate collection nobody can read from the website, so it is never public.
    // Both documents are written together or not at all.
    const batch = writeBatch(db)
    batch.set(reviewRef, {
      fullName: d.fullName,
      companyName: d.companyName,
      role: d.role,
      rating: d.rating,
      reviewText: d.reviewText,
      videoUrl: d.videoUrl,
      consent: true,
      status: 'pending',
      createdAt: serverTimestamp(),
    })
    batch.set(doc(db, 'review_contacts', reviewRef.id), {
      email: d.email,
      reviewId: reviewRef.id,
      createdAt: serverTimestamp(),
    })
    await batch.commit()
    try {
      localStorage.setItem(COOLDOWN_KEY, JSON.stringify([...times, Date.now()]))
    } catch {
      /* storage unavailable — ignore */
    }
  } catch (err) {
    if (err instanceof Error && err.message === 'FIREBASE_NOT_CONFIGURED') throw new ReviewError('config')
    throw new ReviewError('network')
  }
}

type FsValue = { stringValue?: string; integerValue?: string; timestampValue?: string }
const str = (v?: FsValue) => v?.stringValue ?? ''

/**
 * Reads APPROVED reviews through Firestore's REST API (a plain fetch), so the large Firebase SDK
 * is not downloaded just to show testimonials. Security rules only allow reading approved reviews.
 */
export async function fetchApprovedReviews(signal?: AbortSignal): Promise<PublicReview[]> {
  const env = import.meta.env
  const projectId = env.VITE_FIREBASE_PROJECT_ID as string | undefined
  const apiKey = env.VITE_FIREBASE_API_KEY as string | undefined
  if (!projectId || projectId.startsWith('YOUR_') || !apiKey || apiKey.startsWith('YOUR_')) return []
  try {
    const res = await fetch(
      `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents:runQuery?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal,
        body: JSON.stringify({
          structuredQuery: {
            from: [{ collectionId: 'reviews' }],
            where: { fieldFilter: { field: { fieldPath: 'status' }, op: 'EQUAL', value: { stringValue: 'approved' } } },
            limit: 30,
          },
        }),
      },
    )
    if (!res.ok) return []
    const rows = (await res.json()) as { document?: { name: string; fields: Record<string, FsValue> } }[]
    return rows
      .filter((r) => r.document)
      .map((r) => {
        const f = r.document!.fields
        return {
          id: r.document!.name.split('/').pop() || '',
          name: str(f.fullName),
          company: str(f.companyName),
          role: str(f.role),
          rating: Math.min(5, Math.max(1, Number(f.rating?.integerValue) || 5)),
          text: str(f.reviewText),
          videoUrl: str(f.videoUrl),
          createdAt: Date.parse(f.createdAt?.timestampValue || '') || 0,
        }
      })
      .filter((r) => r.name && (r.text || r.videoUrl))
      .sort((a, b) => b.createdAt - a.createdAt)
  } catch {
    return []
  }
}
