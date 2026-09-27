import BlogHero from '../components/sections/BlogHero.jsx'
import BlogGridSection from '../components/sections/BlogGridSection.jsx'
import FinalCtaSection from '../components/sections/FinalCtaSection.jsx'
import { BLOG_CTA } from '../data/content.js'

export default function Blog() {
  return (
    <>
      <BlogHero />
      <BlogGridSection />
      <FinalCtaSection title={BLOG_CTA.title} description={BLOG_CTA.description} />
    </>
  )
}
