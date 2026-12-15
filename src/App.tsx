import { lazy, Suspense } from 'react'
import Home from '@/pages/Home'
import { usePathname } from '@/lib/router'
import { serviceSlugFromPath } from '@/lib/routePath'
import { serviceBySlug } from '@/data/serviceDetails'
import { useSeo } from '@/seo/useSeo'
import { useAnalyticsPageViews } from '@/lib/analytics'

const ServicePage = lazy(() => import('@/pages/ServicePage'))
const NotFound = lazy(() => import('@/pages/NotFound'))
const PrivacyPolicy = lazy(() => import('@/pages/PrivacyPolicy'))
const ReviewPage = lazy(() => import('@/pages/ReviewPage'))
const Projects = lazy(() => import('@/pages/Projects'))

export default function App() {
  const path = usePathname()
  useSeo(path)
  useAnalyticsPageViews(path)
  if (path === '/') return <Home />
  if (path === '/privacy-policy') {
    return <Suspense fallback={<div className="min-h-screen" />}><PrivacyPolicy /></Suspense>
  }

  if (path === '/review') {
    return <Suspense fallback={<div className="min-h-screen" />}><ReviewPage /></Suspense>
  }

  if (path === '/projects') {
    return <Suspense fallback={<div className="min-h-screen" />}><Projects /></Suspense>
  }

  const slug = serviceSlugFromPath(path)
  const detail = slug ? serviceBySlug(slug) : undefined

  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      {detail ? <ServicePage key={detail.slug} detail={detail} /> : <NotFound />}
    </Suspense>
  )
}
