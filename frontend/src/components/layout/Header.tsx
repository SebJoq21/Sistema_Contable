import { NavLink, Link } from 'react-router-dom'
import { Phone } from 'lucide-react'
import { NAV_LINKS, PHONE, WA_MESSAGES } from '../../data/content'
import { buildWhatsAppUrl } from '../../utils/whatsapp'
import Logo from '../ui/Logo'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#E7E9EC] bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-24 max-w-[1200px] items-center justify-between gap-4 px-6">
        <Link to="/" aria-label="ASESORIA - inicio" className="shrink-0">
          <Logo variant="compact" />
        </Link>
        <nav className="hidden flex-1 items-center justify-center gap-8 lg:flex">
          {NAV_LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `border-b-2 pb-1 text-sm font-medium whitespace-nowrap ${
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
            href={buildWhatsAppUrl(WA_MESSAGES.generic)}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-1.5 text-sm font-semibold whitespace-nowrap text-[#152238] md:flex"
          >
            <Phone size={16} className="text-[#E15B32]" /> {PHONE}
          </a>
          <Link
            to="/contacto"
            className="rounded-full bg-[#E15B32] px-7 py-3.5 text-sm font-semibold whitespace-nowrap text-white hover:bg-[#c94e2a]"
          >
            Solicitar asesoría
          </Link>
        </div>
      </div>
    </header>
  )
}
