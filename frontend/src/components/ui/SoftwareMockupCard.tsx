import Logo from './Logo'

interface SoftwareMockupCardProps {
  modules: string
}

export default function SoftwareMockupCard({ modules }: SoftwareMockupCardProps) {
  return (
    <div className="rounded-2xl border border-[#E15B32] bg-white p-6 text-center md:p-8">
      <Logo variant="full" className="mx-auto w-24 md:w-28" />
      <p className="mt-3 text-xs font-bold uppercase tracking-[0.12em] text-[#E15B32]">
        Sistema de Utilitarios SUNAT
      </p>
      <p className="mx-auto mt-3 max-w-sm text-[10px] font-semibold uppercase leading-snug tracking-wide text-[#152238]">
        {modules}
      </p>
    </div>
  )
}
