import { Link } from 'react-router-dom'
import { Building2, Calculator, Users } from 'lucide-react'
import SectionLabel from '../ui/SectionLabel.jsx'
import IconCard from '../ui/IconCard.jsx'
import { SERVICES } from '../../data/content.js'

const ICONS = {
  calculator: <Calculator size={22} />,
  building: <Building2 size={22} />,
  users: <Users size={22} />,
}

export default function ServicesSection() {
  return (
    <section className="bg-[#F6F7F9]">
      <div className="mx-auto max-w-[1280px] px-4 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <SectionLabel>NUESTROS SERVICIOS</SectionLabel>
            <h2 className="mt-3 font-serif text-3xl text-[#152238] md:text-4xl">
              Todo el cumplimiento de tu empresa, en un solo estudio
            </h2>
          </div>
          <Link
            to="/servicios"
            className="rounded-full border border-[#152238] px-5 py-2.5 text-sm font-semibold text-[#152238] hover:bg-[#152238] hover:text-white"
          >
            Ver todos los servicios →
          </Link>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {SERVICES.map((s) => (
            <div key={s.title}>
              <IconCard icon={ICONS[s.icon]} title={s.title} description={s.description} />
              <Link to="/contacto" className="mt-3 inline-block text-sm font-semibold text-[#E15B32]">
                Solicitar este servicio →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
