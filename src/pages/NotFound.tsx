import { useEffect } from 'react'
import { Link } from '@/lib/router'

export default function NotFound() {
  useEffect(() => {
    document.title = 'Page not found | GROVIX'
    return () => { document.title = 'GROVIX | Digital Growth, Web Development & Marketing Agency' }
  }, [])
  return (
    <main className="grid min-h-screen place-items-center px-5 text-center">
      <div>
        <p className="eyebrow">404</p>
        <h1 className="h-display mt-4 text-5xl">Page not found.</h1>
        <p className="mt-4 text-muted">The page you are looking for does not exist.</p>
        <Link to="/" className="mt-8 inline-block bg-accent px-6 py-3 font-display text-sm font-semibold uppercase tracking-wider text-bg hover:bg-white">Back to home</Link>
      </div>
    </main>
  )
}
