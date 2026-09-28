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
      className="text-sm font-semibold text-brick underline underline-offset-4 hover:text-brick-dark"
    >
      {children}
    </a>
  )
}
