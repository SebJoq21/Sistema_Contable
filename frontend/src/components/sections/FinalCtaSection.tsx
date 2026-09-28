import { Link } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import { FINAL_CTA, PHONE, WA_MESSAGES } from '../../data/content'
import { buildWhatsAppUrl } from '../../utils/whatsapp'

interface FinalCtaSectionProps {
  title?: string
  description?: string
}

export default function FinalCtaSection({ title = FINAL_CTA.title, description = FINAL_CTA.description }: FinalCtaSectionProps) {
  return (
    <section className="bg-[#132339]">
      <div className="mx-auto max-w-[1200px] px-6 py-16 text-center text-white">
        <h2 className="font-serif text-3xl md:text-4xl">{title}</h2>
        <p className="mx-auto mt-3 max-w-xl text-slate-300">{description}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href={buildWhatsAppUrl(WA_MESSAGES.generic)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1eb85a]"
          >
            <MessageCircle size={18} /> Escríbenos al {PHONE}
          </a>
          <Link
            to="/contacto"
            className="rounded-full border border-white/70 px-6 py-3 text-sm font-semibold text-white hover:bg-white hover:text-[#132339]"
          >
            Enviar una consulta →
          </Link>
        </div>
      </div>
    </section>
  )
}
