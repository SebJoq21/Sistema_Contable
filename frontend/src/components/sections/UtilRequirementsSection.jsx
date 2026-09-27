import Button from '../ui/Button.jsx'
import { UTIL_REQUIREMENTS, WA_MESSAGES } from '../../data/content.js'
import { buildWhatsAppUrl } from '../../utils/whatsapp.js'

export default function UtilRequirementsSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1280px] px-4 py-16">
        <h2 className="font-serif text-3xl text-[#152238] md:text-4xl">
          {UTIL_REQUIREMENTS.title}
        </h2>
        {UTIL_REQUIREMENTS.paragraphs.map((p) => (
          <p key={p.slice(0, 24)} className="mt-4 max-w-3xl text-[#5B6B7D]">
            {p}
          </p>
        ))}
        <div className="mt-6">
          <Button variant="brick" href={buildWhatsAppUrl(WA_MESSAGES.instalacion)}>
            {UTIL_REQUIREMENTS.cta}
          </Button>
        </div>
      </div>
    </section>
  )
}
