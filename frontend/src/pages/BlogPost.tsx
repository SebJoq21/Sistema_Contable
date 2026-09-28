import { Link, useParams } from 'react-router-dom'
import SectionLabel from '../components/ui/SectionLabel'
import ArticleHero from '../components/blog/ArticleHero'
import ArticleIntro from '../components/blog/ArticleIntro'
import ArticleBodyRenderer from '../components/blog/ArticleBodyRenderer'
import ArticleCta from '../components/blog/ArticleCta'
import ArticleGenericCta from '../components/blog/ArticleGenericCta'
import Reveal from '../components/ui/Reveal'
import { blogPosts } from '../data/blogPosts'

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
      <Reveal><ArticleHero title={post.title} dateDisplay={post.dateDisplay} tag={post.tag} /></Reveal>
      <section className="bg-white">
        <div className="mx-auto max-w-[760px] px-4 py-12 md:py-16">
          <Reveal><ArticleIntro>{post.excerpt}</ArticleIntro></Reveal>
          <Reveal>
            <div className="mt-8">
              {post.body?.length ? (
                <ArticleBodyRenderer body={post.body} image={post.image} imageAlt={post.title} />
              ) : (
                <p className="leading-relaxed text-[#5B6B7D]">
                  Contenido del artículo en preparación. Vuelve pronto para leerlo completo.
                </p>
              )}
            </div>
          </Reveal>
          <Reveal>
            <div className="mt-10 space-y-6">
              {post.cta && <ArticleCta cta={post.cta} />}
              <ArticleGenericCta />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
