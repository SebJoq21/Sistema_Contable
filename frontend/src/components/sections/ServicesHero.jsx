import PageHero from './PageHero.jsx'
import SectionLabel from '../ui/SectionLabel.jsx'
import { SERVICES_HERO } from '../../data/content.js'

// Overlay más opaco en el 55-60% izquierdo: el contenido visible
// de la foto (documentos, celular, calculadora) está hacia la derecha.
const SERVICIOS_OVERLAY =
  'bg-[linear-gradient(100deg,rgba(19,35,57,0.97)_0%,rgba(19,35,57,0.95)_55%,rgba(19,35,57,0.60)_100%)] md:bg-[linear-gradient(100deg,rgba(19,35,57,0.96)_0%,rgba(19,35,57,0.90)_55%,rgba(19,35,57,0.55)_100%)]'

export default function ServicesHero() {
  return (
    <PageHero
      backgroundImage={SERVICES_HERO.image}
      eyebrow={<SectionLabel>{SERVICES_HERO.label}</SectionLabel>}
      title={SERVICES_HERO.title}
      subtitle={SERVICES_HERO.description}
      overlay={SERVICIOS_OVERLAY}
    >
      <div className="mt-6 h-1 w-10 rounded-full bg-[#E15B32]" aria-hidden="true" />
    </PageHero>
  )
}
