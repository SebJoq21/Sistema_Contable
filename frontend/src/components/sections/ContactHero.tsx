import PageHero from './PageHero'
import SectionLabel from '../ui/SectionLabel'
import { CONTACT_HERO } from '../../data/content'

export default function ContactHero() {
  return (
    <PageHero
      backgroundImage={CONTACT_HERO.image}
      eyebrow={<SectionLabel>{CONTACT_HERO.label}</SectionLabel>}
      title={CONTACT_HERO.title}
      subtitle={CONTACT_HERO.description}
    >
      <div className="mt-6 h-1 w-10 rounded-full bg-[#E15B32]" aria-hidden="true" />
    </PageHero>
  )
}
