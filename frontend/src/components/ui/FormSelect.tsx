import type { SelectHTMLAttributes } from 'react'

type FormSelectProps = {
  label: string
  required?: boolean
  placeholder: string
  options: string[]
  error?: string
} & SelectHTMLAttributes<HTMLSelectElement>

export default function FormSelect({ label, required, placeholder, options, error, ...props }: FormSelectProps) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-[#152238]">
        {label} {required && <span className="text-[#E15B32]">*</span>}
      </span>
      <select
        required={required}
        defaultValue=""
        aria-invalid={Boolean(error)}
        className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-[#152238] focus:outline-none ${
          error ? 'border-red-500 focus:border-red-500' : 'border-[#E7E9EC] focus:border-[#E15B32]'
        }`}
        {...props}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      {error && (
        <span role="alert" className="mt-1.5 block text-xs font-medium text-red-600">
          {error}
        </span>
      )}
    </label>
  )
}
