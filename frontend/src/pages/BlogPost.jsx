import { Link, useParams } from 'react-router-dom'
import SectionLabel from '../components/ui/SectionLabel.jsx'
import { blogPosts } from '../data/blogPosts.js'

// Stub temporal del detalle de artículo (fuera de alcance hasta documentar /blog/:slug).
export default function BlogPost() {
  const { slug } = useParams()
  const post = blogPosts.find((p) => p.slug === slug)

  if (!post) {
    return (
      <section className="bg-white">
        <div className="mx-auto max-w-[1280px] px-4 py-16">
          <SectionLabel>BLOG</SectionLabel>
          <h1 className="mt-3 font-serif text-3xl text-[#152238]">Artículo no encontrado</h1>
          <Link to="/blog" className="mt-4 inline-block text-sm font-semibold text-[#E15B32]">
            ← Volver al blog
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1280px] px-4 py-16">
        <SectionLabel>BLOG</SectionLabel>
        <h1 className="mt-3 max-w-3xl font-serif text-3xl text-[#152238] md:text-4xl">
          {post.title}
        </h1>
        {/* TODO: detalle del artículo pendiente de documentar (informe §10.8) */}
        <p className="mt-3 max-w-2xl text-[#5B6B7D]">
          Contenido del artículo en preparación. El detalle de {post.dateDisplay} se publicará próximamente.
        </p>
        <Link to="/blog" className="mt-6 inline-block text-sm font-semibold text-[#E15B32]">
          ← Volver al blog
        </Link>
      </div>
    </section>
  )
}
