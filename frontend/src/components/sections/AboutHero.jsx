import PageHero from './PageHero.jsx'
import SectionLabel from '../ui/SectionLabel.jsx'
import { ABOUT_HERO } from '../../data/content.js'

// Overlay más opaco que el default: el azul predomina y la foto queda tenue.
const ABOUT_OVERLAY =
  'bg-[linear-gradient(100deg,rgba(19,35,57,0.98)_0%,rgba(19,35,57,0.96)_45%,rgba(19,35,57,0.93)_100%)] md:bg-[linear-gradient(100deg,rgba(19,35,57,0.97)_0%,rgba(19,35,57,0.93)_45%,rgba(19,35,57,0.78)_100%)]'

export default function AboutHero() {
  return (
    <PageHero
      backgroundImage={ABOUT_HERO.image}
      eyebrow={<SectionLabel>{ABOUT_HERO.label}</SectionLabel>}
      title={ABOUT_HERO.title}
      subtitle={ABOUT_HERO.description}
      overlay={ABOUT_OVERLAY}
    >
      <div className="mt-6 h-1 w-10 rounded-full bg-[#E15B32]" aria-hidden="true" />
    </PageHero>
  )
}
