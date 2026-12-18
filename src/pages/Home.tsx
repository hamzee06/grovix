import { lazy, Suspense, useEffect } from 'react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { MobileCta } from '@/components/common/MobileCta'
import { Hero } from '@/components/sections/Hero'
import { ValueStrip } from '@/components/sections/ValueStrip'
import { Services } from '@/components/sections/Services'
import { WhyVixrog } from '@/components/sections/WhyVixrog'
import { Process } from '@/components/sections/Process'
import { Work } from '@/components/sections/Work'
import { About } from '@/components/sections/About'
import { Testimonials } from '@/components/sections/Testimonials'
import { Faq } from '@/components/sections/Faq'
import { scrollWhenReady } from '@/utils/scroll'

// Below-the-fold, form-heavy section is code-split
export const loadContact = () => import('@/components/sections/Contact').then((m) => ({ default: m.Contact }))
const Contact = lazy(loadContact)

export default function Home() {
  // Deep links like /#contact (and links arriving from service pages) scroll to their section
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) setTimeout(() => scrollWhenReady(id), 50)
  }, [])

  return (
    <>
      <a href="#services" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-accent focus:px-4 focus:py-2 focus:text-bg">Skip to content</a>
      <Navbar />
      <main>
        <Hero />
        <ValueStrip />
        <Services />
        <WhyVixrog />
        <Process />
        <Work />
        <About />
        <Testimonials />
        <Faq />
        <Suspense fallback={<section id="contact" className="min-h-[600px]" />}>
          <Contact />
        </Suspense>
      </main>
      <Footer />
      <MobileCta />
    </>
  )
}
