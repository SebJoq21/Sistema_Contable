import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import SectionLabel from '../components/ui/SectionLabel'
import ArticleBodyRenderer from '../components/blog/ArticleBodyRenderer'
import { LEGAL_DOCS } from '../data/legal'

export default function Legal() {
  const { slug } = useParams()
  const doc = slug ? LEGAL_DOCS[slug] : undefined

  if (!doc) {
    return (
      <section className="bg-white">
        <div className="mx-auto max-w-[1200px] px-6 py-16">
          <SectionLabel>LEGAL</SectionLabel>
          <h1 className="mt-3 font-serif text-3xl text-[#152238]">Documento no encontrado</h1>
          <Link to="/" className="mt-4 inline-block text-sm font-semibold text-[#E15B32]">
            ← Volver al inicio
          </Link>
        </div>
      </section>
    )
  }

  return (
    <>
      <section className="bg-[#132339]">
        <div className="mx-auto max-w-[1200px] px-6 py-12 text-white md:py-16">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-300 hover:text-white"
          >
            <ArrowLeft size={16} /> Volver al inicio
          </Link>
          <h1 className="mt-6 max-w-3xl font-serif text-3xl leading-tight md:text-5xl">
            {doc.title}
          </h1>
          <p className="mt-4 text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
            Última actualización: {doc.updated}
          </p>
        </div>
      </section>
      <section className="bg-white">
        <div className="mx-auto max-w-[760px] px-6 py-12 md:py-16">
          <div className="rounded-r-2xl border-l-4 border-[#E15B32] bg-[#F6F7F9] p-6">
            <p className="leading-relaxed text-[#152238]">{doc.intro}</p>
          </div>
          <div className="mt-8">
            <ArticleBodyRenderer body={doc.body} image="" imageAlt="" />
          </div>
        </div>
      </section>
    </>
  )
}
