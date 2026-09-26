import { NavLink, Link } from 'react-router-dom'
import { Phone } from 'lucide-react'
import { NAV_LINKS, PHONE } from '../../data/content.js'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#E7E9EC] bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#E15B32] font-serif text-lg font-bold text-white">
            A
          </span>
          <span className="leading-tight">
            <span className="block font-serif text-lg font-bold tracking-wide text-[#152238]">
              ASESORIA
            </span>
            <span className="block text-[9px] font-semibold tracking-[0.14em] text-[#5B6B7D]">
              CONTABLE · TRIBUTARIA · LABORAL
            </span>
          </span>
        </Link>
        <nav className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `border-b-2 pb-1 text-sm font-medium ${
                  isActive
                    ? 'border-[#E15B32] text-[#E15B32]'
                    : 'border-transparent text-[#152238] hover:text-[#E15B32]'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={`tel:${PHONE.replace(/\s/g, '')}`}
            className="hidden items-center gap-1.5 text-sm font-semibold text-[#152238] md:flex"
          >
            <Phone size={16} className="text-[#E15B32]" /> {PHONE}
          </a>
          <Link
            to="/contacto"
            className="rounded-full bg-[#E15B32] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#c94e2a]"
          >
            Solicitar asesoría
          </Link>
        </div>
      </div>
    </header>
  )
}
