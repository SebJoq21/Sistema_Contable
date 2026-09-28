import type { ReactNode } from 'react'

const DEFAULT_OVERLAY =
  'bg-[linear-gradient(100deg,rgba(19,35,57,0.97)_0%,rgba(19,35,57,0.94)_45%,rgba(19,35,57,0.88)_100%)] md:bg-[linear-gradient(100deg,rgba(19,35,57,0.95)_0%,rgba(19,35,57,0.85)_40%,rgba(19,35,57,0.55)_100%)]'

interface PageHeroProps {
  backgroundImage: string
  eyebrow: ReactNode
  title: string
  subtitle: string
  children?: ReactNode
  overlay?: string
  titleClassName?: string
  contentClassName?: string
}

// Hero genérico compartido: imagen de fondo + overlay oscuro + contenido encima.
// eyebrow: Badge (Home) o SectionLabel (páginas internas).
// children: lo que va debajo del subtítulo (botones en Home, separador en internas).
export default function PageHero({
  backgroundImage,
  eyebrow,
  title,
  subtitle,
  children,
  overlay = DEFAULT_OVERLAY,
  titleClassName = 'mt-3 max-w-2xl font-serif text-3xl leading-tight text-white md:text-5xl',
  contentClassName = 'relative z-10 mx-auto max-w-[1280px] px-4 py-16 text-white md:py-20',
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#132339]">
      <img
        src={backgroundImage}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />
      <div aria-hidden="true" className={`absolute inset-0 ${overlay}`} />
      <div className={contentClassName}>
        {eyebrow}
        <h1 className={titleClassName}>{title}</h1>
        <p className="mt-4 max-w-xl text-slate-300">{subtitle}</p>
        {children}
      </div>
    </section>
  )
}
