import { CalendarDays, ClipboardList, FilePenLine, Share2 } from 'lucide-react'
import type { ReactNode } from 'react'
import SectionLabel from '../ui/SectionLabel'
import IconCard from '../ui/IconCard'
import { PROCESS } from '../../data/content'

const ICONS: Record<string, ReactNode> = {
  clipboard: <ClipboardList size={22} />,
  fileText: <FilePenLine size={22} />,
  workflow: <Share2 size={22} />,
  calendar: <CalendarDays size={22} />,
}

export default function ProcessSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1200px] px-6 py-16">
        <SectionLabel>CÓMO TRABAJAMOS</SectionLabel>
        <h2 className="mt-3 font-serif text-3xl text-[#152238] md:text-4xl">
          Un proceso claro, de principio a fin
        </h2>
        <p className="mt-2 max-w-2xl text-[#5B6B7D]">
          Sabes desde el primer día qué se hace, quién lo hace y cuándo. Sin letra chica ni sorpresas en el camino.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((p) => (
            <IconCard
              key={p.step}
              step={p.step}
              icon={ICONS[p.icon]}
              title={p.title}
              description={p.description}
              variant="dark"
            />
          ))}
        </div>
      </div>
    </section>
  )
}
