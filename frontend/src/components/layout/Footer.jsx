import { Link } from 'react-router-dom'
import { AtSign, Clock, Globe, MapPin, MessageCircle } from 'lucide-react'
import { FOOTER, NAV_LINKS, PHONE, WHATSAPP_URL } from '../../data/content.js'

export default function Footer() {
  return (
    <footer className="bg-[#0F1C2E] text-slate-300">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-4 py-14 md:grid-cols-4">
        <div>
          <div className="inline-block rounded-xl bg-white px-4 py-3">
            <p className="font-serif text-lg font-bold text-[#152238]">ASESORIA</p>
            <p className="text-[9px] font-semibold tracking-[0.14em] text-[#5B6B7D]">
              CONTABLE · TRIBUTARIA · LABORAL
            </p>
          </div>
          <p className="mt-4 text-sm leading-relaxed">{FOOTER.description}</p>
        </div>
        <div>
          <h4 className="mb-4 font-semibold text-white">Navegación</h4>
          <ul className="space-y-2 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-white">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-4 font-semibold text-white">Servicios</h4>
          <ul className="space-y-2 text-sm">
            <li>Asesoría Contable</li>
            <li>Asesoría Tributaria</li>
            <li>Asesoría Laboral</li>
            <li>Sistema de Utilitarios SUNAT</li>
          </ul>
        </div>
        <div>
          <h4 className="mb-4 font-semibold text-white">Contacto</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <MessageCircle size={16} className="text-[#25D366]" /> WhatsApp {PHONE}
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={16} /> Perú — atención a nivel nacional
            </li>
            <li className="flex items-center gap-2">
              <Clock size={16} /> Respuesta en menos de 24 horas
            </li>
          </ul>
          <div className="mt-4 flex items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20">
              <Globe size={16} />
            </span>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20">
              <AtSign size={16} />
            </span>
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
        <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-2 px-4 py-4 text-xs md:flex-row">
          <span>© 2026 ASESORIA. Todos los derechos reservados.</span>
          <span>Contable, Tributaria, Laboral e Integrados</span>
        </div>
      </div>
    </footer>
  )
}
