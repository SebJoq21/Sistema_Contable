import type { SelectHTMLAttributes } from 'react'

type FormSelectProps = {
  label: string
  required?: boolean
  placeholder: string
  options: string[]
} & SelectHTMLAttributes<HTMLSelectElement>

export default function FormSelect({ label, required, placeholder, options, ...props }: FormSelectProps) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-[#152238]">
        {label} {required && <span className="text-[#E15B32]">*</span>}
      </span>
      <select
        required={required}
        defaultValue=""
        className="w-full rounded-xl border border-[#E7E9EC] bg-white px-4 py-2.5 text-sm text-[#152238] focus:border-[#E15B32] focus:outline-none"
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
    </label>
  )
}
