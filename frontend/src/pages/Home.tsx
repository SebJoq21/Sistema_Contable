import Hero from '../components/sections/Hero'
import StatsBar from '../components/sections/StatsBar'
import ServicesSection from '../components/sections/ServicesSection'
import SunatSystemSection from '../components/sections/SunatSystemSection'
import WhyChooseUsSection from '../components/sections/WhyChooseUsSection'
import ProcessSection from '../components/sections/ProcessSection'
import FinalCtaSection from '../components/sections/FinalCtaSection'

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBar />
      <ServicesSection />
      <SunatSystemSection />
      <WhyChooseUsSection />
      <ProcessSection />
      <FinalCtaSection />
    </>
  )
}
