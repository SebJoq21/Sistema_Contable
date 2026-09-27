import { AtSign, Clock, Globe, MapPin, MessageCircle } from 'lucide-react'
import { CONTACT_SIDEBAR, PHONE, WA_MESSAGES } from '../../data/content.js'
import { buildWhatsAppUrl } from '../../utils/whatsapp.js'

export default function DirectContactCard() {
  return (
    <div className="rounded-2xl bg-[#132339] p-6 text-white md:p-7">
      <h3 className="text-lg font-semibold">{CONTACT_SIDEBAR.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-300">
        {CONTACT_SIDEBAR.description}
      </p>
      <a
        href={buildWhatsAppUrl(WA_MESSAGES.generic)}
        target="_blank"
        rel="noreferrer"
        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1eb85a]"
      >
        <MessageCircle size={18} /> {CONTACT_SIDEBAR.whatsappCta}
      </a>
      <p className="mt-5 text-sm font-semibold">{CONTACT_SIDEBAR.follow}</p>
      <div className="mt-2 flex items-center gap-2">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#E15B32]">
          <Globe size={16} />
        </span>
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#E15B32]">
          <AtSign size={16} />
        </span>
      </div>
      <hr className="my-5 border-white/15" />
      <ul className="space-y-4 text-sm">
        <li className="flex items-start gap-2.5">
          <MapPin size={18} className="mt-0.5 shrink-0 text-[#E15B32]" />
          <span>
            <span className="block font-semibold">{CONTACT_SIDEBAR.zoneTitle}</span>
            <span className="text-slate-300">
              {CONTACT_SIDEBAR.zoneText} · WhatsApp {PHONE}
            </span>
          </span>
        </li>
        <li className="flex items-start gap-2.5">
          <Clock size={18} className="mt-0.5 shrink-0 text-[#E15B32]" />
          <span>
            <span className="block font-semibold">{CONTACT_SIDEBAR.timeTitle}</span>
            <span className="text-slate-300">{CONTACT_SIDEBAR.timeText}</span>
          </span>
        </li>
      </ul>
    </div>
  )
}
