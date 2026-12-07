import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'
import { ReviewForm } from '@/components/sections/ReviewForm'

/** Shareable page (/review) that you can send to clients on WhatsApp or email. Not listed in the sitemap. */
export default function ReviewPage() {
  return (
    <>
      <Navbar />
      <main className="container-x min-h-screen max-w-3xl pb-24 pt-32 md:pt-40">
        <p className="eyebrow">Client Review</p>
        <h1 className="h-display mt-4 text-4xl sm:text-5xl">Share your <span className="text-accent">experience.</span></h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
          Worked with VIXROG? We would love to hear how it went. Write a few lines or share a video review. Your honest feedback helps other businesses decide, and helps us improve.
        </p>
        <div className="card relative mt-10 p-6 md:p-10">
          <ReviewForm />
        </div>
      </main>
      <Footer />
    </>
  )
}
