import { Link } from 'react-router-dom'
import { Clock, MapPin, MessageCircle } from 'lucide-react'
import { FOOTER, FOOTER_SERVICES, NAV_LINKS, PHONE, WHATSAPP_URL } from '../../data/content'
import Logo from '../ui/Logo'
import SocialLinks from '../ui/SocialLinks'

export default function Footer() {
  return (
    <footer className="bg-[#0F1C2E] text-slate-300">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-6 py-14 md:grid-cols-4">
        <div>
          <div className="inline-block rounded-xl bg-white px-5 py-4">
            <Logo variant="full" />
          </div>
          <p className="mt-4 text-sm leading-relaxed">{FOOTER.description}</p>
        </div>
        <div>
          <h4 className="mb-4 font-semibold text-white">Navegación</h4>
          <ul className="space-y-2 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="transition-colors hover:text-[#E15B32]">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-4 font-semibold text-white">Servicios</h4>
          <ul className="space-y-2 text-sm">
            {FOOTER_SERVICES.map((s) => (
              <li key={s.label}>
                <Link to={s.to} className="transition-colors hover:text-[#E15B32]">{s.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-4 font-semibold text-white">Contacto</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <MessageCircle size={16} className="text-[#E15B32]" /> WhatsApp {PHONE}
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={16} className="text-[#E15B32]" /> Perú — atención a nivel nacional
            </li>
            <li className="flex items-center gap-2">
              <Clock size={16} className="text-[#E15B32]" /> Respuesta en menos de 24 horas
            </li>
          </ul>
          <div className="mt-4">
            <SocialLinks variant="solid" />
          </div>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex rounded-full bg-[#E15B32] px-5 py-2.5 text-sm font-semibold text-white"
          >
            Solicitar asesoría
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-2 px-6 py-4 text-xs md:flex-row">
          <span>© 2026 ASESORIA. Todos los derechos reservados.</span>
          <span className="flex flex-wrap gap-x-4 gap-y-1">
            <Link to="/legal/terminos-y-condiciones" className="transition-colors hover:text-[#E15B32]">
              Términos y condiciones
            </Link>
            <Link to="/legal/politica-de-privacidad" className="transition-colors hover:text-[#E15B32]">
              Política de privacidad
            </Link>
            <span>Contable, Tributaria, Laboral e Integrados</span>
          </span>
        </div>
      </div>
    </footer>
  )
}
