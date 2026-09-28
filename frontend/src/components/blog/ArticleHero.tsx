import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

interface ArticleHeroProps {
  title: string
  dateDisplay: string
  tag: string | null
}

// Hero del artículo: altura automática según contenido, separado del cuerpo.
// (No replicar el bug del sitio original donde el título se superpone al cuerpo.)
export default function ArticleHero({ title, dateDisplay, tag }: ArticleHeroProps) {
  return (
    <section className="bg-[#132339]">
      <div className="mx-auto max-w-[1280px] px-4 py-12 text-white md:py-16">
        <Link
          to="/blog"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-300 hover:text-white"
        >
          <ArrowLeft size={16} /> Volver al blog
        </Link>
        <h1 className="mt-6 max-w-3xl font-serif text-3xl leading-tight md:text-5xl">
          {title}
        </h1>
        <p className="mt-4 text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
          {dateDisplay}{tag ? ` · ${tag}` : ''}
        </p>
      </div>
    </section>
  )
}
