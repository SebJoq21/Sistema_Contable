import Hero from '../components/sections/Hero.jsx'
import StatsBar from '../components/sections/StatsBar.jsx'
import ServicesSection from '../components/sections/ServicesSection.jsx'
import SunatSystemSection from '../components/sections/SunatSystemSection.jsx'
import WhyChooseUsSection from '../components/sections/WhyChooseUsSection.jsx'
import ProcessSection from '../components/sections/ProcessSection.jsx'
import FinalCtaSection from '../components/sections/FinalCtaSection.jsx'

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
