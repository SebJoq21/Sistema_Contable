import ServicesHero from '../components/sections/ServicesHero.jsx'
import ServicesIntroSection from '../components/sections/ServicesIntroSection.jsx'
import WorkModesSection from '../components/sections/WorkModesSection.jsx'
import FinalCtaSection from '../components/sections/FinalCtaSection.jsx'
import CalloutBox from '../components/ui/CalloutBox.jsx'
import { SCOPE_CALLOUT, SERVICES_CTA } from '../data/content.js'

export default function Services() {
  return (
    <>
      <ServicesHero />
      <ServicesIntroSection />
      <section className="bg-white">
        <div className="mx-auto max-w-[1280px] px-4 pb-16">
          <CalloutBox title={SCOPE_CALLOUT.title} description={SCOPE_CALLOUT.description} />
        </div>
      </section>
      <WorkModesSection />
      <FinalCtaSection title={SERVICES_CTA.title} description={SERVICES_CTA.description} />
    </>
  )
}
