import BlogHero from '../components/sections/BlogHero'
import BlogGridSection from '../components/sections/BlogGridSection'
import FinalCtaSection from '../components/sections/FinalCtaSection'
import Reveal from '../components/ui/Reveal'
import { BLOG_CTA } from '../data/content'

export default function Blog() {
  return (
    <>
      <Reveal><BlogHero /></Reveal>
      <Reveal><BlogGridSection /></Reveal>
      <Reveal><FinalCtaSection title={BLOG_CTA.title} description={BLOG_CTA.description} /></Reveal>
    </>
  )
}
