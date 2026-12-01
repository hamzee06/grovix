import { lazy, Suspense } from 'react'
import Home from '@/pages/Home'
import { usePathname } from '@/lib/router'
import { serviceBySlug } from '@/data/serviceDetails'
import { useSeo } from '@/seo/useSeo'
import { useAnalyticsPageViews } from '@/lib/analytics'

const ServicePage = lazy(() => import('@/pages/ServicePage'))
const NotFound = lazy(() => import('@/pages/NotFound'))

export default function App() {
  const path = usePathname()
  useSeo(path)
  useAnalyticsPageViews(path)
  if (path === '/') return <Home />

  const m = path.match(/^\/services\/([^/]+)$/)
  const detail = m ? serviceBySlug(m[1]) : undefined

  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      {detail ? <ServicePage key={detail.slug} detail={detail} /> : <NotFound />}
    </Suspense>
  )
}
