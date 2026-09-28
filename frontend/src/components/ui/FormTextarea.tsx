import type { TextareaHTMLAttributes } from 'react'

type FormTextareaProps = {
  label: string
  required?: boolean
} & TextareaHTMLAttributes<HTMLTextAreaElement>

export default function FormTextarea({ label, required, ...props }: FormTextareaProps) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-[#152238]">
        {label} {required && <span className="text-[#E15B32]">*</span>}
      </span>
      <textarea
        required={required}
        rows={5}
        className="w-full resize-y rounded-xl border border-[#E7E9EC] bg-white px-4 py-2.5 text-sm text-[#152238] placeholder:text-[#5B6B7D]/60 focus:border-[#E15B32] focus:outline-none"
        {...props}
      />
    </label>
  )
}
