import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { MobileCta } from '@/components/common/MobileCta'
import { Work } from '@/components/sections/Work'

export default function Projects() {
  return (
    <>
      <Navbar />
      <main>
        <Work allProjects />
      </main>
      <Footer />
      <MobileCta />
    </>
  )
}
