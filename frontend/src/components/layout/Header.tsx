import { NavLink, Link, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { Menu, Phone, X } from 'lucide-react'
import { NAV_LINKS, PHONE, WA_MESSAGES } from '../../data/content'
import { buildWhatsAppUrl } from '../../utils/whatsapp'
import Logo from '../ui/Logo'

export default function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [pathname])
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
                    ? 'border-brick text-brick'
                    : 'border-transparent text-[#152238] hover:text-brick'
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
            className="rounded-full bg-brick px-7 py-3.5 text-sm font-semibold whitespace-nowrap text-white hover:bg-brick-dark"
          >
            Solicitar asesoría
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E7E9EC] text-[#152238] lg:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Menú móvil" className="border-t border-[#E7E9EC] bg-white px-6 py-4 lg:hidden">
          <ul className="space-y-1">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  className={({ isActive }) =>
                    `block rounded-lg px-3 py-2.5 text-[15px] font-medium ${
                      isActive ? 'bg-[#FDEEE8] text-brick' : 'text-[#152238] hover:bg-[#F6F7F9]'
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <a
            href={buildWhatsAppUrl(WA_MESSAGES.generic)}
            target="_blank"
            rel="noreferrer"
            className="mt-3 flex items-center gap-2 px-3 py-2 text-sm font-semibold text-[#152238]"
          >
            <Phone size={16} className="text-[#E15B32]" /> {PHONE}
          </a>
        </nav>
      )}
    </header>
  )
}
