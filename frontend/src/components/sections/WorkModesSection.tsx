import { Link } from 'react-router-dom'
import { ClipboardCheck, FileText, Percent } from 'lucide-react'
import type { ReactNode } from 'react'
import SectionLabel from '../ui/SectionLabel'
import FeatureListItem from '../ui/FeatureListItem'
import { WORK_MODES } from '../../data/content'

const ICONS: Record<string, ReactNode> = {
  fileText: <FileText size={20} />,
  percent: <Percent size={20} />,
  clipboardCheck: <ClipboardCheck size={20} />,
}

export default function WorkModesSection() {
  return (
    <section className="bg-[#F6F7F9]">
      <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-6 py-16 md:grid-cols-2">
        <div className="relative">
          <div className="absolute -bottom-3 -left-3 h-full w-full rounded-[20px] border border-[#E15B32]" aria-hidden="true" />
          <img
            src={WORK_MODES.image}
            alt={WORK_MODES.imageAlt}
            className="relative h-80 w-full rounded-[20px] object-cover shadow-[0_20px_45px_rgba(21,34,56,0.12)]"
            loading="lazy"
          />
        </div>
        <div>
          <SectionLabel>{WORK_MODES.label}</SectionLabel>
          <h2 className="mt-3 font-serif text-3xl text-[#152238] md:text-4xl">
            {WORK_MODES.title}
          </h2>
          <div className="mt-6 space-y-5">
            {WORK_MODES.items.map((item) => (
              <FeatureListItem
                key={item.title}
                icon={ICONS[item.icon]}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
          <Link
            to="/contacto"
            className="mt-6 inline-flex rounded-full bg-[#E15B32] px-6 py-3 text-sm font-semibold text-white hover:bg-[#c94e2a]"
          >
            {WORK_MODES.cta} â†’
          </Link>
        </div>
      </div>
    </section>
  )
}
