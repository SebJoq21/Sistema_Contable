import { Link } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import { ARTICLE_GENERIC_CTA } from '../../data/blogPosts.js'
import { PHONE, WA_MESSAGES } from '../../data/content.js'
import { buildWhatsAppUrl } from '../../utils/whatsapp.js'

// CTA genérico fijo al cierre de todos los artículos.
export default function ArticleGenericCta() {
  return (
    <div className="rounded-2xl border border-[#E7E9EC] bg-[#F6F7F9] p-6 text-center md:p-8">
      <h2 className="font-serif text-2xl text-[#152238] md:text-3xl">
        {ARTICLE_GENERIC_CTA.title}
      </h2>
      <p className="mx-auto mt-2 max-w-xl text-[#5B6B7D]">
        {ARTICLE_GENERIC_CTA.description}
      </p>
      <div className="mt-5 flex flex-wrap justify-center gap-3">
        <Link
          to="/contacto"
          className="rounded-full bg-[#E15B32] px-6 py-3 text-sm font-semibold text-white hover:bg-[#c94e2a]"
        >
          {ARTICLE_GENERIC_CTA.contactLabel}
        </Link>
        <a
          href={buildWhatsAppUrl(WA_MESSAGES.generic)}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-[#E7E9EC] bg-white px-6 py-3 text-sm font-semibold text-[#152238] hover:border-[#152238]"
        >
          <MessageCircle size={18} /> WhatsApp {PHONE}
        </a>
      </div>
    </div>
  )
}
