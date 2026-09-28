interface NumberedFeatureCardProps {
  number: string
  title: string
  description: string
  highlight?: boolean
}

export default function NumberedFeatureCard({ number, title, description, highlight = false }: NumberedFeatureCardProps) {
  return (
    <article
      className={`rounded-2xl p-6 shadow-[0_10px_30px_rgba(21,34,56,0.06)] ${
        highlight
          ? 'border border-[#E15B32] bg-[#FDF6E3]'
          : 'border border-[#E7E9EC] bg-white'
      }`}
    >
      <span className="font-serif text-2xl font-bold text-[#E15B32]">{number}</span>
      <h3 className="mt-2 font-serif text-xl text-[#152238]">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-[#5B6B7D]">{description}</p>
    </article>
  )
}
