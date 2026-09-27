import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import SectionLabel from '../ui/SectionLabel.jsx'
import { SUNAT_SYSTEM } from '../../data/content.js'

export default function SunatSystemSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-4 py-16 md:grid-cols-2">
        <div>
          <SectionLabel>{SUNAT_SYSTEM.label}</SectionLabel>
          <h2 className="mt-3 font-serif text-3xl text-[#152238] md:text-4xl">
            {SUNAT_SYSTEM.title}
          </h2>
          <p className="mt-4 text-[#5B6B7D]">{SUNAT_SYSTEM.description}</p>
          <ul className="mt-6 space-y-3">
            {SUNAT_SYSTEM.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm text-[#152238]">
                <Check size={18} className="mt-0.5 shrink-0 text-[#E15B32]" /> {f}
              </li>
            ))}
          </ul>
          <Link
            to="/utilitarios-sunat"
            className="mt-6 inline-flex rounded-full bg-[#E15B32] px-6 py-3 text-sm font-semibold text-white hover:bg-[#c94e2a]"
          >
            {SUNAT_SYSTEM.cta} →
          </Link>
        </div>
        <div className="relative">
          <div className="absolute -right-3 -top-3 h-full w-full rounded-2xl border-2 border-[#E15B32]" aria-hidden="true" />
          <div className="relative h-72 overflow-hidden rounded-2xl">
            <img
              src="/Inicio/sistema-utilitario-SUNAT.png"
              alt="Sistema de Utilitarios SUNAT — vista del sistema"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
