import { Link } from 'react-router-dom'
import SectionLabel from '../ui/SectionLabel.jsx'
import ServicesGrid from '../ui/ServicesGrid.jsx'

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
        <div className="mt-8">
          <ServicesGrid />
        </div>
      </div>
    </section>
  )
}
