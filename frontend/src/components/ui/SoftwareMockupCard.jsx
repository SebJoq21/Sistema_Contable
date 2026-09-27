export default function SoftwareMockupCard({ modules }) {
  return (
    <div className="rounded-2xl border border-[#E15B32] bg-white p-10 text-center md:p-14">
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-[#E15B32] font-serif text-2xl font-bold text-white">
        A
      </span>
      <p className="mt-4 font-serif text-2xl font-bold tracking-wide text-[#152238]">
        ASESORIA
      </p>
      <p className="mt-3 text-sm font-bold uppercase tracking-[0.12em] text-[#E15B32]">
        Sistema de Utilitarios SUNAT
      </p>
      <p className="mx-auto mt-4 max-w-md text-[11px] font-semibold uppercase leading-relaxed tracking-wide text-[#152238]">
        {modules}
      </p>
    </div>
  )
}
