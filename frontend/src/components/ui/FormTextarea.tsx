import type { TextareaHTMLAttributes } from 'react'

type FormTextareaProps = {
  label: string
  required?: boolean
  error?: string
} & TextareaHTMLAttributes<HTMLTextAreaElement>

export default function FormTextarea({ label, required, error, ...props }: FormTextareaProps) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-[#152238]">
        {label} {required && <span className="text-[#E15B32]">*</span>}
      </span>
      <textarea
        required={required}
        rows={5}
        aria-invalid={Boolean(error)}
        className={`w-full resize-y rounded-xl border bg-white px-4 py-2.5 text-sm text-[#152238] placeholder:text-[#5B6B7D]/60 focus:outline-none ${
          error ? 'border-red-500 focus:border-red-500' : 'border-[#E7E9EC] focus:border-[#E15B32]'
        }`}
        {...props}
      />
      {error && (
        <span role="alert" className="mt-1.5 block text-xs font-medium text-red-600">
          {error}
        </span>
      )}
    </label>
  )
}
