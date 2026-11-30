import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

interface Props {
  eyebrow: string
  title: ReactNode
  text?: string
  id?: string
  className?: string
}

export function SectionHeading({ eyebrow, title, text, id, className = '' }: Props) {
  return (
    <Reveal className={`max-w-3xl ${className}`}>
      <p className="eyebrow mb-5 flex items-center gap-3">
        <span className="h-px w-8 bg-accent" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 id={id} className="h-display text-[2.4rem] sm:text-5xl md:text-6xl">{title}</h2>
      {text && <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">{text}</p>}
    </Reveal>
  )
}
