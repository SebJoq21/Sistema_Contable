import { Link } from 'react-router-dom'
import Badge from '../ui/Badge.jsx'
import { HERO } from '../../data/content.js'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#132339]">
      <img
        src="/hero-bg.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(100deg,rgba(19,35,57,0.97)_0%,rgba(19,35,57,0.94)_45%,rgba(19,35,57,0.88)_100%)] md:bg-[linear-gradient(100deg,rgba(19,35,57,0.95)_0%,rgba(19,35,57,0.85)_40%,rgba(19,35,57,0.55)_100%)]"
      />
      <div className="relative z-10 mx-auto max-w-[1280px] px-4 py-20 text-white md:py-28">
        <Badge>{HERO.badge}</Badge>
        <h1 className="mt-6 max-w-2xl font-serif text-4xl leading-tight md:text-6xl">
          {HERO.title}
        </h1>
        <p className="mt-4 max-w-xl text-slate-300">{HERO.description}</p>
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
      </div>
    </section>
  )
}
