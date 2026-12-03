import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'framer-motion'
import App from './App'
import './index.css'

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

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* "user" honours the OS reduced-motion preference for all Framer Motion animations */}
    <MotionConfig reducedMotion="user">
      <PointerGlow />
      <App />
    </MotionConfig>
  </StrictMode>,
)
