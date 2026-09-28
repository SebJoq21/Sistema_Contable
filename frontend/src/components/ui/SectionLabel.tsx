import type { ReactNode } from 'react'

interface SectionLabelProps {
  children: ReactNode
  uppercase?: boolean
}

export default function SectionLabel({ children, uppercase = true }: SectionLabelProps) {
  return (
    <p className={`text-xs font-bold tracking-[0.2em] text-[#E15B32] ${uppercase ? 'uppercase' : ''}`}>
      {children}
    </p>
  )
}
