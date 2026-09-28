import type { ReactNode } from 'react'

interface TagProps {
  children: ReactNode
}

export default function Tag({ children }: TagProps) {
  return (
    <span className="inline-flex items-center rounded-full bg-[#FBE3D8] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#E15B32]">
      {children}
    </span>
  )
}
