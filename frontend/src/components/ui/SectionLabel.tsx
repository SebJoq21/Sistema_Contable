import type { ReactNode } from 'react'

interface SectionLabelProps {
  children: ReactNode
  uppercase?: boolean
}

export default function SectionLabel({ children, uppercase = true }: SectionLabelProps) {
  return (
    <p className={`text-xs font-bold tracking-[0.2em] text-brick ${uppercase ? 'uppercase' : ''}`}>
      {children}
    </p>
  )
}
