import type { ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  dark?: boolean
}

export default function Badge({ children, dark = false }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-4 py-1.5 text-[11px] font-semibold tracking-[0.18em] ${
        dark ? 'border-[#E7E9EC] text-[#152238]' : 'border-white/40 text-white'
      }`}
    >
      {children}
    </span>
  )
}
