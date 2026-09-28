import ContactHero from '../components/sections/ContactHero'
import ContactMainSection from '../components/sections/ContactMainSection'
import Reveal from '../components/ui/Reveal'

export default function Contact() {
  return (
    <>
      <Reveal><ContactHero /></Reveal>
      <Reveal><ContactMainSection /></Reveal>
    </>
  )
}
