import UtilHero from '../components/sections/UtilHero'
import UtilManageSection from '../components/sections/UtilManageSection'
import UtilFeaturesSection from '../components/sections/UtilFeaturesSection'
import UtilRequirementsSection from '../components/sections/UtilRequirementsSection'
import Reveal from '../components/ui/Reveal'

export default function UtilitariosSunat() {
  return (
    <>
      <Reveal><UtilHero /></Reveal>
      <Reveal><UtilManageSection /></Reveal>
      <Reveal><UtilFeaturesSection /></Reveal>
      <Reveal><UtilRequirementsSection /></Reveal>
    </>
  )
}
