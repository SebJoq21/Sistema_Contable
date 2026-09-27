export default function InlinePdfLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="text-sm font-semibold text-[#E15B32] underline underline-offset-4 hover:text-[#c94e2a]"
    >
      {children}
    </a>
  )
}
