import SectionLabel from '../components/ui/SectionLabel'

interface StubProps {
  label: string
  title: string
}

export default function Stub({ label, title }: StubProps) {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1200px] px-6 py-16">
        <SectionLabel>{label}</SectionLabel>
        <h1 className="mt-3 font-serif text-3xl text-[#152238] md:text-4xl">{title}</h1>
        {/* TODO: pendiente captura original de esta página — contenido placeholder explícito */}
        <p className="mt-3 max-w-2xl text-[#5B6B7D]">
          Página en construcción a partir del informe de replicación. Se completará con las capturas originales.
        </p>
      </div>
    </section>
  )
}
