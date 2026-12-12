import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'

const updated = '5 December 2026'

export default function PrivacyPolicy() {
  return (
    <>
      <Navbar />
      <main className="container-x min-h-screen max-w-4xl pb-24 pt-32 md:pt-40">
        <p className="eyebrow">Privacy</p>
        <h1 className="h-display mt-4 text-4xl sm:text-5xl">Privacy policy.</h1>
        <p className="mt-5 text-sm text-muted">Last updated: {updated}</p>
        <div className="mt-12 space-y-10 text-sm leading-relaxed text-muted md:text-base">
          <section>
            <h2 className="font-display text-xl font-semibold text-white">Who we are</h2>
            <p className="mt-3">Vixrog Technologies (“VIXROG”, “we”, “us”) operates this website and is responsible for personal information collected through it. This notice describes our current website practices and is intended for visitors in Pakistan and elsewhere.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-white">Information you provide</h2>
            <p className="mt-3">When you send an inquiry, we collect your name, email address, company name, requested service, estimated budget and project description. A website URL is optional. We use this information to respond, discuss your project and manage our business relationship.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-white">Client reviews</h2>
            <p className="mt-3">If you submit a review, we collect the name, optional company and role, rating, review text and optional video link you enter, and your confirmation that we may publish it. We also ask for your email address so we can verify that you are a real client. Your email is stored in a separate private collection, is never shown on the website and is not readable by website visitors. Reviews are stored in Google Firebase Cloud Firestore and are checked by us before publication. Once approved, your review, including your name, company, role and video link, is public on this website. To ask for your review to be changed or removed, contact us using the details on this website.</p>
            <p className="mt-3">Video reviews are links to videos hosted on third-party services such as YouTube. A YouTube video loads only after you press play, and then YouTube’s own privacy terms apply.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-white">How information is stored and shared</h2>
            <p className="mt-3">Inquiry submissions are stored in Google Firebase Cloud Firestore. Our website is hosted through Vercel. Google Fonts is used to serve website fonts, which may involve Google receiving technical information such as your IP address and browser details when fonts are requested. These providers process information to provide their services; their own privacy terms also apply. We do not sell inquiry information.</p>
            <p className="mt-3">The inquiry form also stores recent submission timestamps in your browser’s local storage to limit spam. These timestamps are not inquiry details and can be removed by clearing your browser storage. If Google reCAPTCHA/App Check is configured, Google may process technical information to help assess abuse.</p>
            <p className="mt-3">Provider systems may process or store information outside Pakistan. We do not currently know or control the exact processing locations selected by those providers.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-white">Analytics and cookies</h2>
            <p className="mt-3">As of {updated}, Google Analytics is not enabled on this website. If we enable it, we will update this policy and provide any consent or controls required before analytics collection begins. The site’s own inquiry form uses local storage for spam prevention as described above.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-white">Retention and security</h2>
            <p className="mt-3">We retain inquiry records for 12 months, then delete or anonymize them unless a longer period is required to meet a legal obligation or resolve a dispute. We use technical safeguards, including database rules that prevent public visitors from reading, changing or deleting inquiry records. No online transmission or storage method can be guaranteed completely secure.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-white">Your choices and requests</h2>
            <p className="mt-3">You can ask us to provide, correct or delete personal information you have submitted, subject to applicable law and any records we must retain. You may also choose not to provide optional information, though we may need the required form fields to respond to an inquiry.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-white">Contact us</h2>
            <p className="mt-3">For privacy questions or requests, email <a className="text-accent underline underline-offset-4" href="mailto:vixrogsolutions@gmail.com">vixrogsolutions@gmail.com</a>.</p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
