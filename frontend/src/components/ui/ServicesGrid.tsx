import { Link } from 'react-router-dom'
import { ArrowRight, Building2, Calculator, Users } from 'lucide-react'
import type { ReactNode } from 'react'
import IconCard from './IconCard'
import { SERVICES } from '../../data/content'

const ICONS: Record<string, ReactNode> = {
  calculator: <Calculator size={22} />,
  building: <Building2 size={22} />,
  users: <Users size={22} />,
}

export default function ServicesGrid() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {SERVICES.map((s) => (
        <IconCard key={s.title} icon={ICONS[s.icon]} title={s.title} description={s.description}>
          <Link to="/contacto" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E15B32] hover:text-[#c94e2a]">
            Solicitar este servicio <ArrowRight size={16} />
          </Link>
        </IconCard>
      ))}
    </div>
  )
}
