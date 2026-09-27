import { Link } from 'react-router-dom'
import { Building2, Calculator, Users } from 'lucide-react'
import IconCard from './IconCard.jsx'
import { SERVICES } from '../../data/content.js'

const ICONS = {
  calculator: <Calculator size={22} />,
  building: <Building2 size={22} />,
  users: <Users size={22} />,
}

export default function ServicesGrid() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {SERVICES.map((s) => (
        <div key={s.title}>
          <IconCard icon={ICONS[s.icon]} title={s.title} description={s.description} />
          <Link to="/contacto" className="mt-3 inline-block text-sm font-semibold text-[#E15B32]">
            Solicitar este servicio →
          </Link>
        </div>
      ))}
    </div>
  )
}
