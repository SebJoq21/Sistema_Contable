import ContactForm from '../contact/ContactForm.jsx'
import DirectContactCard from '../contact/DirectContactCard.jsx'
import LocationMapCard from '../contact/LocationMapCard.jsx'

export default function ContactMainSection() {
  return (
    <section className="bg-[#F6F7F9]">
      <div className="mx-auto grid max-w-[1280px] gap-6 px-4 py-16 lg:grid-cols-[2fr_1fr]">
        <ContactForm />
        <div className="space-y-6">
          <DirectContactCard />
          <LocationMapCard />
        </div>
      </div>
    </section>
  )
}
