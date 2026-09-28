import { BookOpen, Settings, Shield, ShieldCheck } from 'lucide-react'
import type { ReactNode } from 'react'
import SectionLabel from '../ui/SectionLabel'
import IconCard from '../ui/IconCard'
import { WHY_US } from '../../data/content'

const ICONS: Record<string, ReactNode> = {
  shield: <Shield size={22} />,
  book: <BookOpen size={22} />,
  settings: <Settings size={22} />,
  shieldCheck: <ShieldCheck size={22} />,
}

export default function WhyChooseUsSection() {
  return (
    <section className="bg-[#F6F7F9]">
      <div className="mx-auto max-w-[1200px] px-6 py-16">
        <SectionLabel>NUESTRA DIFERENCIA</SectionLabel>
        <h2 className="mt-3 font-serif text-3xl text-[#152238] md:text-4xl">¿Por qué elegirnos?</h2>
        <p className="mt-2 max-w-2xl text-[#5B6B7D]">
          Más que un proveedor: un equipo que responde, se anticipa y cuida la información de tu empresa.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {WHY_US.map((c) => (
            <IconCard
              key={c.title}
              icon={ICONS[c.icon]}
              title={c.title}
              description={c.description}
              variant="dark"
            />
          ))}
        </div>
      </div>
    </section>
  )
}
