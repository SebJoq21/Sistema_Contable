import SectionLabel from '../ui/SectionLabel.jsx'
import { UTIL_HERO } from '../../data/content.js'

export default function UtilHero() {
  return (
    <section className="relative overflow-hidden bg-[#132339]">
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-1/2 opacity-10"
        aria-hidden="true"
        style={{
          backgroundImage:
            'repeating-linear-gradient(135deg, #ffffff 0 2px, transparent 2px 14px)',
        }}
      />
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
