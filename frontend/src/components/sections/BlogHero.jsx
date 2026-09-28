import PageHero from './PageHero.jsx'
import SectionLabel from '../ui/SectionLabel.jsx'
import { BLOG_HERO } from '../../data/blogPosts.js'

export default function BlogHero() {
  return (
    <PageHero
      backgroundImage={BLOG_HERO.image}
      eyebrow={<SectionLabel>{BLOG_HERO.label}</SectionLabel>}
      title={BLOG_HERO.title}
      subtitle={BLOG_HERO.description}
    >
      <div className="mt-6 h-1 w-10 rounded-full bg-[#E15B32]" aria-hidden="true" />
    </PageHero>
  )
}
