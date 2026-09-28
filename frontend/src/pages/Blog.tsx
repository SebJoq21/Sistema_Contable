import BlogHero from '../components/sections/BlogHero'
import BlogGridSection from '../components/sections/BlogGridSection'
import FinalCtaSection from '../components/sections/FinalCtaSection'
import { BLOG_CTA } from '../data/content'

export default function Blog() {
  return (
    <>
      <BlogHero />
      <BlogGridSection />
      <FinalCtaSection title={BLOG_CTA.title} description={BLOG_CTA.description} />
    </>
  )
}
