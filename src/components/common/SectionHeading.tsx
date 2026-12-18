import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

interface Props {
  eyebrow: string
  title: ReactNode
  text?: string
  id?: string
  className?: string
  /** Use 'h1' when the section is the main heading of its page (e.g. /projects). */
  as?: 'h1' | 'h2'
}

export function SectionHeading({ eyebrow, title, text, id, className = '', as: Heading = 'h2' }: Props) {
  return (
    <Reveal className={`max-w-3xl ${className}`}>
      <p className="eyebrow mb-5 flex items-center gap-3">
        <span className="h-px w-8 bg-accent" aria-hidden="true" />
        {eyebrow}
      </p>
      <Heading id={id} className="h-display text-[2.4rem] sm:text-5xl md:text-6xl">{title}</Heading>
      {text && <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">{text}</p>}
    </Reveal>
  )
}
