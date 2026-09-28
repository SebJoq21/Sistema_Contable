import { Link } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import { PHONE } from '../../data/content'
import { buildWhatsAppUrl } from '../../utils/whatsapp'
import type { ArticleCta as ArticleCtaData } from '../../data/blogPosts'

interface ArticleCtaProps {
  cta: ArticleCtaData
}

// CTA específico del artículo (texto y mensaje propios del post).
export default function ArticleCta({ cta }: ArticleCtaProps) {
  return (
    <div className="rounded-2xl border-l-4 border-[#E15B32] bg-[#FDEEE8] p-6 md:p-8">
      <p className="leading-relaxed text-[#152238]">{cta.text}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Link
          to="/contacto"
          className="rounded-full bg-[#E15B32] px-6 py-3 text-sm font-semibold text-white hover:bg-[#c94e2a]"
        >
          {cta.contactLabel}
        </Link>
        <a
          href={buildWhatsAppUrl(cta.whatsappMessage)}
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
