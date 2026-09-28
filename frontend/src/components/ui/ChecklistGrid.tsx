import { Check } from 'lucide-react'

interface ChecklistGridProps {
  items: string[]
}

export default function ChecklistGrid({ items }: ChecklistGridProps) {
  return (
    <ul className="mt-6 grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2 text-sm text-[#152238]">
          <Check size={18} className="mt-0.5 shrink-0 text-[#E15B32]" />
          {item}
        </li>
      ))}
    </ul>
  )
}
