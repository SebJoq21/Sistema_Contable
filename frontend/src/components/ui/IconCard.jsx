export default function IconCard({ icon, title, description, variant = 'light', step }) {
  const iconCls =
    variant === 'dark'
      ? 'bg-[#132339] text-white'
      : 'bg-[#FBE3D8] text-[#E15B32]'
  return (
    <article className="relative rounded-2xl border border-[#E7E9EC] bg-white p-6 shadow-[0_10px_30px_rgba(21,34,56,0.06)]">
      {step && (
        <span className="absolute right-5 top-4 text-4xl font-bold text-[#E7E9EC]">
          {step}
        </span>
      )}
      <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl ${iconCls}`}>
        {icon}
      </div>
      <h3 className="font-serif text-xl text-[#152238]">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-[#5B6B7D]">{description}</p>
    </article>
  )
}
