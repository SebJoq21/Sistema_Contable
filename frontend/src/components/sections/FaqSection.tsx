import { useEffect, useState } from 'react'
import SectionLabel from '../ui/SectionLabel'
import FaqItem from '../ui/FaqItem'
import { FAQ_ITEMS } from '../../data/content'

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  useEffect(() => {
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    }
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.textContent = JSON.stringify(jsonLd)
    document.head.appendChild(script)
    return () => {
      document.head.removeChild(script)
    }
  }, [])

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1200px] px-6 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <SectionLabel>PREGUNTAS FRECUENTES</SectionLabel>
          <h2 className="mt-3 font-serif text-3xl text-[#152238] md:text-4xl">
            Preguntas frecuentes
          </h2>
        </div>
        <div className="mx-auto mt-8 max-w-3xl space-y-4">
          {FAQ_ITEMS.map((item, i) => (
            <FaqItem
              key={item.question}
              index={i}
              question={item.question}
              answer={item.answer}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
