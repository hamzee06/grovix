import { lazy, Suspense } from 'react'
import Home, { loadContact } from '@/pages/Home'
import { usePathname } from '@/lib/router'
import { serviceSlugFromPath } from '@/lib/routePath'
import { serviceBySlug } from '@/data/serviceDetails'
import { useSeo } from '@/seo/useSeo'
import { useAnalyticsPageViews } from '@/lib/analytics'

const loadServicePage = () => import('@/pages/ServicePage')
const loadNotFound = () => import('@/pages/NotFound')
const loadPrivacyPolicy = () => import('@/pages/PrivacyPolicy')
const loadReviewPage = () => import('@/pages/ReviewPage')
const loadProjects = () => import('@/pages/Projects')

const ServicePage = lazy(loadServicePage)
const NotFound = lazy(loadNotFound)
const PrivacyPolicy = lazy(loadPrivacyPolicy)
const ReviewPage = lazy(loadReviewPage)
const Projects = lazy(loadProjects)

/** Start loading the code for a page so it can hydrate without showing a loading fallback. */
export function preloadRoute(rawPath: string): Promise<unknown> {
  const path = rawPath.length > 1 ? rawPath.replace(/\/+$/, '') : rawPath
  if (path === '/') return loadContact()
  if (path === '/privacy-policy') return loadPrivacyPolicy()
  if (path === '/review') return loadReviewPage()
  if (path === '/projects') return loadProjects()
  const slug = serviceSlugFromPath(path)
  return slug && serviceBySlug(slug) ? loadServicePage() : loadNotFound()
}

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
