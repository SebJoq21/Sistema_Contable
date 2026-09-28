import AboutHero from '../components/sections/AboutHero'
import AboutHistorySection from '../components/sections/AboutHistorySection'
import AboutMissionSection from '../components/sections/AboutMissionSection'
import ProcessSection from '../components/sections/ProcessSection'
import FinalCtaSection from '../components/sections/FinalCtaSection'
import Reveal from '../components/ui/Reveal'
import { ABOUT_CTA } from '../data/content'

export default function About() {
  return (
    <>
      <Reveal><AboutHero /></Reveal>
      <Reveal><AboutHistorySection /></Reveal>
      <Reveal><AboutMissionSection /></Reveal>
      <Reveal><ProcessSection /></Reveal>
      <Reveal><FinalCtaSection title={ABOUT_CTA.title} description={ABOUT_CTA.description} /></Reveal>
    </>
  )
}
