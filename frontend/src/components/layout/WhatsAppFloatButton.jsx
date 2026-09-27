import { MessageCircle } from 'lucide-react'
import { WA_MESSAGES } from '../../data/content.js'
import { buildWhatsAppUrl } from '../../utils/whatsapp.js'

export default function WhatsAppFloatButton() {
  return (
    <a
      href={buildWhatsAppUrl(WA_MESSAGES.generic)}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white shadow-lg hover:bg-[#1eb85a]"
    >
      <MessageCircle size={18} /> Escríbenos
    </a>
  )
}
