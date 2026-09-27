import SectionLabel from '../ui/SectionLabel.jsx'
import Button from '../ui/Button.jsx'
import InlinePdfLink from '../ui/InlinePdfLink.jsx'
import SoftwareMockupCard from '../ui/SoftwareMockupCard.jsx'
import { UTIL_MANAGE, WA_MESSAGES } from '../../data/content.js'
import { buildWhatsAppUrl } from '../../utils/whatsapp.js'

export default function UtilManageSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-4 py-16 md:grid-cols-2">
        <div>
          <SectionLabel uppercase={false}>{UTIL_MANAGE.label}</SectionLabel>
          <h2 className="mt-3 font-serif text-3xl text-[#152238] md:text-4xl">
            {UTIL_MANAGE.title}
          </h2>
          <p className="mt-4 text-[#5B6B7D]">{UTIL_MANAGE.description}</p>
          <div className="mt-6">
            <Button variant="brick" href={buildWhatsAppUrl(WA_MESSAGES.costos)}>
              {UTIL_MANAGE.cta}
            </Button>
          </div>
          <div className="mt-3">
            <InlinePdfLink href={UTIL_MANAGE.pdfHref}>{UTIL_MANAGE.pdfLink}</InlinePdfLink>
          </div>
        </div>
        <SoftwareMockupCard modules={UTIL_MANAGE.modules} />
      </div>
    </section>
  )
}
