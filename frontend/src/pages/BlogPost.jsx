import { Link, useParams } from 'react-router-dom'
import SectionLabel from '../components/ui/SectionLabel.jsx'
import ArticleHero from '../components/blog/ArticleHero.jsx'
import ArticleIntro from '../components/blog/ArticleIntro.jsx'
import ArticleBodyRenderer from '../components/blog/ArticleBodyRenderer.jsx'
import ArticleCta from '../components/blog/ArticleCta.jsx'
import ArticleGenericCta from '../components/blog/ArticleGenericCta.jsx'
import { blogPosts } from '../data/blogPosts.js'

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
    <>
      <ArticleHero title={post.title} dateDisplay={post.dateDisplay} tag={post.tag} />
      <section className="bg-white">
        <div className="mx-auto max-w-[760px] px-4 py-12 md:py-16">
          <ArticleIntro>{post.excerpt}</ArticleIntro>
          <div className="mt-8">
            {post.body?.length ? (
              <ArticleBodyRenderer body={post.body} image={post.image} imageAlt={post.title} />
            ) : (
              <p className="leading-relaxed text-[#5B6B7D]">
                Contenido del artículo en preparación. Vuelve pronto para leerlo completo.
              </p>
            )}
          </div>
          <div className="mt-10 space-y-6">
            {post.cta && <ArticleCta cta={post.cta} />}
            <ArticleGenericCta />
          </div>
        </div>
      </section>
    </>
  )
}
