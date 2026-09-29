import Hero from '../components/sections/Hero'
import StatsBar from '../components/sections/StatsBar'
import ServicesSection from '../components/sections/ServicesSection'
import SunatSystemSection from '../components/sections/SunatSystemSection'
import WhyChooseUsSection from '../components/sections/WhyChooseUsSection'
import ProcessSection from '../components/sections/ProcessSection'
import FaqSection from '../components/sections/FaqSection'
import FinalCtaSection from '../components/sections/FinalCtaSection'
import Reveal from '../components/ui/Reveal'

export default function Home() {
  return (
    <>
      <Reveal><Hero /></Reveal>
      <Reveal><StatsBar /></Reveal>
      <Reveal><ServicesSection /></Reveal>
      <Reveal><SunatSystemSection /></Reveal>
      <Reveal><WhyChooseUsSection /></Reveal>
      <Reveal><ProcessSection /></Reveal>
      <Reveal><FaqSection /></Reveal>
      <Reveal><FinalCtaSection /></Reveal>
    </>
  )
}
