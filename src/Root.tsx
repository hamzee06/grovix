import { StrictMode, useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import App from './App'

function PointerGlow() {
  useEffect(() => {
    const root = document.documentElement
    let readyFrame = 0
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      root.style.setProperty('--pointer-x', `${event.clientX}px`)
      root.style.setProperty('--pointer-y', `${event.clientY}px`)
      if (!root.dataset.pointerReady && !readyFrame) {
        readyFrame = window.requestAnimationFrame(() => {
          root.dataset.pointerReady = 'true'
          readyFrame = 0
        })
      }
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      if (readyFrame) window.cancelAnimationFrame(readyFrame)
      delete root.dataset.pointerReady
      root.style.removeProperty('--pointer-x')
      root.style.removeProperty('--pointer-y')
    }
  }, [])

  return null
}

/** The whole app tree. Rendered identically by the build-time prerender (entry-server) and the browser (main). */
export default function Root() {
  return (
    <StrictMode>
      {/* "user" honours the OS reduced-motion preference for all Framer Motion animations */}
      <MotionConfig reducedMotion="user">
        <PointerGlow />
        <App />
      </MotionConfig>
    </StrictMode>
  )
}
