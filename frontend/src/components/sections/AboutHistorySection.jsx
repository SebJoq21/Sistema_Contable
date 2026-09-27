import SectionLabel from '../ui/SectionLabel.jsx'
import ChecklistGrid from '../ui/ChecklistGrid.jsx'
import { ABOUT_HISTORY } from '../../data/content.js'

export default function AboutHistorySection() {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-4 py-16 md:grid-cols-2">
        <div>
          <img
            src={ABOUT_HISTORY.image}
            alt="Dos personas conversando en una mesa de reunión"
            className="h-80 w-full rounded-2xl object-cover"
            loading="lazy"
          />
        </div>
        <div>
          <SectionLabel>{ABOUT_HISTORY.label}</SectionLabel>
          <h2 className="mt-3 font-serif text-3xl text-[#152238] md:text-4xl">
            {ABOUT_HISTORY.title}
          </h2>
          {ABOUT_HISTORY.paragraphs.map((p) => (
            <p key={p.slice(0, 24)} className="mt-4 text-[#5B6B7D]">
              {p}
            </p>
          ))}
          <ChecklistGrid items={ABOUT_HISTORY.checklist} />
        </div>
      </div>
    </section>
  )
}
