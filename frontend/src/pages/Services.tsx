import ServicesHero from '../components/sections/ServicesHero'
import ServicesIntroSection from '../components/sections/ServicesIntroSection'
import WorkModesSection from '../components/sections/WorkModesSection'
import FinalCtaSection from '../components/sections/FinalCtaSection'
import CalloutBox from '../components/ui/CalloutBox'
import { SCOPE_CALLOUT, SERVICES_CTA } from '../data/content'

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
