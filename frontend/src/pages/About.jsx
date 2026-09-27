import AboutHero from '../components/sections/AboutHero.jsx'
import AboutHistorySection from '../components/sections/AboutHistorySection.jsx'
import AboutMissionSection from '../components/sections/AboutMissionSection.jsx'
import ProcessSection from '../components/sections/ProcessSection.jsx'
import FinalCtaSection from '../components/sections/FinalCtaSection.jsx'
import { ABOUT_CTA } from '../data/content.js'

export default function About() {
  return (
    <>
      <AboutHero />
      <AboutHistorySection />
      <AboutMissionSection />
      <ProcessSection />
      <FinalCtaSection title={ABOUT_CTA.title} description={ABOUT_CTA.description} />
    </>
  )
}
