import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

type ButtonVariant = 'primary' | 'brick' | 'outline-dark' | 'outline-light' | 'whatsapp'

const STYLES: Record<ButtonVariant, string> = {
  primary: 'bg-[#E15B32] text-white hover:bg-[#c94e2a]',
  brick: 'bg-[#C1481F] text-white hover:bg-[#a53e1a]',
  'outline-dark': 'border border-[#152238] text-[#152238] hover:bg-[#152238] hover:text-white',
  'outline-light': 'border border-white/70 text-white hover:bg-white hover:text-[#132339]',
  whatsapp: 'bg-[#25D366] text-white hover:bg-[#1eb85a]',
}

interface ButtonProps {
  variant?: ButtonVariant
  to?: string
  href?: string
  children: ReactNode
  className?: string
}

export default function Button({ variant = 'primary', to, href, children, className = '' }: ButtonProps) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition ${STYLES[variant]} ${className}`
  if (to) return <Link to={to} className={cls}>{children}</Link>
  if (href) return <a href={href} target="_blank" rel="noreferrer" className={cls}>{children}</a>
  return <button type="button" className={cls}>{children}</button>
}
