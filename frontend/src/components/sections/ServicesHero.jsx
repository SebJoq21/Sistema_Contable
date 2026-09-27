import SectionLabel from '../ui/SectionLabel.jsx'
import { SERVICES_HERO } from '../../data/content.js'

export default function ServicesHero() {
  return (
    <section className="relative overflow-hidden bg-[#132339]">
      <img
        src={SERVICES_HERO.image}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 h-full w-1/2 object-cover opacity-20"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#132339] via-[#132339]/90 to-[#132339]/40" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1280px] px-4 py-16 md:py-20">
        <SectionLabel>{SERVICES_HERO.label}</SectionLabel>
        <h1 className="mt-3 max-w-2xl font-serif text-3xl leading-tight text-white md:text-5xl">
          {SERVICES_HERO.title}
        </h1>
        <p className="mt-4 max-w-xl text-slate-300">{SERVICES_HERO.description}</p>
        <div className="mt-6 h-1 w-10 rounded-full bg-[#E15B32]" aria-hidden="true" />
      </div>
    </section>
  )
}
