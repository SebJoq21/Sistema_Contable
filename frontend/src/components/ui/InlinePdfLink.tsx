import type { ReactNode } from 'react'

interface InlinePdfLinkProps {
  href: string
  children: ReactNode
}

export default function InlinePdfLink({ href, children }: InlinePdfLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="text-sm font-semibold text-[#E15B32] underline underline-offset-4 hover:text-[#c94e2a]"
    >
      {children}
    </a>
  )
}
