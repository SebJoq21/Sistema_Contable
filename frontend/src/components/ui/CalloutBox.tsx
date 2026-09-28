interface CalloutBoxProps {
  title: string
  description: string
}

export default function CalloutBox({ title, description }: CalloutBoxProps) {
  return (
    <div className="rounded-2xl border border-[#f3d9cb] bg-[#FDEEE8] p-8">
      <h3 className="font-serif text-2xl text-[#152238]">{title}</h3>
      <p className="mt-2 text-[#5B6B7D]">{description}</p>
    </div>
  )
}
