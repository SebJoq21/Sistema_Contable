import { Link } from 'react-router-dom'
import { ClipboardCheck, FileText, Percent } from 'lucide-react'
import SectionLabel from '../ui/SectionLabel.jsx'
import FeatureListItem from '../ui/FeatureListItem.jsx'
import { WORK_MODES } from '../../data/content.js'

const ICONS = {
  fileText: <FileText size={20} />,
  percent: <Percent size={20} />,
  clipboardCheck: <ClipboardCheck size={20} />,
}

export default function WorkModesSection() {
  return (
    <section className="bg-[#F6F7F9]">
      <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-4 py-16 md:grid-cols-2">
        <div>
          <img
            src={WORK_MODES.image}
            alt="Manos escribiendo en laptop con documento contable"
            className="h-80 w-full rounded-2xl object-cover"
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
            {WORK_MODES.cta} →
          </Link>
        </div>
      </div>
    </section>
  )
}
