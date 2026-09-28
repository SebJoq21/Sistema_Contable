export default function ArticleIntro({ children }) {
  return (
    <div className="rounded-r-2xl border-l-4 border-[#E15B32] bg-[#F6F7F9] p-6">
      <p className="leading-relaxed text-[#152238]">{children}</p>
    </div>
  )
}
