import type { ReactNode } from 'react'

interface FeatureListItemProps {
  icon: ReactNode
  title: string
  description: string
}

export default function FeatureListItem({ icon, title, description }: FeatureListItemProps) {
  return (
    <div className="flex gap-4">
      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#E15B32] shadow-[0_6px_20px_rgba(21,34,56,0.08)]">
        {icon}
      </span>
      <span>
        <span className="block font-semibold text-[#152238]">{title}</span>
        <span className="mt-1 block text-sm leading-relaxed text-[#5B6B7D]">
          {description}
        </span>
      </span>
    </div>
  )
}
