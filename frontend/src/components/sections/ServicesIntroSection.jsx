import ServicesGrid from '../ui/ServicesGrid.jsx'
import { SERVICES_INTRO } from '../../data/content.js'

export default function ServicesIntroSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1280px] px-4 py-16">
        <h2 className="max-w-3xl font-serif text-3xl text-[#152238] md:text-4xl">
          {SERVICES_INTRO.title}
        </h2>
        <p className="mt-3 max-w-2xl text-[#5B6B7D]">{SERVICES_INTRO.description}</p>
        <div className="mt-8">
          <ServicesGrid />
        </div>
      </div>
    </section>
  )
}
