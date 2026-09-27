import SectionLabel from '../ui/SectionLabel.jsx'
import { UTIL_HERO } from '../../data/content.js'

export default function UtilHero() {
  return (
    <section className="relative overflow-hidden bg-[#132339]">
      <img
        src="/utilitarios/hero-bg-utilitarios.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#132339] via-[#132339]/90 to-[#132339]/40" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1280px] px-4 py-16 md:py-20">
        <SectionLabel>{UTIL_HERO.label}</SectionLabel>
        <h1 className="mt-3 max-w-2xl font-serif text-3xl leading-tight text-white md:text-5xl">
          {UTIL_HERO.title}
        </h1>
        <p className="mt-4 max-w-xl text-slate-300">{UTIL_HERO.description}</p>
        <div className="mt-6 h-1 w-10 rounded-full bg-[#E15B32]" aria-hidden="true" />
      </div>
    </section>
  )
}
