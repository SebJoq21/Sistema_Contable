import { Award, Clock, MapPin } from 'lucide-react'
import type { ReactNode } from 'react'
import { STATS } from '../../data/content'

const ICONS: Record<string, ReactNode> = {
  award: <Award size={20} className="text-[#E15B32]" />,
  mapPin: <MapPin size={20} className="text-[#E15B32]" />,
  clock: <Clock size={20} className="text-[#E15B32]" />,
}

export default function StatsBar() {
  return (
    <section className="border-b border-[#E7E9EC] bg-white">
      <div className="mx-auto grid max-w-[1200px] gap-6 px-6 py-8 md:grid-cols-3">
        {STATS.map((s) => (
          <div key={s.label} className="flex items-center gap-3">
            {s.value ? (
              <span className="font-serif text-4xl font-bold text-[#E15B32]">{s.value}</span>
            ) : (
              ICONS[s.icon]
            )}
            <span className="text-sm font-medium text-[#152238]">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
