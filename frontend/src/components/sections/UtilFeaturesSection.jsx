import NumberedFeatureCard from '../ui/NumberedFeatureCard.jsx'
import { UTIL_FEATURES } from '../../data/content.js'

export default function UtilFeaturesSection() {
  return (
    <section className="bg-[#F6F7F9]">
      <div className="mx-auto max-w-[1280px] px-4 py-16">
        <h2 className="font-serif text-3xl text-[#152238] md:text-4xl">
          {UTIL_FEATURES.title}
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {UTIL_FEATURES.items.map((f, i) => (
            <NumberedFeatureCard
              key={f.title}
              number={String(i + 1).padStart(2, '0')}
              title={f.title}
              description={f.description}
              highlight={Boolean(f.highlight)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
