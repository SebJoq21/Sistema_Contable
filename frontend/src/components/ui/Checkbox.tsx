import type { InputHTMLAttributes, ReactNode } from 'react'

type CheckboxProps = {
  children: ReactNode
  error?: string
} & InputHTMLAttributes<HTMLInputElement>

export default function Checkbox({ children, error, ...props }: CheckboxProps) {
  return (
    <div>
      <label className="flex cursor-pointer items-start gap-2.5 text-sm text-[#5B6B7D]">
        <input
          type="checkbox"
          aria-invalid={Boolean(error)}
          className="mt-0.5 h-4 w-4 shrink-0 accent-[#E15B32]"
          {...props}
        />
        <span>{children}</span>
      </label>
      {error && (
        <span role="alert" className="mt-1.5 block text-xs font-medium text-red-600">
          {error}
        </span>
      )}
    </div>
  )
}
