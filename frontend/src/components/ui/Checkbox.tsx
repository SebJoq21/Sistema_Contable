import type { InputHTMLAttributes, ReactNode } from 'react'

type CheckboxProps = {
  children: ReactNode
} & InputHTMLAttributes<HTMLInputElement>

export default function Checkbox({ children, ...props }: CheckboxProps) {
  return (
    <label className="flex cursor-pointer items-start gap-2.5 text-sm text-[#5B6B7D]">
      <input
        type="checkbox"
        className="mt-0.5 h-4 w-4 shrink-0 accent-[#E15B32]"
        {...props}
      />
      <span>{children}</span>
    </label>
  )
}
