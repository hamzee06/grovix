import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'

interface Props {
  children: ReactNode
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'ghost'
  type?: 'button' | 'submit'
  disabled?: boolean
  className?: string
  arrow?: boolean
}

const base =
  'group relative inline-flex items-center justify-center gap-2 px-6 py-3.5 font-display text-sm font-semibold uppercase tracking-wider transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-60'
const variants = {
  primary: 'bg-accent text-bg hover:bg-white',
  ghost: 'border border-line text-white hover:border-accent hover:text-accent',
}

export function Button({ children, href, onClick, variant = 'primary', type = 'button', disabled, className = '', arrow = true }: Props) {
  const cls = `${base} ${variants[variant]} ${className}`
  const inner = (
    <>
      {children}
      {arrow && <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />}
    </>
  )
  if (href) {
    return (
      <motion.a href={href} onClick={onClick} className={cls} whileTap={{ scale: 0.97 }}>
        {inner}
      </motion.a>
    )
  }
  return (
    <motion.button type={type} onClick={onClick} disabled={disabled} className={cls} whileTap={disabled ? undefined : { scale: 0.97 }}>
      {inner}
    </motion.button>
  )
}
