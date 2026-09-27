import { Link } from 'react-router-dom'
import PageHero from './PageHero.jsx'
import Badge from '../ui/Badge.jsx'
import { HERO } from '../../data/content.js'

export default function Hero() {
  return (
    <PageHero
      backgroundImage="/Inicio/hero-bg.png"
      eyebrow={<Badge>{HERO.badge}</Badge>}
      title={HERO.title}
      subtitle={HERO.description}
      titleClassName="mt-6 max-w-2xl font-serif text-4xl leading-tight text-white md:text-6xl"
      contentClassName="relative z-10 mx-auto max-w-[1280px] px-4 py-20 text-white md:py-28"
    >
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          to="/contacto"
          className="rounded-full bg-[#E15B32] px-6 py-3 text-sm font-semibold text-white hover:bg-[#c94e2a]"
        >
          {HERO.primaryCta} →
        </Link>
        <Link
          to="/utilitarios-sunat"
          className="rounded-full border border-white/70 px-6 py-3 text-sm font-semibold text-white hover:bg-white hover:text-[#132339]"
        >
          {HERO.secondaryCta}
        </Link>
      </div>
    </PageHero>
  )
}
