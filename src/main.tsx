import { createRoot, hydrateRoot } from 'react-dom/client'
import Root from './Root'
import { preloadRoute } from './App'
import './index.css'

const container = document.getElementById('root')!

if (container.hasChildNodes()) {
  // Production: the HTML was prerendered, so attach to it instead of rebuilding it.
  // Load the current page's code first so React can hydrate it straight away.
  preloadRoute(window.location.pathname).finally(() => hydrateRoot(container, <Root />))
} else {
  // Dev server (no prerendered markup)
  createRoot(container).render(<Root />)
}
