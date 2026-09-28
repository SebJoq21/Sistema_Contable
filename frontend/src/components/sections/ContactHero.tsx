import SectionLabel from '../ui/SectionLabel'
import { CONTACT_HERO } from '../../data/content'

// Hero en azul sólido, sin imagen de fondo.
export default function ContactHero() {
  return (
    <section className="bg-[#132339]">
      <div className="mx-auto max-w-[1200px] px-6 py-16 text-white md:py-20">
        <SectionLabel>{CONTACT_HERO.label}</SectionLabel>
        <h1 className="mt-3 max-w-2xl font-serif text-3xl leading-tight md:text-5xl">
          {CONTACT_HERO.title}
        </h1>
        <p className="mt-4 max-w-xl text-slate-300">{CONTACT_HERO.description}</p>
        <div className="mt-6 h-1 w-10 rounded-full bg-[#E15B32]" aria-hidden="true" />
      </div>
    </section>
  )
}
