import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { Search, TrendingUp } from 'lucide-react'
import { useState } from 'react'
import type { PointerEvent } from 'react'

/** Illustrative UI composition (no real data/metrics). */
export function HeroVisual() {
  const bars = [32, 48, 40, 62, 55, 78, 70, 92]
  const [chartHovered, setChartHovered] = useState(false)
  const reduceMotion = useReducedMotion()
  const pointerTargetX = useMotionValue(0)
  const pointerTargetY = useMotionValue(0)
  const pointerX = useSpring(pointerTargetX, { stiffness: 110, damping: 24, mass: 0.8 })
  const pointerY = useSpring(pointerTargetY, { stiffness: 110, damping: 24, mass: 0.8 })
  const websiteX = useTransform(pointerX, [-1, 1], [6, -6])
  const websiteY = useTransform(pointerY, [-1, 1], [4, -4])
  const websiteRotateX = useTransform(pointerY, [-1, 1], [4, -4])
  const websiteRotateY = useTransform(pointerX, [-1, 1], [-5, 5])
  const analyticsX = useTransform(pointerX, [-1, 1], [8, -8])
  const analyticsY = useTransform(pointerY, [-1, 1], [5, -5])
  const analyticsRotateX = useTransform(pointerY, [-1, 1], [-5, 5])
  const analyticsRotateY = useTransform(pointerX, [-1, 1], [6, -6])
  const searchX = useTransform(pointerX, [-1, 1], [9, -9])
  const searchY = useTransform(pointerY, [-1, 1], [6, -6])
  const leadX = useTransform(pointerX, [-1, 1], [12, -12])
  const leadY = useTransform(pointerY, [-1, 1], [-8, 8])

  const trackPointer = (event: PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType !== 'mouse') return
    const bounds = event.currentTarget.getBoundingClientRect()
    pointerTargetX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 2)
    pointerTargetY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 2)
  }

  const resetPointer = () => {
    pointerTargetX.set(0)
    pointerTargetY.set(0)
  }

  return (
    <div
      className="relative mx-auto aspect-[4/4.2] w-full max-w-[460px]"
      role="img"
      aria-label="Illustrative composition of a website mockup and a growth analytics panel"
      onPointerMove={trackPointer}
      onPointerLeave={resetPointer}
    >
      <div className="absolute inset-6 rounded-full border border-line" aria-hidden="true" />
      <div className="absolute inset-16 rounded-full border border-dashed border-line" aria-hidden="true" />

      {/* Website mockup */}
      <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }} className="absolute left-0 top-4 w-[78%]">
        <motion.div
          style={{ x: websiteX, y: websiteY, rotateX: websiteRotateX, rotateY: websiteRotateY, transformPerspective: 900 }}
          initial="rest"
          variants={{
            rest: { scale: 1, rotateZ: 0 },
            hover: { scale: 1.025, rotateZ: -0.5 },
          }}
          whileHover={reduceMotion ? undefined : 'hover'}
          transition={{ type: 'spring', stiffness: 220, damping: 24, mass: 0.7 }}
          className="border border-line bg-surface shadow-2xl shadow-black/60"
        >
          <div className="flex items-center gap-1.5 border-b border-line px-3 py-2.5">
            <span className="h-2 w-2 rounded-full bg-line" /><span className="h-2 w-2 rounded-full bg-line" /><span className="h-2 w-2 rounded-full bg-line" />
            <span className="ml-3 h-4 flex-1 rounded-sm bg-bg" />
          </div>
          <div className="space-y-3 p-4">
            <div className="h-2 w-10 bg-accent" />
            <div className="h-5 w-4/5 bg-white/90" />
            <div className="h-5 w-3/5 bg-white/90" />
            <div className="h-2 w-full bg-line" /><div className="h-2 w-5/6 bg-line" />
            <div className="flex gap-2 pt-1"><div className="h-7 w-20 bg-accent" /><div className="h-7 w-16 border border-line" /></div>
            <div className="grid grid-cols-3 gap-2 pt-2">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  variants={{ rest: { y: 0 }, hover: { y: -2 } }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20, delay: i * 0.04 }}
                  className="h-14 border border-line bg-bg"
                />
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Analytics panel */}
      <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }} className="absolute bottom-4 right-0 w-[62%]">
        <motion.div
          style={{ x: analyticsX, y: analyticsY, rotateX: analyticsRotateX, rotateY: analyticsRotateY, transformPerspective: 900 }}
          whileHover={reduceMotion ? undefined : { scale: 1.03, borderColor: '#A3E635' }}
          transition={{ type: 'spring', stiffness: 220, damping: 24, mass: 0.7 }}
          className="border border-line bg-bg/95 p-4 shadow-2xl shadow-black/60 backdrop-blur"
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-widest text-muted">Growth</span>
            <TrendingUp size={14} className="text-accent" aria-hidden="true" />
          </div>
          <div
            className="flex h-24 items-end gap-1.5"
            onMouseEnter={() => !reduceMotion && setChartHovered(true)}
            onMouseLeave={() => setChartHovered(false)}
          >
            {bars.map((h, i) => (
              <motion.span key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%`, scaleY: chartHovered ? [1, 0.72, 1.14, 1] : 1 }}
                transition={{
                  height: { delay: 0.8 + i * 0.07, duration: 0.7, ease: 'easeOut' },
                  scaleY: { delay: i * 0.045, duration: 0.65, ease: 'easeInOut' },
                }}
                style={{ transformOrigin: 'bottom' }}
                className={`flex-1 ${i === bars.length - 1 ? 'bg-accent' : 'bg-line'}`} />
            ))}
          </div>
          <p className="mt-3 text-[9px] uppercase tracking-widest text-muted/70">Illustrative UI</p>
        </motion.div>
      </motion.div>

      {/* Floating chips */}
      <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }} className="absolute right-2 top-0">
        <motion.div
          style={{ x: searchX, y: searchY }}
          whileHover={reduceMotion ? undefined : { scale: 1.06, boxShadow: '0 0 24px rgba(163, 230, 53, 0.2)' }}
          transition={{ type: 'spring', stiffness: 220, damping: 24, mass: 0.7 }}
          className="flex items-center gap-2 border border-line bg-surface px-3 py-2 text-xs"
        >
          <Search size={13} className="text-accent" aria-hidden="true" /> Search visibility
        </motion.div>
      </motion.div>
      <motion.div animate={{ y: [0, 9, 0] }} transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }} className="absolute bottom-[38%] left-[-2%]">
        <motion.div
          style={{ x: leadX, y: leadY }}
          whileHover={reduceMotion ? undefined : { scale: 1.07, rotate: -1 }}
          transition={{ type: 'spring', stiffness: 220, damping: 24, mass: 0.7 }}
          className="flex items-center gap-2 bg-accent px-3 py-2 text-xs font-semibold text-bg"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-bg" aria-hidden="true" /> New lead
        </motion.div>
      </motion.div>
    </div>
  )
}
