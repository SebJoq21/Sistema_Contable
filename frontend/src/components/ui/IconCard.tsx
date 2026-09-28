import type { ReactNode } from 'react'

type IconCardVariant = 'light' | 'dark'

interface IconCardProps {
  icon: ReactNode
  title: string
  description: string
  variant?: IconCardVariant
  step?: string
  children?: ReactNode
}

export default function IconCard({ icon, title, description, variant = 'light', step, children }: IconCardProps) {
  const iconCls =
    variant === 'dark'
      ? 'bg-[#132339] text-white group-hover:bg-[#E15B32]'
      : 'bg-[#FBE3D8] text-[#E15B32] group-hover:bg-[#E15B32] group-hover:text-white'
  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-[#E7E9EC] bg-white p-6 shadow-[0_10px_30px_rgba(21,34,56,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#E15B32] hover:shadow-[0_20px_45px_rgba(225,91,50,0.18)]">
      {step && (
        <span className="absolute right-5 top-4 text-4xl font-bold text-[#E7E9EC]">
          {step}
        </span>
      )}
      <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl transition-colors duration-300 ${iconCls}`}>
        {icon}
      </div>
      <h3 className="font-serif text-xl text-[#152238]">{title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-[#5B6B7D]">{description}</p>
      {children && <div className="mt-auto pt-4">{children}</div>}
    </article>
  )
}
