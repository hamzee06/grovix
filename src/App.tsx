import { lazy, Suspense } from 'react'
import Home from '@/pages/Home'
import { usePathname } from '@/lib/router'
import { serviceBySlug } from '@/data/serviceDetails'

const ServicePage = lazy(() => import('@/pages/ServicePage'))
const NotFound = lazy(() => import('@/pages/NotFound'))

export default function App() {
  const path = usePathname()
  if (path === '/') return <Home />

  const m = path.match(/^\/services\/([^/]+)$/)
  const detail = m ? serviceBySlug(m[1]) : undefined

  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      {detail ? <ServicePage key={detail.slug} detail={detail} /> : <NotFound />}
    </Suspense>
  )
}
